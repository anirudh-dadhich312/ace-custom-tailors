"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";

const STRAPI_URL =
  process.env.NEXT_PUBLIC_STRAPI_URL || "http://localhost:1337";
const STORAGE_KEY = "ace_auth_v1";

// The backend (Render free tier) can cold-start and take up to ~60s on the first
// request after idle. Give auth requests a generous timeout and a clear message
// so a slow wake-up doesn't read as a broken login/signup.
async function authFetch(
  url: string,
  init: RequestInit,
): Promise<Response> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 65_000);
  try {
    return await fetch(url, { ...init, signal: controller.signal });
  } catch (e) {
    if (e instanceof DOMException && e.name === "AbortError") {
      throw new Error(
        "The server is taking longer than usual to respond (it may be waking up). Please try again in a moment.",
      );
    }
    throw new Error(
      "We couldn't reach the server. Please check your connection and try again.",
    );
  } finally {
    clearTimeout(timer);
  }
}

export interface AuthUser {
  id: number;
  username: string;
  email: string;
}

interface AuthState {
  user: AuthUser | null;
  token: string | null;
}

interface AuthContextValue {
  user: AuthUser | null;
  token: string | null;
  isAuthenticated: boolean;
  // False until the stored session has been read from localStorage. Pages that
  // gate on auth must wait for this before deciding to redirect a guest.
  hydrated: boolean;
  login: (identifier: string, password: string) => Promise<void>;
  register: (
    username: string,
    email: string,
    password: string,
    phone?: string,
    profile?: { firstName?: string; lastName?: string },
  ) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<AuthState>({ user: null, token: null });
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        // Only accept a well-formed session — both user AND token must be
        // present, else `isAuthenticated` could be true with a null user and
        // crash pages that read user.email.
        if (
          parsed &&
          typeof parsed === "object" &&
          parsed.user &&
          typeof parsed.token === "string"
        ) {
          setState({ user: parsed.user, token: parsed.token });
        }
      }
    } catch {
      /* ignore */
    } finally {
      setHydrated(true);
    }
  }, []);

  const persist = useCallback((next: AuthState) => {
    setState(next);
    try {
      if (next.token) localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
      else localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
  }, []);

  const login = useCallback(
    async (identifier: string, password: string) => {
      const res = await authFetch(`${STRAPI_URL}/api/auth/local`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ identifier, password }),
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) {
        throw new Error(
          data?.error?.message || "Invalid email or password.",
        );
      }
      persist({ user: data.user, token: data.jwt });
    },
    [persist],
  );

  const register = useCallback(
    async (
      username: string,
      email: string,
      password: string,
      phone?: string,
      profile?: { firstName?: string; lastName?: string },
    ) => {
      // Strapi enforces a UNIQUE username. The caller's username is derived from
      // the user's name, so two people with the same name (or an email whose
      // local-part matches an existing username) would collide even with a fresh
      // email — surfacing a misleading "Email or Username are already taken".
      // Retry with an increasingly disambiguated username so a username clash
      // never blocks a genuinely new email; a real EMAIL conflict still surfaces.
      const attempt = async (uname: string) => {
        const res = await authFetch(
          `${STRAPI_URL}/api/auth/local/register`,
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username: uname, email, password }),
          },
        );
        const data = await res.json().catch(() => ({}));
        return { res, data };
      };

      const isUsernameTaken = (data: any) =>
        typeof data?.error?.message === "string" &&
        /username/i.test(data.error.message) &&
        /taken/i.test(data.error.message);
      // Strapi returns a combined "Email or Username are already taken" for
      // both cases. Only the email is guaranteed-unique here, so if the FIRST
      // attempt (name-based username) fails, retry with unique usernames; if
      // those keep failing, the conflict is genuinely the email.
      let { res, data } = await attempt(username);
      for (let i = 0; !res.ok && i < 3; i++) {
        const suffix = Math.random().toString(36).slice(2, 7);
        ({ res, data } = await attempt(`${username}-${suffix}`.toLowerCase()));
      }

      if (!res.ok) {
        // After retries, a remaining conflict is the email (or another genuine
        // error). Give a clear, email-specific message for the common case.
        const raw = data?.error?.message || "Could not create your account.";
        throw new Error(
          isUsernameTaken(data) || /taken/i.test(raw)
            ? "An account with this email already exists. Try signing in instead."
            : raw,
        );
      }
      persist({ user: data.user, token: data.jwt });
      // Persist name + phone to the new user's profile (best-effort — never block
      // account creation on it).
      const profilePatch: Record<string, unknown> = {};
      if (phone) profilePatch.phone = phone;
      if (profile?.firstName) profilePatch.firstName = profile.firstName;
      if (profile?.lastName) profilePatch.lastName = profile.lastName;
      if (Object.keys(profilePatch).length && data?.jwt) {
        try {
          await fetch(`${STRAPI_URL}/api/users/me`, {
            method: "PUT",
            headers: {
              "Content-Type": "application/json",
              Authorization: `Bearer ${data.jwt}`,
            },
            body: JSON.stringify(profilePatch),
          });
        } catch {
          /* ignore — details can be added later from the profile page */
        }
      }
    },
    [persist],
  );

  const logout = useCallback(() => {
    persist({ user: null, token: null });
  }, [persist]);

  return (
    <AuthContext.Provider
      value={{
        user: state.user,
        token: state.token,
        isAuthenticated: Boolean(state.token),
        hydrated,
        login,
        register,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (ctx) return ctx;
  return {
    user: null,
    token: null,
    isAuthenticated: false,
    hydrated: true,
    login: async () => {},
    register: async () => {},
    logout: () => {},
  };
}
