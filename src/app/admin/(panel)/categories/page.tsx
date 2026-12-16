import { db } from "@/lib/db";
import { createCategory, deleteCategory, renameCategory } from "../../actions";
import ConfirmButton from "@/components/admin/ConfirmButton";

export const metadata = { title: "Categories" };

export default async function Categories() {
  const cats = await db.category.findMany({ include: { _count: { select: { products: true } } }, orderBy: { name: "asc" } });
  return (
    <>
      <h1 className="display text-5xl md:text-6xl">Categories</h1>
      <form action={createCategory} className="mt-10 flex max-w-md gap-3">
        <input name="name" placeholder="New category name" required className="field" />
        <button className="btn shrink-0">Add</button>
      </form>
      <ul className="mt-10 max-w-2xl divide-y divide-line border-y border-line">
        {cats.map((c) => (
          <li key={c.id} className="flex items-center justify-between gap-4 py-3">
            <form action={renameCategory} className="flex flex-1 items-center gap-3">
              <input type="hidden" name="id" value={c.id} />
              <input name="name" defaultValue={c.name} className="w-full max-w-[220px] border border-transparent bg-transparent px-2 py-1.5 text-sm outline-none hover:border-line focus:border-ink" />
              <button className="text-[11px] uppercase tracking-wider text-muted hover:text-ink">Rename</button>
            </form>
            <span className="text-xs text-muted">{c._count.products} products</span>
            <form action={deleteCategory}>
              <input type="hidden" name="id" value={c.id} />
              {c._count.products === 0 ? (
                <ConfirmButton message={`Delete "${c.name}"?`} className="text-[11px] uppercase tracking-wider text-[#9a3b2b] hover:opacity-60">Delete</ConfirmButton>
              ) : (
                <span className="text-[11px] uppercase tracking-wider text-line" title="Move or delete its products first">Delete</span>
              )}
            </form>
          </li>
        ))}
      </ul>
    </>
  );
}
