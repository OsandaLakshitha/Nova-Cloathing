"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Search } from "lucide-react";

type Params = { category?: string; gender?: string; q?: string; sort?: string; filter?: string };

export default function ShopToolbar({ categories, params }: { categories: { name: string; slug: string }[]; params: Params }) {
  const router = useRouter();
  const [q, setQ] = useState(params.q ?? "");

  const href = (patch: Partial<Params>) => {
    const next = { ...params, ...patch };
    const sp = new URLSearchParams();
    Object.entries(next).forEach(([k, v]) => v && sp.set(k, v));
    const s = sp.toString();
    return s ? `/shop?${s}` : "/shop";
  };

  const pill = (active: boolean) =>
    `whitespace-nowrap px-4 py-2 text-[11px] uppercase tracking-[0.18em] border transition-colors ${active ? "border-ink bg-ink text-cream" : "border-line hover:border-ink"}`;

  return (
    <div className="border-y border-line py-5">
      <div className="flex flex-col gap-5 lg:flex-row lg:items-center lg:justify-between">
        <div className="-mx-5 flex gap-2 overflow-x-auto px-5 lg:mx-0 lg:px-0">
          <Link href={href({ gender: undefined })} className={pill(!params.gender)}>All</Link>
          <Link href={href({ gender: "women" })} className={pill(params.gender === "women")}>Women</Link>
          <Link href={href({ gender: "men" })} className={pill(params.gender === "men")}>Men</Link>
          <span className="mx-2 hidden w-px bg-line lg:block" />
          {categories.map((c) => (
            <Link key={c.slug} href={href({ category: params.category === c.slug ? undefined : c.slug })} className={pill(params.category === c.slug)}>
              {c.name}
            </Link>
          ))}
        </div>
        <div className="flex items-center gap-4">
          <form onSubmit={(e) => { e.preventDefault(); router.push(href({ q: q.trim() || undefined })); }} className="relative flex-1 lg:w-56 lg:flex-none">
            <Search size={14} strokeWidth={1.25} className="absolute left-3 top-1/2 -translate-y-1/2 text-muted" />
            <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search" className="field !py-2.5 !pl-9 text-xs" />
          </form>
          <select
            value={params.sort ?? ""} onChange={(e) => router.push(href({ sort: e.target.value || undefined }))}
            className="border border-line bg-transparent px-3 py-2.5 text-[11px] uppercase tracking-[0.15em] outline-none focus:border-ink"
            aria-label="Sort"
          >
            <option value="">Newest</option>
            <option value="price-asc">Price: Low to High</option>
            <option value="price-desc">Price: High to Low</option>
          </select>
        </div>
      </div>
    </div>
  );
}
