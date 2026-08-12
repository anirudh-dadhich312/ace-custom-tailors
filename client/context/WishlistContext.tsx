"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { Product } from "@/types/shop";
import { useAuth } from "@/context/AuthContext";
import { getMe, updateMe } from "@/lib/strapi";

// Wishlist persistence mirrors the cart:
//  - Guests: localStorage, scoped per identity so nothing leaks on a shared
//    browser (base key for guest; suffixed key never actually used while logged
//    in, but kept as an offline fallback).
//  - Logged-in users: persisted to the user's Strapi record (user.wishlist), so
//    it follows them across devices. On login the guest wishlist is merged into
//    the server wishlist (union by product id), then the guest key is cleared.
const GUEST_KEY = "ace_wishlist_v1";

interface WishlistContextValue {
  items: Product[];
  count: number;
  isInWishlist: (id: string) => boolean;
  toggle: (product: Product) => void;
  add: (product: Product) => void;
  remove: (id: string) => void;
  clear: () => void;
}

const WishlistContext = createContext<WishlistContextValue | null>(null);

function safeArray(v: unknown): Product[] {
  return Array.isArray(v) ? (v as Product[]) : [];
}

// Union two wishlists by product id (a wishlist has no quantity — dedupe only).
function mergeWishlists(a: Product[], b: Product[]): Product[] {
  const out: Product[] = [...a];
  for (const p of b) {
    if (!out.some((x) => x.id === p.id)) out.push(p);
  }
  return out;
}

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { token, isAuthenticated, hydrated: authHydrated } = useAuth();
  const [items, setItems] = useState<Product[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Tracks the auth identity we last loaded a wishlist for, so the login-merge /
  // logout-switch runs once per transition and the persist effect can't write
  // one identity's items under another's storage.
  const loadedForToken = useRef<string | null | undefined>(undefined);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const readGuest = (): Product[] => {
    try {
      return safeArray(JSON.parse(localStorage.getItem(GUEST_KEY) || "[]"));
    } catch {
      return [];
    }
  };

  // Initial + auth-transition load. Guest -> localStorage. Logged-in -> merge the
  // guest wishlist into the server wishlist (once), then use the server copy.
  useEffect(() => {
    if (!authHydrated) return;
    if (loadedForToken.current === (token ?? null)) return;
    // "__loading__" matches neither old nor new token, blocking the persist
    // effect until the correct wishlist is in state (prevents cross-user leak).
    loadedForToken.current = "__loading__";

    let active = true;
    (async () => {
      if (isAuthenticated && token) {
        const guest = readGuest();
        let serverWishlist: Product[] = [];
        try {
          const me = await getMe(token);
          serverWishlist = safeArray(
            (me as { wishlist?: unknown } | null)?.wishlist,
          );
        } catch {
          serverWishlist = [];
        }
        const merged = mergeWishlists(serverWishlist, guest);
        if (!active) return;
        setItems(merged);
        setHydrated(true);
        loadedForToken.current = token;
        try {
          await updateMe(token, { wishlist: merged });
          localStorage.removeItem(GUEST_KEY);
        } catch {
          /* keep local as a fallback if the save fails */
        }
      } else {
        // Guest (or just logged out): load the guest localStorage wishlist. The
        // guest key was cleared at login, so an ex-user's items never linger.
        if (!active) return;
        setItems(readGuest());
        setHydrated(true);
        loadedForToken.current = null;
      }
    })();

    return () => {
      active = false;
    };
  }, [authHydrated, isAuthenticated, token]);

  // Persist on every change. Logged-in -> debounced server save. Guest -> local.
  useEffect(() => {
    if (!hydrated) return;
    // Block persistence during an identity transition (see cart) so the previous
    // identity's items can't be written to the new identity's storage.
    if (loadedForToken.current !== (token ?? null)) return;

    if (isAuthenticated && token) {
      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(() => {
        updateMe(token, { wishlist: items }).catch(() => {
          /* transient — next change retries */
        });
      }, 600);
    } else {
      try {
        localStorage.setItem(GUEST_KEY, JSON.stringify(items));
      } catch {
        /* storage full / unavailable — ignore */
      }
    }
  }, [items, hydrated, isAuthenticated, token]);

  const isInWishlist = useCallback(
    (id: string) => items.some((p) => p.id === id),
    [items],
  );

  const add = useCallback((product: Product) => {
    setItems((prev) =>
      prev.some((p) => p.id === product.id) ? prev : [...prev, product],
    );
  }, []);

  const remove = useCallback((id: string) => {
    setItems((prev) => prev.filter((p) => p.id !== id));
  }, []);

  const toggle = useCallback((product: Product) => {
    setItems((prev) =>
      prev.some((p) => p.id === product.id)
        ? prev.filter((p) => p.id !== product.id)
        : [...prev, product],
    );
  }, []);

  const clear = useCallback(() => setItems([]), []);

  return (
    <WishlistContext.Provider
      value={{
        items,
        count: items.length,
        isInWishlist,
        toggle,
        add,
        remove,
        clear,
      }}
    >
      {children}
    </WishlistContext.Provider>
  );
}

// Safe hook: returns a no-op fallback if used outside the provider (so a
// component never crashes if the provider isn't mounted).
export function useWishlist(): WishlistContextValue {
  const ctx = useContext(WishlistContext);
  if (ctx) return ctx;
  return {
    items: [],
    count: 0,
    isInWishlist: () => false,
    toggle: () => {},
    add: () => {},
    remove: () => {},
    clear: () => {},
  };
}
