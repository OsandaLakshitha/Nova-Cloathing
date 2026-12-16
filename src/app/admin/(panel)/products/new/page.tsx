import { db } from "@/lib/db";
import ProductForm from "@/components/admin/ProductForm";

export const metadata = { title: "Add product" };

export default async function NewProduct() {
  const categories = await db.category.findMany({ orderBy: { name: "asc" } });
  return (
    <>
      <h1 className="display mb-10 text-5xl md:text-6xl">Add product</h1>
      <ProductForm categories={categories} initial={{ name: "", slug: "", description: "", price: 0, gender: "women", categoryId: "", images: [], isNew: true, isBestSeller: false, isFeatured: false, variants: [] }} />
    </>
  );
}
