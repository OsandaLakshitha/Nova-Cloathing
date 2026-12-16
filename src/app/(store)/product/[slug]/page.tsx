import Link from "next/link";
import { notFound } from "next/navigation";
import { getProduct, listProducts, toCard } from "@/lib/queries";
import ProductView from "@/components/ProductView";
import ProductGrid from "@/components/ProductGrid";

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }) {
  const p = await getProduct((await params).slug);
  return { title: p?.name ?? "Product" };
}

export default async function ProductPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const p = await getProduct(slug);
  if (!p) notFound();

  const sameCat = await listProducts({ category: p.category.slug, excludeId: p.id, take: 4 });
  const related = sameCat.length >= 4 ? sameCat : [...sameCat, ...(await listProducts({ excludeId: p.id, take: 8 })).filter((x) => !sameCat.some((s) => s.id === x.id))].slice(0, 4);

  return (
    <>
      <nav className="mx-auto max-w-[1500px] px-5 pt-6 text-[11px] uppercase tracking-[0.18em] text-muted md:px-10">
        <Link href="/shop" className="hover:text-ink">Shop</Link> / <Link href={`/shop?category=${p.category.slug}`} className="hover:text-ink">{p.category.name}</Link>
      </nav>
      <ProductView product={toCard(p)} description={p.description} />
      <section className="mx-auto mt-28 max-w-[1500px] px-5 md:px-10">
        <h2 className="display mb-10 text-4xl md:text-5xl">You may also like</h2>
        <ProductGrid products={related} />
      </section>
    </>
  );
}
