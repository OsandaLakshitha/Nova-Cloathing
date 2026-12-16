import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { parseImages } from "@/lib/queries";
import { sortSizes } from "@/lib/format";
import ProductForm from "@/components/admin/ProductForm";

export const metadata = { title: "Edit product" };

export default async function EditProduct({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const [p, categories] = await Promise.all([
    db.product.findUnique({ where: { id }, include: { variants: true } }),
    db.category.findMany({ orderBy: { name: "asc" } }),
  ]);
  if (!p) notFound();
  const order = sortSizes([...new Set(p.variants.map((v) => v.size))]);
  const variants = [...p.variants]
    .sort((a, b) => a.color.localeCompare(b.color) || order.indexOf(a.size) - order.indexOf(b.size))
    .map(({ size, color, stock }) => ({ size, color, stock }));

  return (
    <>
      <h1 className="display mb-10 text-5xl md:text-6xl">Edit product</h1>
      <ProductForm categories={categories} initial={{ id: p.id, name: p.name, slug: p.slug, description: p.description, price: p.price, gender: p.gender, categoryId: p.categoryId, images: parseImages(p.images), isNew: p.isNew, isBestSeller: p.isBestSeller, isFeatured: p.isFeatured, variants }} />
    </>
  );
}
