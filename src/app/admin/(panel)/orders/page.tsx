import { db } from "@/lib/db";
import { money } from "@/lib/format";
import StatusSelect from "@/components/admin/StatusSelect";

export const metadata = { title: "Orders" };

export default async function Orders() {
  const orders = await db.order.findMany({ include: { items: true }, orderBy: { createdAt: "desc" } });
  return (
    <>
      <h1 className="display text-5xl md:text-6xl">Orders</h1>
      <div className="mt-10 max-w-5xl divide-y divide-line border-y border-line">
        {orders.map((o) => (
          <details key={o.id} className="group py-1">
            <summary className="flex cursor-pointer list-none flex-wrap items-center gap-x-8 gap-y-2 py-4 text-sm">
              <span className="w-28">{o.number}</span>
              <span className="min-w-32 flex-1">{o.name}</span>
              <span className="hidden text-muted sm:block">{o.createdAt.toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" })}</span>
              <span className="w-20 text-right">{money(o.total)}</span>
              <span onClick={(e) => e.stopPropagation()}><StatusSelect id={o.id} status={o.status} /></span>
            </summary>
            <div className="grid gap-8 pb-6 pt-2 text-sm md:grid-cols-2">
              <div>
                <p className="eyebrow mb-3">Customer</p>
                <p>{o.name}</p><p className="text-muted">{o.email}</p><p className="text-muted">{o.phone}</p>
                <p className="mt-3 text-muted">{o.address}, {o.city}</p>
                <p className="mt-3 text-xs text-muted">Payment: Cash on delivery</p>
              </div>
              <div>
                <p className="eyebrow mb-3">Items</p>
                <ul className="space-y-2">
                  {o.items.map((i) => (
                    <li key={i.id} className="flex justify-between"><span>{i.qty} × {i.name} <span className="text-muted">({i.color}, {i.size})</span></span><span>{money(i.price * i.qty)}</span></li>
                  ))}
                </ul>
                <p className="mt-3 flex justify-between border-t border-line pt-3 text-muted"><span>Delivery</span><span>{o.shipping ? money(o.shipping) : "Free"}</span></p>
              </div>
            </div>
          </details>
        ))}
        {!orders.length && <p className="py-10 text-muted">No orders yet.</p>}
      </div>
    </>
  );
}
