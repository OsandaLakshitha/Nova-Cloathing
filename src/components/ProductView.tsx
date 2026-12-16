"use client";
import { useMemo, useState } from "react";
import { Minus, Plus } from "lucide-react";
import SafeImage from "./SafeImage";
import { useStore } from "./store";
import { colorHex } from "@/lib/colors";
import { money, sortSizes } from "@/lib/format";
import type { CardProduct } from "@/lib/types";

export default function ProductView({ product: p, description }: { product: CardProduct; description: string }) {
  const { add } = useStore();
  const colors = useMemo(() => [...new Set(p.variants.map((v) => v.color))], [p.variants]);
  const sizes = useMemo(() => sortSizes([...new Set(p.variants.map((v) => v.size))]), [p.variants]);
  const firstAvail = colors.find((c) => p.variants.some((v) => v.color === c && v.stock > 0)) ?? colors[0];

  const [img, setImg] = useState(0);
  const [color, setColor] = useState(firstAvail);
  const [size, setSize] = useState<string | null>(sizes.length === 1 ? sizes[0] : null);
  const [qty, setQty] = useState(1);

  const variant = p.variants.find((v) => v.color === color && v.size === size);
  const stock = variant?.stock ?? 0;
  const totalStock = p.variants.reduce((s, v) => s + v.stock, 0);

  const stockLabel = !size
    ? totalStock === 0 ? "Sold out" : "Select a size"
    : stock === 0 ? "Sold out in this size" : stock <= 3 ? `Only ${stock} left` : "In stock";

  const addToBag = () => {
    if (!variant || stock === 0) return;
    add({ productId: p.id, slug: p.slug, name: p.name, price: p.price, image: p.images[0], size: variant.size, color: variant.color, max: stock }, qty);
  };

  return (
    <div className="mx-auto grid max-w-[1500px] gap-10 px-5 pt-8 md:px-10 lg:grid-cols-[1.35fr_1fr] lg:gap-20 lg:pt-12">
      {/* Gallery */}
      <div className="flex flex-col-reverse gap-3 md:flex-row md:gap-4">
        <div className="flex gap-3 md:flex-col">
          {p.images.map((src, i) => (
            <button key={i} onClick={() => setImg(i)} aria-label={`View image ${i + 1}`}
              className={`w-16 shrink-0 overflow-hidden border transition-colors md:w-20 ${i === img ? "border-ink" : "border-transparent opacity-60 hover:opacity-100"}`}>
              <SafeImage src={src} alt="" className="aspect-[4/5] w-full object-cover" />
            </button>
          ))}
        </div>
        <div className="relative flex-1 overflow-hidden bg-sand">
          <div className="aspect-[4/5]" />
          {p.images.map((src, i) => (
            <SafeImage key={i} src={src} alt={p.name}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${i === img ? "opacity-100" : "opacity-0"}`} />
          ))}
        </div>
      </div>

      {/* Details */}
      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="eyebrow">{p.category}</p>
        <h1 className="display mt-4 text-5xl md:text-6xl">{p.name}</h1>
        <p className="mt-5 text-lg">{money(p.price)}</p>
        <p className="mt-6 max-w-md text-sm leading-7 text-charcoal">{description}</p>

        <div className="mt-10">
          <p className="label">Colour - <span className="normal-case tracking-normal text-ink">{color}</span></p>
          <div className="flex gap-3">
            {colors.map((c) => (
              <button key={c} onClick={() => { setColor(c); setQty(1); }} aria-label={c} title={c}
                className={`h-8 w-8 rounded-full border p-[3px] transition-colors ${c === color ? "border-ink" : "border-transparent hover:border-line"}`}>
                <span className="block h-full w-full rounded-full border border-black/10" style={{ background: colorHex(c) }} />
              </button>
            ))}
          </div>
        </div>

        <div className="mt-8">
          <p className="label">Size</p>
          <div className="flex flex-wrap gap-2">
            {sizes.map((s) => {
              const v = p.variants.find((x) => x.color === color && x.size === s);
              const out = !v || v.stock === 0;
              return (
                <button key={s} onClick={() => { setSize(s); setQty(1); }} disabled={out}
                  className={`min-w-12 border px-4 py-3 text-xs transition-colors disabled:text-line disabled:line-through ${s === size ? "border-ink bg-ink text-cream" : "border-line hover:border-ink disabled:hover:border-line"}`}>
                  {s}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-8 flex items-end gap-8">
          <div>
            <p className="label">Quantity</p>
            <div className="flex items-center border border-line">
              <button className="p-3 hover:bg-sand disabled:opacity-30" disabled={qty <= 1} onClick={() => setQty(qty - 1)} aria-label="Decrease"><Minus size={14} /></button>
              <span className="w-10 text-center text-sm">{qty}</span>
              <button className="p-3 hover:bg-sand disabled:opacity-30" disabled={!variant || qty >= stock} onClick={() => setQty(qty + 1)} aria-label="Increase"><Plus size={14} /></button>
            </div>
          </div>
          <p className={`pb-3 text-xs ${stock > 0 && stock <= 3 ? "text-[#9a3b2b]" : "text-muted"}`}>
            <span className={`mr-2 inline-block h-1.5 w-1.5 rounded-full ${!size ? "bg-line" : stock === 0 ? "bg-[#9a3b2b]" : stock <= 3 ? "bg-[#c8873a]" : "bg-[#5b7a4e]"}`} />
            {stockLabel}
          </p>
        </div>

        <button onClick={addToBag} disabled={!variant || stock === 0} className="btn mt-8 w-full">
          {!size ? "Select a size" : stock === 0 ? "Sold out" : "Add to bag"}
        </button>

        <div className="mt-10 divide-y divide-line border-y border-line text-sm">
          {[
            ["Composition & care", "Made from natural fibres. Wash cool with similar colours, dry flat, and iron on a low setting. Dry clean tailored pieces."],
            ["Delivery & returns", "Complimentary delivery on orders over $150. Pay on delivery. Free returns within 30 days on unworn items."],
          ].map(([t, b]) => (
            <details key={t} className="group py-4">
              <summary className="flex cursor-pointer list-none items-center justify-between text-[11px] uppercase tracking-[0.18em]">
                {t}<Plus size={14} className="transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-3 text-muted leading-6">{b}</p>
            </details>
          ))}
        </div>
      </div>
    </div>
  );
}
