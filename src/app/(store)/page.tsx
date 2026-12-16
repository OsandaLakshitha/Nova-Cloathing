import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { listProducts } from "@/lib/queries";
import ProductGrid from "@/components/ProductGrid";
import SafeImage from "@/components/SafeImage";
import NewsletterForm from "@/components/NewsletterForm";

const u = (id: string, w = 1600) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=80`;

export default async function Home() {
  const [fresh, best] = await Promise.all([
    listProducts({ flag: "isNew", take: 4 }),
    listProducts({ flag: "isBestSeller", take: 4 }),
  ]);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[calc(100svh-6.5rem)] min-h-[560px] w-full overflow-hidden bg-sand">
        <SafeImage src={u("1539109136881-3be0616acf4b", 2200)} alt="Autumn collection" className="absolute inset-0 h-full w-full object-cover object-top" />
        <div className="absolute inset-0 bg-ink/25" />
        <div className="relative mx-auto flex h-full max-w-[1500px] flex-col justify-end px-5 pb-12 text-cream md:px-10 md:pb-16">
          <p className="eyebrow fade-up !text-cream/80">Autumn / Winter 2026</p>
          <h1 className="display fade-up-2 mt-5 max-w-4xl text-[clamp(3.5rem,10vw,9rem)]">
            The Quiet <br className="hidden md:block" /><em className="font-light">Season</em>
          </h1>
          <div className="fade-up-3 mt-8 flex items-center gap-8">
            <Link href="/shop" className="inline-flex items-center gap-2 bg-cream px-8 py-3.5 text-[11px] uppercase tracking-[0.2em] text-ink transition-colors hover:bg-white">
              Shop now
            </Link>
            <Link href="/shop?filter=new" className="link-u">New arrivals</Link>
          </div>
        </div>
      </section>

      {/* Statement */}
      <section className="mx-auto max-w-5xl px-5 py-28 text-center md:py-40">
        <p className="eyebrow">The philosophy</p>
        <p className="display mt-8 text-4xl md:text-6xl">
          Clothing for the way you actually live - <em>cut with restraint</em>, made from materials that improve with time.
        </p>
      </section>

      {/* New arrivals */}
      <section className="mx-auto max-w-[1500px] px-5 md:px-10">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="display text-4xl md:text-6xl">New Arrivals</h2>
          <Link href="/shop?filter=new" className="link-u">View all</Link>
        </div>
        <ProductGrid products={fresh} />
      </section>

      {/* Collections - asymmetric */}
      <section className="mx-auto mt-32 max-w-[1500px] px-5 md:mt-44 md:px-10">
        <p className="eyebrow mb-10">Collections</p>
        <div className="grid gap-6 md:grid-cols-12 md:gap-8">
          <Link href="/shop?gender=women" className="group md:col-span-7">
            <div className="overflow-hidden bg-sand">
              <SafeImage src={u("1515886657613-9f3515b0c78f", 1400)} alt="Women" className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03] md:aspect-[5/6]" />
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="display text-4xl md:text-5xl"><span className="mr-4 font-sans text-xs tracking-widest text-muted">01</span>Women</span>
              <ArrowUpRight size={20} strokeWidth={1.25} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </Link>
          <Link href="/shop?gender=men" className="group md:col-span-5 md:mt-40">
            <div className="overflow-hidden bg-sand">
              <SafeImage src={u("1507679799987-c73779587ccf", 1200)} alt="Men" className="aspect-[4/5] w-full object-cover transition-transform duration-[1400ms] ease-out group-hover:scale-[1.03]" />
            </div>
            <div className="mt-4 flex items-baseline justify-between">
              <span className="display text-4xl md:text-5xl"><span className="mr-4 font-sans text-xs tracking-widest text-muted">02</span>Men</span>
              <ArrowUpRight size={20} strokeWidth={1.25} className="transition-transform group-hover:translate-x-1 group-hover:-translate-y-1" />
            </div>
          </Link>
        </div>
        <div className="mt-16 grid grid-cols-3 border-y border-line md:mt-24">
          {[["Outerwear", "jackets"], ["Dresses", "dresses"], ["Accessories", "accessories"]].map(([l, s]) => (
            <Link key={s} href={`/shop?category=${s}`} className="group flex items-center justify-between border-r border-line px-4 py-8 last:border-r-0 md:px-10 md:py-12">
              <span className="display text-2xl md:text-5xl">{l}</span>
              <ArrowUpRight size={18} strokeWidth={1.25} className="hidden transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 md:block" />
            </Link>
          ))}
        </div>
      </section>

      {/* Editorial split */}
      <section className="mx-auto mt-32 grid max-w-[1500px] items-center gap-12 px-5 md:mt-44 md:grid-cols-2 md:gap-24 md:px-10">
        <div className="overflow-hidden bg-sand">
          <SafeImage src={u("1483985988355-763728e1935b", 1300)} alt="Craft" className="aspect-[4/5] w-full object-cover" />
        </div>
        <div className="max-w-md">
          <p className="eyebrow">Craft</p>
          <h2 className="display mt-6 text-5xl md:text-7xl">Made slowly, <em>on purpose.</em></h2>
          <p className="mt-8 text-sm leading-7 text-charcoal">
            Every piece begins with the fabric. We work with small mills in Portugal, Italy and Japan, and cut in limited runs so nothing is made that will not be worn.
          </p>
          <dl className="mt-10 divide-y divide-line border-y border-line text-sm">
            {[["Fabric", "Natural fibres only"], ["Runs", "Fewer than 400 per style"], ["Repairs", "Free for life"]].map(([k, v]) => (
              <div key={k} className="flex justify-between py-4"><dt className="text-muted">{k}</dt><dd>{v}</dd></div>
            ))}
          </dl>
          <Link href="/shop" className="link-u mt-10 inline-block">Explore the collection</Link>
        </div>
      </section>

      {/* Best sellers */}
      <section className="mx-auto mt-32 max-w-[1500px] px-5 md:mt-44 md:px-10">
        <div className="mb-10 flex items-end justify-between">
          <h2 className="display text-4xl md:text-6xl">Best Sellers</h2>
          <Link href="/shop?filter=best" className="link-u">View all</Link>
        </div>
        <ProductGrid products={best} />
      </section>

      {/* Brand story */}
      <section id="story" className="mt-32 bg-ink text-cream md:mt-44">
        <div className="mx-auto grid max-w-[1500px] gap-12 px-5 py-24 md:grid-cols-[1fr_1.2fr] md:gap-24 md:px-10 md:py-36">
          <div>
            <p className="eyebrow !text-cream/60">Our story</p>
            <p className="display mt-8 text-5xl md:text-7xl">Since 2019, <em>one idea.</em></p>
          </div>
          <div className="self-end">
            <p className="font-serif text-2xl font-light leading-relaxed md:text-3xl">
              Nova began as a small studio with a single belief: that the best clothes are the ones you stop thinking about. Quiet, well-cut, and there when you need them.
            </p>
            <div className="mt-14 grid grid-cols-3 gap-6 border-t border-cream/20 pt-8">
              {[["2019", "Founded"], ["12", "Partner mills"], ["100%", "Natural fibres"]].map(([n, l]) => (
                <div key={l}><div className="display text-4xl md:text-5xl">{n}</div><div className="eyebrow mt-2 !text-cream/60">{l}</div></div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter */}
      <section className="mx-auto max-w-3xl px-5 py-28 text-center md:py-40">
        <p className="eyebrow">Newsletter</p>
        <h2 className="display mt-6 text-5xl md:text-7xl">Letters from <em>the atelier</em></h2>
        <p className="mx-auto mt-6 max-w-sm text-sm text-muted">New collections, quiet sales and the occasional note on how things are made.</p>
        <NewsletterForm />
      </section>
    </>
  );
}
