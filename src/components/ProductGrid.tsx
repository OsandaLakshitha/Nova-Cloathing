import ProductCard from "./ProductCard";
import type { CardProduct } from "@/lib/types";

export default function ProductGrid({ products, cols = 4 }: { products: CardProduct[]; cols?: 3 | 4 }) {
  return (
    <div className={`grid grid-cols-2 gap-x-3 gap-y-10 md:gap-x-5 ${cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>
      {products.map((p) => <ProductCard key={p.id} product={p} />)}
    </div>
  );
}
