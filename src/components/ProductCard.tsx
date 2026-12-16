"use client";
import Link from "next/link";
import { useState } from "react";
import { Plus } from "lucide-react";
import SafeImage from "./SafeImage";
import { useStore } from "./store";
import { money, sortSizes } from "@/lib/format";
import type { CardProduct } from "@/lib/types";

export default function ProductCard({ product: p, priority = false }: { product: CardProduct; priority?: boolean }) {
  const { add } = useStore();
  const [quick, setQuick] = useState(false);

  const sizes = sortSizes([...new Set(p.variants.map((v) => v.size))]);
  const inStock = (size: string) => p.variants.some((v) => v.size === size && v.stock > 0);
  const soldOut = !p.variants.some((v) => v.stock > 0);

  const quickAdd = (size: string) => {
    const v = p.variants.find((x) => x.size === size && x.stock > 0);
    if (!v) return;
    add({ productId: p.id, slug: p.slug, name: p.name, price: p.price, image: p.images[0], size, color: v.color, max: v.stock });
    setQuick(false);
  };

  return (
    <div className="group">
      <div className="relative overflow-hidden bg-sand" onMouseLeave={() => setQuick(false)}>
        <Link href={`/product/${p.slug}`} className="block" aria-label={p.name}>
          <div className="relative aspect-[4/5]">
            <SafeImage src={p.images[0]} alt={p.name} className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${p.images[1] ? "group-hover:opacity-0" : ""}`} />
            {p.images[1] && (
              <SafeImage src={p.images[1]} alt="" className="absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity duration-700 group-hover:opacity-100" />
            )}
          </div>
        </Link>

        {p.isNew && !soldOut && <span className="absolute left-3 top-3 bg-cream px-2 py-1 text-[10px] uppercase tracking-[0.18em]">New</span>}
        {soldOut && <span className="absolute left-3 top-3 bg-ink px-2 py-1 text-[10px] uppercase tracking-[0.18em] text-cream">Sold out</span>}

        {!soldOut && (
          <>
            <button
              onClick={() => setQuick((q) => !q)}
              aria-label="Quick add"
              className="absolute bottom-3 right-3 flex h-9 w-9 items-center justify-center bg-cream md:hidden"
            >
              <Plus size={16} strokeWidth={1.25} />
            </button>
            <div
              className={`absolute inset-x-0 bottom-0 bg-cream/95 px-3 py-3 transition-transform duration-500 ease-[cubic-bezier(0.2,0.7,0.2,1)] md:translate-y-full md:group-hover:translate-y-0 ${quick ? "translate-y-0" : "translate-y-full"}`}
            >
              <p className="mb-2 text-center text-[10px] uppercase tracking-[0.2em] text-muted">Quick add</p>
              <div className="flex flex-wrap justify-center gap-1.5">
                {sizes.map((s) => (
                  <button
                    key={s} disabled={!inStock(s)} onClick={() => quickAdd(s)}
                    className="min-w-9 border border-line px-2 py-1.5 text-[11px] transition-colors hover:border-ink hover:bg-ink hover:text-cream disabled:text-line disabled:line-through disabled:hover:border-line disabled:hover:bg-transparent disabled:hover:text-line"
                  >
                    {s}
                  </button>
                ))}
              </div>
            </div>
          </>
        )}
      </div>
      <Link href={`/product/${p.slug}`} className="mt-4 flex items-start justify-between gap-3">
        <div>
          <h3 className="text-[13px]">{p.name}</h3>
          <p className="mt-1 text-xs text-muted">{p.category}</p>
        </div>
        <p className="text-[13px]">{money(p.price)}</p>
      </Link>
    </div>
  );
}
