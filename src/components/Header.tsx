"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, Search, ShoppingBag, X } from "lucide-react";
import { useStore } from "./store";

const NAV = [
  { href: "/shop?gender=women", label: "Women" },
  { href: "/shop?gender=men", label: "Men" },
  { href: "/shop?filter=new", label: "New In" },
];

export default function Header() {
  const { count, setOpen, hydrated } = useStore();
  const router = useRouter();
  const [menu, setMenu] = useState(false);
  const [search, setSearch] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    document.body.style.overflow = menu || search ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [menu, search]);

  const go = (e: React.FormEvent) => {
    e.preventDefault();
    if (!q.trim()) return;
    setSearch(false);
    router.push(`/shop?q=${encodeURIComponent(q.trim())}`);
    setQ("");
  };

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-cream">
      <div className="mx-auto grid h-16 max-w-[1500px] grid-cols-3 items-center px-5 md:px-10">
        <nav className="hidden items-center gap-8 md:flex">
          {NAV.map((n) => (
            <Link key={n.label} href={n.href} className="text-[11px] uppercase tracking-[0.2em] transition-opacity hover:opacity-50">
              {n.label}
            </Link>
          ))}
        </nav>
        <button className="justify-self-start md:hidden" onClick={() => setMenu(true)} aria-label="Open menu">
          <Menu size={20} strokeWidth={1.25} />
        </button>

        <Link href="/" className="justify-self-center font-serif text-[26px] font-light tracking-[0.38em] pl-[0.38em]">
          NOVA
        </Link>

        <div className="flex items-center justify-self-end gap-5">
          <button onClick={() => setSearch(true)} aria-label="Search" className="transition-opacity hover:opacity-50">
            <Search size={18} strokeWidth={1.25} />
          </button>
          <button onClick={() => setOpen(true)} aria-label="Open bag" className="flex items-center gap-2 transition-opacity hover:opacity-50">
            <ShoppingBag size={18} strokeWidth={1.25} />
            <span className="min-w-3 text-[11px] tracking-widest">{hydrated ? count : 0}</span>
          </button>
        </div>
      </div>

      {menu && (
        <div className="fixed inset-0 z-50 flex flex-col bg-cream px-5 py-5">
          <div className="flex items-center justify-between">
            <span className="font-serif text-[26px] font-light tracking-[0.38em]">NOVA</span>
            <button onClick={() => setMenu(false)} aria-label="Close menu"><X size={22} strokeWidth={1.25} /></button>
          </div>
          <nav className="mt-16 flex flex-col gap-6">
            {[...NAV, { href: "/shop", label: "All Products" }].map((n) => (
              <Link key={n.label} href={n.href} onClick={() => setMenu(false)} className="display text-5xl">
                {n.label}
              </Link>
            ))}
          </nav>
        </div>
      )}

      {search && (
        <div className="fixed inset-0 z-50 bg-cream px-5 py-5 md:px-10">
          <div className="mx-auto max-w-3xl">
            <div className="flex justify-end">
              <button onClick={() => setSearch(false)} aria-label="Close search"><X size={22} strokeWidth={1.25} /></button>
            </div>
            <form onSubmit={go} className="mt-24">
              <label className="eyebrow">Search the collection</label>
              <input
                autoFocus value={q} onChange={(e) => setQ(e.target.value)}
                placeholder="Linen, blazer, dress…"
                className="display mt-4 w-full border-b border-ink bg-transparent pb-4 text-5xl outline-none placeholder:text-line md:text-7xl"
              />
              <p className="mt-6 text-xs text-muted">Press enter to search</p>
            </form>
          </div>
        </div>
      )}
    </header>
  );
}
