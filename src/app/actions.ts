"use server";
import { db } from "@/lib/db";
import { revalidatePath } from "next/cache";
import { shippingFor } from "@/lib/format";

/* ---------- Newsletter ---------- */
export type NewsletterState = { ok?: boolean; message?: string; error?: string };
const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function subscribe(_: NewsletterState, fd: FormData): Promise<NewsletterState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  if (!EMAIL.test(email)) return { error: "Please enter a valid email address." };
  await db.subscriber.upsert({ where: { email }, update: {}, create: { email } });
  return { ok: true, message: "Thank you. Our next letter will find you soon." };
}

/* ---------- Orders ---------- */
type OrderInput = {
  customer: { name: string; email: string; phone: string; address: string; city: string };
  items: { productId: string; size: string; color: string; qty: number }[];
};
export type OrderResult =
  | { ok: true; number: string }
  | { ok: false; error?: string; fieldErrors?: Record<string, string> };

export async function placeOrder(input: OrderInput): Promise<OrderResult> {
  const c = input?.customer;
  const fieldErrors: Record<string, string> = {};
  const name = String(c?.name ?? "").trim();
  const email = String(c?.email ?? "").trim();
  const phone = String(c?.phone ?? "").trim();
  const address = String(c?.address ?? "").trim();
  const city = String(c?.city ?? "").trim();

  if (name.length < 2) fieldErrors.name = "Please enter your full name.";
  if (!EMAIL.test(email)) fieldErrors.email = "Please enter a valid email address.";
  if (phone.replace(/\D/g, "").length < 7) fieldErrors.phone = "Please enter a valid phone number.";
  if (address.length < 5) fieldErrors.address = "Please enter your delivery address.";
  if (city.length < 2) fieldErrors.city = "Please enter your city.";
  if (Object.keys(fieldErrors).length) return { ok: false, fieldErrors };
  if (!Array.isArray(input.items) || input.items.length === 0) return { ok: false, error: "Your bag is empty." };

  try {
    const number = `AT-${Date.now().toString().slice(-6)}${Math.floor(10 + Math.random() * 90)}`;
    await db.$transaction(async (tx) => {
      const lines: { productId: string; name: string; size: string; color: string; price: number; qty: number }[] = [];
      for (const it of input.items) {
        const qty = Math.floor(Number(it.qty));
        if (!(qty > 0)) throw new Error("Invalid quantity.");
        const v = await tx.variant.findUnique({
          where: { productId_size_color: { productId: it.productId, size: it.size, color: it.color } },
          include: { product: true },
        });
        if (!v) throw new Error("One of the items in your bag is no longer available.");
        if (v.stock < qty)
          throw new Error(v.stock === 0 ? `${v.product.name} (${v.size}) just sold out.` : `Only ${v.stock} of ${v.product.name} (${v.size}) left.`);
        await tx.variant.update({ where: { id: v.id }, data: { stock: { decrement: qty } } });
        lines.push({ productId: v.productId, name: v.product.name, size: v.size, color: v.color, price: v.product.price, qty });
      }
      const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
      const shipping = shippingFor(subtotal);
      await tx.order.create({
        data: { number, name, email, phone, address, city, subtotal, shipping, total: subtotal + shipping, items: { create: lines } },
      });
    });
    revalidatePath("/", "layout");
    return { ok: true, number };
  } catch (e) {
    return { ok: false, error: e instanceof Error ? e.message : "Something went wrong. Please try again." };
  }
}
