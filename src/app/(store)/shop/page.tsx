import Link from "next/link";
import { getCategories, listProducts } from "@/lib/queries";
import ProductGrid from "@/components/ProductGrid";
import ShopToolbar from "@/components/ShopToolbar";

type SP = { category?: string; gender?: string; q?: string; sort?: string; filter?: string };

export default async function Shop({ searchParams }: { searchParams: Promise<SP> }) {
  const sp = await searchParams;
  const flag = sp.filter === "new" ? "isNew" : sp.filter === "best" ? "isBestSeller" : undefined;
  const [products, categories] = await Promise.all([
    listProducts({ category: sp.category, gender: sp.gender, q: sp.q, sort: sp.sort, flag }),
    getCategories(),
  ]);

  const title = sp.q ? `“${sp.q}”` : sp.filter === "new" ? "New In" : sp.filter === "best" ? "Best Sellers" : sp.gender === "women" ? "Women" : sp.gender === "men" ? "Men" : "All Products";

  return (
    <div className="mx-auto max-w-[1500px] px-5 pb-8 pt-14 md:px-10 md:pt-20">
      <div className="mb-12 flex items-end justify-between">
        <div>
          <p className="eyebrow">{sp.q ? "Search results" : "Shop"}</p>
          <h1 className="display mt-4 text-6xl md:text-8xl">{title}</h1>
        </div>
        <p className="eyebrow hidden md:block">{products.length} {products.length === 1 ? "piece" : "pieces"}</p>
      </div>
      <ShopToolbar categories={categories} params={sp} />
      <div className="mt-10">
        {products.length ? (
          <ProductGrid products={products} />
        ) : (
          <div className="py-32 text-center">
            <p className="display text-4xl">Nothing found</p>
            <p className="mt-3 text-sm text-muted">Try a different search or clear your filters.</p>
            <Link href="/shop" className="link-u mt-8 inline-block">Clear filters</Link>
          </div>
        )}
      </div>
    </div>
  );
}
