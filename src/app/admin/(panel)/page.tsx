import Link from "next/link";
import { db } from "@/lib/db";
import { money } from "@/lib/format";

export const metadata = { title: "Admin overview" };

export default async function Dashboard() {
  const [orders, productCount, subscribers, lowStock, recent] = await Promise.all([
    db.order.findMany({ select: { total: true, status: true } }),
    db.product.count(),
    db.subscriber.count(),
    db.variant.findMany({ where: { stock: { lte: 3 } }, include: { product: true }, orderBy: { stock: "asc" }, take: 8 }),
    db.order.findMany({ orderBy: { createdAt: "desc" }, take: 5 }),
  ]);
  const live = orders.filter((o) => o.status !== "CANCELLED");
  const stats = [
    ["Revenue", money(live.reduce((s, o) => s + o.total, 0))],
    ["Orders", String(orders.length)],
    ["Pending", String(orders.filter((o) => o.status === "PENDING").length)],
    ["Products", String(productCount)],
    ["Subscribers", String(subscribers)],
  ];

  return (
    <>
      <h1 className="display text-5xl md:text-6xl">Overview</h1>
      <div className="mt-10 grid grid-cols-2 border border-line md:grid-cols-5">
        {stats.map(([l, v], i) => (
          <div key={l} className={`p-6 ${i ? "md:border-l" : ""} ${i % 2 ? "border-l md:border-l" : ""} border-line`}>
            <p className="eyebrow">{l}</p><p className="display mt-3 text-4xl">{v}</p>
          </div>
        ))}
      </div>

      <div className="mt-14 grid gap-14 xl:grid-cols-2">
        <section>
          <div className="mb-4 flex items-baseline justify-between"><h2 className="eyebrow">Recent orders</h2><Link href="/admin/orders" className="link-u">All orders</Link></div>
          <table className="w-full text-sm">
            <tbody className="divide-y divide-line border-y border-line">
              {recent.map((o) => (
                <tr key={o.id}><td className="py-3">{o.number}</td><td>{o.name}</td><td className="text-[11px] uppercase tracking-wider text-muted">{o.status}</td><td className="text-right">{money(o.total)}</td></tr>
              ))}
              {!recent.length && <tr><td className="py-6 text-muted">No orders yet.</td></tr>}
            </tbody>
          </table>
        </section>
        <section>
          <h2 className="eyebrow mb-4">Low stock</h2>
          <table className="w-full text-sm">
            <tbody className="divide-y divide-line border-y border-line">
              {lowStock.map((v) => (
                <tr key={v.id}><td className="py-3"><Link href={`/admin/products/${v.productId}`} className="hover:underline">{v.product.name}</Link></td><td className="text-muted">{v.color} · {v.size}</td><td className={`text-right ${v.stock === 0 ? "text-[#9a3b2b]" : ""}`}>{v.stock === 0 ? "Out" : `${v.stock} left`}</td></tr>
              ))}
              {!lowStock.length && <tr><td className="py-6 text-muted">Everything is well stocked.</td></tr>}
            </tbody>
          </table>
        </section>
      </div>
    </>
  );
}
