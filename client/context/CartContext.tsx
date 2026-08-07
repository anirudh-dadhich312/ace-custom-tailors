"use client";

import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import type { Product } from "@/types/shop";
import { useAuth } from "@/context/AuthContext";
import { getMe, updateMe } from "@/lib/strapi";

const STORAGE_KEY = "ace_cart_v1";

export interface CartLine {
  product: Product;
  quantity: number;
  size?: string;
  fabric?: string;
  fit?: string;
}

interface CartContextValue {
  lines: CartLine[];
  count: number; // total quantity
  subtotal: number;
  add: (
    product: Product,
    opts?: { size?: string; quantity?: number; fabric?: string; fit?: string },
  ) => void;
  // Operate on a specific cart LINE (by index) — the same product in different
  // size/fabric/fit is a separate line, so keying on product.id alone would
  // remove/adjust every variant at once.
  remove: (index: number) => void;
  setQuantity: (index: number, quantity: number) => void;
  clear: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function safeArray(v: unknown): CartLine[] {
  return Array.isArray(v) ? (v as CartLine[]) : [];
}

// Merge two carts, combining quantities for identical product+size+fabric+fit.
function mergeCarts(a: CartLine[], b: CartLine[]): CartLine[] {
  const out: CartLine[] = a.map((l) => ({ ...l }));
  for (const line of b) {
    const idx = out.findIndex(
      (l) =>
        l.product.id === line.product.id &&
        l.size === line.size &&
        l.fabric === line.fabric &&
        l.fit === line.fit,
    );
    if (idx >= 0) out[idx] = { ...out[idx], quantity: out[idx].quantity + line.quantity };
    else out.push({ ...line });
  }
  return out;
}

export function CartProvider({ children }: { children: ReactNode }) {
  const { token, isAuthenticated, hydrated: authHydrated } = useAuth();
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  // Tracks the auth state we last loaded a cart for, so we only run the
  // login-merge / logout-switch once per transition.
  const loadedForToken = useRef<string | null | undefined>(undefined);
  const saveTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const readLocal = (): CartLine[] => {
    try {
      return safeArray(JSON.parse(localStorage.getItem(STORAGE_KEY) || "[]"));
    } catch {
      return [];
    }
  };

  // Initial + auth-transition load. Guest → localStorage. Logged-in → merge the
  // guest cart into the server cart (once), then use the server cart.
  useEffect(() => {
    if (!authHydrated) return;
    // Only act when the effective identity changes.
    if (loadedForToken.current === (token ?? null)) return;
    // Mark the identity as "loading" (a value that matches neither the old nor
    // new token) so the persist effect stays blocked until the correct cart is
    // in state — this prevents leaking the previous identity's lines.
    loadedForToken.current = "__loading__";

    let active = true;
    (async () => {
      if (isAuthenticated && token) {
        const guest = readLocal();
        let serverCart: CartLine[] = [];
        try {
          const me = await getMe(token);
          serverCart = safeArray((me as { cart?: unknown } | null)?.cart);
        } catch {
          serverCart = [];
        }
        const merged = mergeCarts(serverCart, guest);
        if (!active) return;
        setLines(merged);
        setHydrated(true);
        loadedForToken.current = token; // now safe to persist
        // Persist the merged cart to the server and clear the guest cart.
        try {
          await updateMe(token, { cart: merged });
          localStorage.removeItem(STORAGE_KEY);
        } catch {
          /* keep local as a fallback if the save fails */
        }
      } else {
        // Guest (or just logged out): start from the guest localStorage cart.
        // (On logout the guest storage was cleared at login, so an ex-user's
        // items never linger here.)
        if (!active) return;
        setLines(readLocal());
        setHydrated(true);
        loadedForToken.current = null; // now safe to persist as guest
      }
    })();

    return () => {
      active = false;
    };
  }, [authHydrated, isAuthenticated, token]);

  // Persist on every change. Logged-in → debounced server save. Guest → local.
  useEffect(() => {
    if (!hydrated) return;
    // Guard against an identity transition (login/logout): the load effect
    // hasn't re-loaded the correct cart yet, so `lines` still holds the PREVIOUS
    // identity's items. Writing them now would leak the ex-user's cart into the
    // guest localStorage (or vice-versa). Only persist once the loaded identity
    // matches the current one.
    if (loadedForToken.current !== (token ?? null)) return;

    if (isAuthenticated && token) {
      if (saveTimer.current) clearTimeout(saveTimer.current);
      saveTimer.current = setTimeout(() => {
        updateMe(token, { cart: lines }).catch(() => {
          /* transient — next change retries */
        });
      }, 600);
    } else {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
      } catch {
        /* ignore */
      }
    }
  }, [lines, hydrated, isAuthenticated, token]);

  const add = useCallback(
    (
      product: Product,
      opts?: { size?: string; quantity?: number; fabric?: string; fit?: string },
    ) => {
      const qty = opts?.quantity ?? 1;
      setLines((prev) => {
        // Same product + same size/fabric/fit merges into one line.
        const idx = prev.findIndex(
          (l) =>
            l.product.id === product.id &&
            l.size === opts?.size &&
            l.fabric === opts?.fabric &&
            l.fit === opts?.fit,
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + qty };
          return next;
        }
        return [
          ...prev,
          {
            product,
            quantity: qty,
            size: opts?.size,
            fabric: opts?.fabric,
            fit: opts?.fit,
          },
        ];
      });
    },
    [],
  );

  const remove = useCallback((index: number) => {
    setLines((prev) => prev.filter((_, i) => i !== index));
  }, []);

  const setQuantity = useCallback((index: number, quantity: number) => {
    setLines((prev) =>
      prev
        .map((l, i) =>
          i === index ? { ...l, quantity: Math.max(0, quantity) } : l,
        )
        .filter((l) => l.quantity > 0),
    );
  }, []);

  const clear = useCallback(() => setLines([]), []);

  const count = useMemo(
    () => lines.reduce((sum, l) => sum + l.quantity, 0),
    [lines],
  );
  const subtotal = useMemo(
    () => lines.reduce((sum, l) => sum + l.product.salePrice * l.quantity, 0),
    [lines],
  );

  return (
    <CartContext.Provider
      value={{ lines, count, subtotal, add, remove, setQuantity, clear }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (ctx) return ctx;
  return {
    lines: [],
    count: 0,
    subtotal: 0,
    add: () => {},
    remove: () => {},
    setQuantity: () => {},
    clear: () => {},
  };
}
