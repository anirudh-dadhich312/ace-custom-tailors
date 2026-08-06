"use client";

import {
  createContext,
  useContext,
  useEffect,
  useState,
  useCallback,
  useMemo,
  type ReactNode,
} from "react";
import type { Product } from "@/types/shop";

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

export function CartProvider({ children }: { children: ReactNode }) {
  const [lines, setLines] = useState<CartLine[]>([]);
  const [hydrated, setHydrated] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        // Guard against wrong-shape cached data ({}, null, old schema) — a
        // non-array would make .reduce/.map throw at render.
        if (Array.isArray(parsed)) setLines(parsed);
      }
    } catch {
      /* ignore */
    }
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lines));
    } catch {
      /* ignore */
    }
  }, [lines, hydrated]);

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
