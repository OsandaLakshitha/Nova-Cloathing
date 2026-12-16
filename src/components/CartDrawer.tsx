"use client";
import Link from "next/link";
import { useEffect } from "react";
import { Minus, Plus, X } from "lucide-react";
import { useStore } from "./store";
import SafeImage from "./SafeImage";
import { FREE_SHIPPING_AT, money } from "@/lib/format";

export default function CartDrawer() {
  const { open, setOpen, items, subtotal, setQty, remove } = useStore();

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    const esc = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", esc);
    return () => { window.removeEventListener("keydown", esc); document.body.style.overflow = ""; };
  }, [open, setOpen]);

  const remaining = FREE_SHIPPING_AT - subtotal;

  return (
    <>
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-[60] bg-ink/35 transition-opacity duration-500 ${open ? "opacity-100" : "pointer-events-none opacity-0"}`}
      />
      <aside
        aria-hidden={!open}
        className={`fixed right-0 top-0 z-[61] flex h-full w-full max-w-[440px] flex-col bg-cream transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] ${open ? "translate-x-0" : "translate-x-full"}`}
      >
        <div className="flex h-16 items-center justify-between border-b border-line px-6">
          <h2 className="text-[11px] uppercase tracking-[0.22em]">Your Bag ({items.reduce((s, i) => s + i.qty, 0)})</h2>
          <button onClick={() => setOpen(false)} aria-label="Close bag"><X size={20} strokeWidth={1.25} /></button>
        </div>

        {items.length === 0 ? (
          <div className="flex flex-1 flex-col items-center justify-center px-8 text-center">
            <p className="display text-4xl">Your bag is empty</p>
            <p className="mt-4 max-w-[260px] text-sm text-muted">Pieces you add will wait for you here.</p>
            <div className="mt-8 flex gap-6">
              <Link href="/shop?gender=women" onClick={() => setOpen(false)} className="link-u">Women</Link>
              <Link href="/shop?gender=men" onClick={() => setOpen(false)} className="link-u">Men</Link>
            </div>
          </div>
        ) : (
          <>
            <ul className="flex-1 divide-y divide-line overflow-y-auto px-6">
              {items.map((i) => (
                <li key={i.key} className="flex gap-4 py-5">
                  <Link href={`/product/${i.slug}`} onClick={() => setOpen(false)} className="block w-24 shrink-0">
                    <SafeImage src={i.image} alt={i.name} className="aspect-[4/5] w-full object-cover" />
                  </Link>
                  <div className="flex flex-1 flex-col">
                    <div className="flex justify-between gap-3">
                      <p className="text-sm">{i.name}</p>
                      <p className="text-sm">{money(i.price * i.qty)}</p>
                    </div>
                    <p className="mt-1 text-xs text-muted">{i.color} · {i.size}</p>
                    <div className="mt-auto flex items-center justify-between pt-4">
                      <div className="flex items-center border border-line">
                        <button className="p-2 hover:bg-sand" onClick={() => setQty(i.key, i.qty - 1)} aria-label="Decrease quantity"><Minus size={12} /></button>
                        <span className="w-8 text-center text-xs">{i.qty}</span>
                        <button className="p-2 hover:bg-sand disabled:opacity-30" disabled={i.qty >= i.max} onClick={() => setQty(i.key, i.qty + 1)} aria-label="Increase quantity"><Plus size={12} /></button>
                      </div>
                      <button onClick={() => remove(i.key)} className="text-[11px] uppercase tracking-[0.15em] text-muted underline-offset-4 hover:underline">Remove</button>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
            <div className="border-t border-line px-6 py-6">
              <p className="mb-4 text-xs text-muted">
                {remaining > 0 ? `Add ${money(remaining)} more for complimentary delivery.` : "You qualify for complimentary delivery."}
              </p>
              <div className="flex items-baseline justify-between">
                <span className="text-[11px] uppercase tracking-[0.2em]">Subtotal</span>
                <span className="font-serif text-2xl">{money(subtotal)}</span>
              </div>
              <Link href="/checkout" onClick={() => setOpen(false)} className="btn mt-5 w-full">Checkout</Link>
              <p className="mt-3 text-center text-[11px] text-muted">Cash on delivery available</p>
            </div>
          </>
        )}
      </aside>
    </>
  );
}
