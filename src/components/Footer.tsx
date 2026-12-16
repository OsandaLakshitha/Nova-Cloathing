import Link from "next/link";

const cols = [
  { title: "Shop", links: [["Women", "/shop?gender=women"], ["Men", "/shop?gender=men"], ["New In", "/shop?filter=new"], ["Best Sellers", "/shop?filter=best"]] },
  { title: "Care", links: [["Delivery", "#"], ["Returns", "#"], ["Size Guide", "#"], ["Contact", "#"]] },
  { title: "NOVA", links: [["Our Story", "/#story"], ["Materials", "#"], ["Journal", "#"], ["Stockists", "#"]] },
];

export default function Footer() {
  return (
    <footer className="mt-32 border-t border-line">
      <div className="mx-auto max-w-[1500px] px-5 pt-16 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.4fr_repeat(3,1fr)]">
          <p className="max-w-xs font-serif text-2xl font-light leading-snug">Considered clothing, made slowly, worn for years.</p>
          {cols.map((c) => (
            <div key={c.title}>
              <h4 className="eyebrow mb-5">{c.title}</h4>
              <ul className="space-y-3 text-sm">
                {c.links.map(([l, h]) => (
                  <li key={l}><Link href={h} className="transition-opacity hover:opacity-50">{l}</Link></li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-20 overflow-hidden border-t border-line pt-6">
          <div className="font-serif text-[22vw] font-light leading-[0.8] tracking-[0.1em] text-sand select-none">NOVA</div>
        </div>
        <div className="flex flex-col justify-between gap-2 border-t border-line py-6 text-[11px] uppercase tracking-[0.18em] text-muted md:flex-row">
          <span>© {new Date().getFullYear()} Nova. Demo store.</span>
          <Link href="/admin" className="transition-opacity hover:opacity-50">Admin</Link>
        </div>
      </div>
    </footer>
  );
}
