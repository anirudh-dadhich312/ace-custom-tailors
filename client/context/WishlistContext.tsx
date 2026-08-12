"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  type ReactNode,
} from "react";
import type { Product } from "@/types/shop";
import { useAuth } from "@/context/AuthContext";

// Wishlist storage is scoped PER IDENTITY so it can't leak between accounts on a
// shared browser. Guests use the base key; a logged-in user gets their own
// suffixed key. On login/logout the provider reloads from the new identity's key.
const BASE_KEY = "ace_wishlist_v1";
const keyFor = (userId: number | string | null | undefined) =>
  userId ? `${BASE_KEY}_${userId}` : BASE_KEY;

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

export function WishlistProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id ?? null;
  const [items, setItems] = useState<Product[]>([]);
  // Which identity's wishlist is currently loaded — guards the persist effect so
  // an in-flight identity switch never writes one user's items to another's key.
  const [loadedFor, setLoadedFor] = useState<string | null>(null);

  // (Re)load from the current identity's key whenever the identity changes.
  // On logout (userId -> null) this swaps to the guest key, so User A's items
  // never appear for User B or a guest on the same browser.
  useEffect(() => {
    const key = keyFor(userId);
    let next: Product[] = [];
    try {
      const raw = localStorage.getItem(key);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) next = parsed;
      }
    } catch {
      /* ignore malformed storage */
    }
    setItems(next);
    setLoadedFor(String(userId ?? "guest"));
  }, [userId]);

  // Persist whenever items change — but only once the current identity's list
  // has been loaded, so the reset above can't be mistaken for a user edit.
  useEffect(() => {
    if (loadedFor !== String(userId ?? "guest")) return;
    try {
      localStorage.setItem(keyFor(userId), JSON.stringify(items));
    } catch {
      /* storage full / unavailable — ignore */
    }
  }, [items, loadedFor, userId]);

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
