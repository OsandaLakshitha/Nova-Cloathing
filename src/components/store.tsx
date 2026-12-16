"use client";
import { createContext, useCallback, useContext, useEffect, useMemo, useState } from "react";
import { Check } from "lucide-react";

export type CartItem = {
  key: string;
  productId: string;
  slug: string;
  name: string;
  price: number;
  image: string;
  size: string;
  color: string;
  qty: number;
  max: number;
};

type Ctx = {
  items: CartItem[];
  count: number;
  subtotal: number;
  hydrated: boolean;
  open: boolean;
  setOpen: (v: boolean) => void;
  add: (item: Omit<CartItem, "key" | "qty">, qty?: number) => void;
  remove: (key: string) => void;
  setQty: (key: string, qty: number) => void;
  clear: () => void;
  toast: (msg: string) => void;
};

const StoreCtx = createContext<Ctx | null>(null);
export const useStore = () => {
  const c = useContext(StoreCtx);
  if (!c) throw new Error("useStore must be used inside <StoreProvider>");
  return c;
};

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [items, setItems] = useState<CartItem[]>([]);
  const [hydrated, setHydrated] = useState(false);
  const [open, setOpen] = useState(false);
  const [toasts, setToasts] = useState<{ id: number; msg: string }[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem("atelier-cart");
      if (raw) setItems(JSON.parse(raw));
    } catch {}
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (hydrated) localStorage.setItem("atelier-cart", JSON.stringify(items));
  }, [items, hydrated]);

  const toast = useCallback((msg: string) => {
    const id = Date.now() + Math.random();
    setToasts((t) => [...t, { id, msg }]);
    setTimeout(() => setToasts((t) => t.filter((x) => x.id !== id)), 3000);
  }, []);

  const add: Ctx["add"] = useCallback((item, qty = 1) => {
    const key = `${item.productId}:${item.size}:${item.color}`;
    setItems((prev) => {
      const found = prev.find((i) => i.key === key);
      if (found) return prev.map((i) => (i.key === key ? { ...i, max: item.max, qty: Math.min(i.qty + qty, item.max) } : i));
      return [...prev, { ...item, key, qty: Math.min(qty, item.max) }];
    });
    setOpen(true);
  }, []);

  const remove = useCallback((key: string) => {
    setItems((p) => p.filter((i) => i.key !== key));
    toast("Removed from your bag");
  }, [toast]);

  const setQty = useCallback((key: string, qty: number) => {
    setItems((p) => p.map((i) => (i.key === key ? { ...i, qty: Math.max(1, Math.min(qty, i.max)) } : i)));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<Ctx>(
    () => ({
      items, hydrated, open, setOpen, add, remove, setQty, clear, toast,
      count: items.reduce((s, i) => s + i.qty, 0),
      subtotal: items.reduce((s, i) => s + i.qty * i.price, 0),
    }),
    [items, hydrated, open, add, remove, setQty, clear, toast]
  );

  return (
    <StoreCtx.Provider value={value}>
      {children}
      <div className="pointer-events-none fixed bottom-6 left-1/2 z-[70] flex -translate-x-1/2 flex-col items-center gap-2" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className="fade-up flex items-center gap-3 bg-ink px-5 py-3 text-xs tracking-wide text-cream">
            <Check size={14} strokeWidth={1.5} /> {t.msg}
          </div>
        ))}
      </div>
    </StoreCtx.Provider>
  );
}
