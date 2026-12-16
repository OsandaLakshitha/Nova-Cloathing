"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, useTransition } from "react";
import { Banknote } from "lucide-react";
import { placeOrder } from "@/app/actions";
import { useStore } from "./store";
import SafeImage from "./SafeImage";
import { money, shippingFor } from "@/lib/format";

const FIELDS = [
  { name: "name", label: "Full name", type: "text", auto: "name", span: 2 },
  { name: "email", label: "Email", type: "email", auto: "email", span: 1 },
  { name: "phone", label: "Phone", type: "tel", auto: "tel", span: 1 },
  { name: "address", label: "Address", type: "text", auto: "street-address", span: 2 },
  { name: "city", label: "City", type: "text", auto: "address-level2", span: 2 },
] as const;

export default function CheckoutForm() {
  const { items, subtotal, hydrated, clear, toast } = useStore();
  const router = useRouter();
  const [pending, start] = useTransition();
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [formError, setFormError] = useState("");

  const shipping = shippingFor(subtotal);

  if (!hydrated) return <div className="skeleton mx-auto mt-20 h-96 max-w-5xl" />;

  if (items.length === 0)
    return (
      <div className="py-32 text-center">
        <p className="display text-5xl">Your bag is empty</p>
        <p className="mt-4 text-sm text-muted">Add a few pieces before checking out.</p>
        <Link href="/shop" className="btn mt-8">Continue shopping</Link>
      </div>
    );

  const submit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const fd = new FormData(e.currentTarget);
    const customer = Object.fromEntries(FIELDS.map((f) => [f.name, String(fd.get(f.name) ?? "")])) as Record<(typeof FIELDS)[number]["name"], string>;
    setErrors({}); setFormError("");
    start(async () => {
      const res = await placeOrder({ customer, items: items.map((i) => ({ productId: i.productId, size: i.size, color: i.color, qty: i.qty })) });
      if (res.ok) { clear(); toast("Order placed"); router.push(`/order/${res.number}`); }
      else { setErrors(res.fieldErrors ?? {}); setFormError(res.error ?? ""); if (res.error) toast(res.error); }
    });
  };

  return (
    <div className="grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-24">
      <form onSubmit={submit} noValidate className="space-y-10">
        <section>
          <h2 className="eyebrow mb-6">Contact & delivery</h2>
          <div className="grid gap-5 sm:grid-cols-2">
            {FIELDS.map((f) => (
              <div key={f.name} className={f.span === 2 ? "sm:col-span-2" : ""}>
                <label htmlFor={f.name} className="label">{f.label}</label>
                <input id={f.name} name={f.name} type={f.type} autoComplete={f.auto}
                  aria-invalid={!!errors[f.name]} className={`field ${errors[f.name] ? "!border-[#9a3b2b]" : ""}`} />
                {errors[f.name] && <p className="err">{errors[f.name]}</p>}
              </div>
            ))}
          </div>
        </section>

        <section>
          <h2 className="eyebrow mb-6">Payment</h2>
          <div className="flex items-start gap-4 border border-ink p-5">
            <Banknote size={20} strokeWidth={1.25} className="mt-0.5" />
            <div>
              <p className="text-sm">Cash on delivery</p>
              <p className="mt-1 text-xs text-muted">Pay in cash when your order arrives. No card details needed.</p>
            </div>
          </div>
        </section>

        {formError && <p className="err !text-sm border border-[#9a3b2b]/40 p-4">{formError}</p>}
        <button disabled={pending} className="btn w-full">{pending ? "Placing order…" : `Place order · ${money(subtotal + shipping)}`}</button>
      </form>

      <aside className="h-fit border border-line p-6 md:p-8 lg:sticky lg:top-24">
        <h2 className="eyebrow mb-6">Order summary</h2>
        <ul className="divide-y divide-line">
          {items.map((i) => (
            <li key={i.key} className="flex gap-4 py-4 first:pt-0">
              <div className="relative w-16 shrink-0">
                <SafeImage src={i.image} alt={i.name} className="aspect-[4/5] w-full object-cover" />
                <span className="absolute -right-2 -top-2 flex h-5 w-5 items-center justify-center rounded-full bg-ink text-[10px] text-cream">{i.qty}</span>
              </div>
              <div className="flex-1 text-sm"><p>{i.name}</p><p className="mt-1 text-xs text-muted">{i.color} · {i.size}</p></div>
              <p className="text-sm">{money(i.price * i.qty)}</p>
            </li>
          ))}
        </ul>
        <dl className="mt-6 space-y-3 border-t border-line pt-6 text-sm">
          <div className="flex justify-between"><dt className="text-muted">Subtotal</dt><dd>{money(subtotal)}</dd></div>
          <div className="flex justify-between"><dt className="text-muted">Delivery</dt><dd>{shipping === 0 ? "Complimentary" : money(shipping)}</dd></div>
          <div className="flex items-baseline justify-between border-t border-line pt-4"><dt className="eyebrow !text-ink">Total</dt><dd className="font-serif text-3xl">{money(subtotal + shipping)}</dd></div>
        </dl>
      </aside>
    </div>
  );
}
