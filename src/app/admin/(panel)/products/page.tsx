import Link from "next/link";
import { db } from "@/lib/db";
import { parseImages } from "@/lib/queries";
import { deleteProduct, updatePrice } from "../../actions";
import ConfirmButton from "@/components/admin/ConfirmButton";
import SafeImage from "@/components/SafeImage";

export const metadata = { title: "Products" };

export default async function Products() {
  const products = await db.product.findMany({ include: { category: true, variants: true }, orderBy: { createdAt: "desc" } });
  return (
    <>
      <div className="flex items-end justify-between">
        <h1 className="display text-5xl md:text-6xl">Products</h1>
        <Link href="/admin/products/new" className="btn">Add product</Link>
      </div>
      <div className="mt-10 overflow-x-auto">
        <table className="w-full min-w-[760px] text-sm">
          <thead className="eyebrow border-b border-line text-left"><tr>
            <th className="pb-3 font-normal">Product</th><th className="font-normal">Category</th><th className="font-normal">Stock</th><th className="font-normal">Price ($)</th><th />
          </tr></thead>
          <tbody className="divide-y divide-line">
            {products.map((p) => {
              const stock = p.variants.reduce((s, v) => s + v.stock, 0);
              return (
                <tr key={p.id}>
                  <td className="py-3">
                    <Link href={`/admin/products/${p.id}`} className="flex items-center gap-4 hover:opacity-70">
                      <SafeImage src={parseImages(p.images)[0]} alt="" className="h-16 w-12 object-cover" />
                      <span>{p.name}</span>
                    </Link>
                  </td>
                  <td className="text-muted">{p.category.name}</td>
                  <td className={stock === 0 ? "text-[#9a3b2b]" : ""}>{stock === 0 ? "Sold out" : stock}</td>
                  <td>
                    <form action={updatePrice} className="flex items-center gap-2">
                      <input type="hidden" name="id" value={p.id} />
                      <input name="price" type="number" min="1" defaultValue={p.price} className="w-20 border border-line bg-transparent px-2 py-1.5 outline-none focus:border-ink" />
                      <button className="text-[11px] uppercase tracking-wider text-muted hover:text-ink">Save</button>
                    </form>
                  </td>
                  <td className="text-right">
                    <Link href={`/admin/products/${p.id}`} className="mr-5 text-[11px] uppercase tracking-wider hover:opacity-60">Edit</Link>
                    <form action={deleteProduct} className="inline">
                      <input type="hidden" name="id" value={p.id} />
                      <ConfirmButton message={`Delete "${p.name}"? This cannot be undone.`} className="text-[11px] uppercase tracking-wider text-[#9a3b2b] hover:opacity-60">Delete</ConfirmButton>
                    </form>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </>
  );
}
