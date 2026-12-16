"use client";
import Link from "next/link";
import { useActionState, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { saveProduct } from "@/app/admin/actions";

type V = { size: string; color: string; stock: number };
type Initial = {
  id?: string; name: string; slug: string; description: string; price: number; gender: string; categoryId: string;
  images: string[]; isNew: boolean; isBestSeller: boolean; isFeatured: boolean; variants: V[];
};

export default function ProductForm({ initial, categories }: { initial: Initial; categories: { id: string; name: string }[] }) {
  const [state, action, pending] = useActionState(saveProduct, {});
  const [variants, setVariants] = useState<V[]>(initial.variants.length ? initial.variants : [{ size: "M", color: "Black", stock: 5 }]);
  const set = (i: number, patch: Partial<V>) => setVariants((vs) => vs.map((v, j) => (j === i ? { ...v, ...patch } : v)));

  return (
    <form action={action} className="max-w-4xl space-y-10">
      <input type="hidden" name="id" value={initial.id ?? ""} />
      <input type="hidden" name="variants" value={JSON.stringify(variants)} />

      <section className="grid gap-5 sm:grid-cols-2">
        <div className="sm:col-span-2"><label className="label">Name</label><input name="name" defaultValue={initial.name} className="field" required /></div>
        <div><label className="label">URL slug (optional)</label><input name="slug" defaultValue={initial.slug} placeholder="auto from name" className="field" /></div>
        <div><label className="label">Price (USD)</label><input name="price" type="number" min="1" step="1" defaultValue={initial.price || ""} className="field" required /></div>
        <div>
          <label className="label">Category</label>
          <select name="categoryId" defaultValue={initial.categoryId} className="field" required>
            <option value="">Select…</option>
            {categories.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
          </select>
        </div>
        <div>
          <label className="label">Department</label>
          <select name="gender" defaultValue={initial.gender} className="field">
            <option value="women">Women</option><option value="men">Men</option><option value="unisex">Unisex</option>
          </select>
        </div>
        <div className="sm:col-span-2"><label className="label">Description</label><textarea name="description" rows={4} defaultValue={initial.description} className="field" required /></div>
        <div className="sm:col-span-2">
          <label className="label">Image URLs (one per line - first is the main image, second shows on hover)</label>
          <textarea name="images" rows={3} defaultValue={initial.images.join("\n")} className="field font-mono text-xs" required />
        </div>
        <div className="flex flex-wrap gap-6 text-sm sm:col-span-2">
          {([["isNew", "New arrival", initial.isNew], ["isBestSeller", "Best seller", initial.isBestSeller], ["isFeatured", "Featured", initial.isFeatured]] as const).map(([n, l, d]) => (
            <label key={n} className="flex items-center gap-2"><input type="checkbox" name={n} defaultChecked={d} className="h-4 w-4 accent-ink" />{l}</label>
          ))}
        </div>
      </section>

      <section>
        <div className="mb-4 flex items-center justify-between">
          <h3 className="eyebrow">Variants & stock</h3>
          <button type="button" onClick={() => setVariants((v) => [...v, { size: "", color: v.at(-1)?.color ?? "", stock: 0 }])} className="flex items-center gap-1 text-[11px] uppercase tracking-[0.15em] hover:opacity-60">
            <Plus size={14} /> Add variant
          </button>
        </div>
        <div className="space-y-2">
          {variants.map((v, i) => (
            <div key={i} className="grid grid-cols-[1fr_1.4fr_90px_36px] gap-2">
              <input value={v.size} onChange={(e) => set(i, { size: e.target.value })} placeholder="Size (M, 32, One Size)" className="field !py-2.5" />
              <input value={v.color} onChange={(e) => set(i, { color: e.target.value })} placeholder="Colour" className="field !py-2.5" />
              <input type="number" min="0" value={v.stock} onChange={(e) => set(i, { stock: Number(e.target.value) })} className="field !py-2.5" aria-label="Stock" />
              <button type="button" onClick={() => setVariants((vs) => vs.filter((_, j) => j !== i))} aria-label="Remove variant" className="flex items-center justify-center text-muted hover:text-ink"><Trash2 size={15} strokeWidth={1.25} /></button>
            </div>
          ))}
        </div>
      </section>

      {state.error && <p className="err !text-sm border border-[#9a3b2b]/40 p-4">{state.error}</p>}
      <div className="flex gap-4">
        <button disabled={pending} className="btn">{pending ? "Saving…" : initial.id ? "Save changes" : "Create product"}</button>
        <Link href="/admin/products" className="btn-outline">Cancel</Link>
      </div>
    </form>
  );
}
