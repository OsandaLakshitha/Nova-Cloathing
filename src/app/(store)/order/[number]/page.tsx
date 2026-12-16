import Link from "next/link";
import { notFound } from "next/navigation";
import { db } from "@/lib/db";
import { money } from "@/lib/format";

export const metadata = { title: "Order confirmed" };

export default async function OrderPage({ params }: { params: Promise<{ number: string }> }) {
  const order = await db.order.findUnique({ where: { number: (await params).number }, include: { items: true } });
  if (!order) notFound();

  return (
    <div className="mx-auto max-w-2xl px-5 py-20 md:py-32">
      <p className="eyebrow">Order {order.number}</p>
      <h1 className="display mt-5 text-6xl md:text-8xl">Thank you, <em>{order.name.split(" ")[0]}.</em></h1>
      <p className="mt-6 text-sm leading-7 text-charcoal">
        Your order is confirmed. We&apos;ll send updates to {order.email}. Please have {money(order.total)} ready in cash on delivery.
      </p>
      <ul className="mt-12 divide-y divide-line border-y border-line text-sm">
        {order.items.map((i) => (
          <li key={i.id} className="flex justify-between py-4">
            <span>{i.qty} × {i.name} <span className="text-muted">- {i.color}, {i.size}</span></span>
            <span>{money(i.price * i.qty)}</span>
          </li>
        ))}
        <li className="flex justify-between py-4 text-muted"><span>Delivery</span><span>{order.shipping === 0 ? "Complimentary" : money(order.shipping)}</span></li>
        <li className="flex items-baseline justify-between py-4"><span className="eyebrow !text-ink">Total</span><span className="font-serif text-3xl">{money(order.total)}</span></li>
      </ul>
      <p className="mt-8 text-xs text-muted">Delivering to {order.address}, {order.city}</p>
      <Link href="/shop" className="btn-outline mt-12">Continue shopping</Link>
    </div>
  );
}
