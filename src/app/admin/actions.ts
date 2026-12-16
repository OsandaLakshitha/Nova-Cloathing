"use server";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { db } from "@/lib/db";
import { createSession, destroySession, requireAdmin } from "@/lib/auth";
import { verifyPassword } from "@/lib/password";
import { ORDER_STATUSES, slugify } from "@/lib/format";

const refresh = () => revalidatePath("/", "layout");
type FormState = { error?: string };

/* ---------- Auth ---------- */
export async function login(_: FormState, fd: FormData): Promise<FormState> {
  const email = String(fd.get("email") ?? "").trim().toLowerCase();
  const password = String(fd.get("password") ?? "");
  const admin = await db.admin.findUnique({ where: { email } });
  // Same message either way so we don't reveal which emails exist.
  if (!admin || !verifyPassword(password, admin.passwordHash)) return { error: "Incorrect email or password." };
  await createSession(admin.id);
  redirect("/admin");
}

export async function logout() {
  await destroySession();
  redirect("/admin/login");
}

/* ---------- Products ---------- */
export async function saveProduct(_: FormState, fd: FormData): Promise<FormState> {
  await requireAdmin();
  const id = String(fd.get("id") ?? "");
  const name = String(fd.get("name") ?? "").trim();
  const slug = slugify(String(fd.get("slug") ?? "") || name);
  const description = String(fd.get("description") ?? "").trim();
  const price = Math.round(Number(fd.get("price")));
  const gender = String(fd.get("gender") ?? "unisex");
  const categoryId = String(fd.get("categoryId") ?? "");
  const images = String(fd.get("images") ?? "").split("\n").map((s) => s.trim()).filter(Boolean);

  let variants: { size: string; color: string; stock: number }[] = [];
  try { variants = JSON.parse(String(fd.get("variants") ?? "[]")); } catch {}
  const seen = new Set<string>();
  variants = variants
    .map((v) => ({ size: String(v.size ?? "").trim(), color: String(v.color ?? "").trim(), stock: Math.max(0, Math.floor(Number(v.stock) || 0)) }))
    .filter((v) => v.size && v.color && !seen.has(`${v.size}|${v.color}`) && seen.add(`${v.size}|${v.color}`));

  if (name.length < 2) return { error: "Please enter a product name." };
  if (!slug) return { error: "Please enter a valid URL slug." };
  if (!(price > 0)) return { error: "Price must be greater than zero." };
  if (!description) return { error: "Please add a description." };
  if (!categoryId) return { error: "Please choose a category." };
  if (!["men", "women", "unisex"].includes(gender)) return { error: "Invalid gender." };
  if (images.length === 0) return { error: "Add at least one image URL." };
  if (variants.length === 0) return { error: "Add at least one size / colour variant." };

  const clash = await db.product.findUnique({ where: { slug } });
  if (clash && clash.id !== id) return { error: "Another product already uses this slug." };

  const data = {
    name, slug, description, price, gender, categoryId,
    images: JSON.stringify(images),
    isNew: fd.get("isNew") === "on",
    isBestSeller: fd.get("isBestSeller") === "on",
    isFeatured: fd.get("isFeatured") === "on",
  };

  if (id) {
    await db.$transaction(async (tx) => {
      await tx.product.update({ where: { id }, data });
      const existing = await tx.variant.findMany({ where: { productId: id } });
      for (const v of existing) {
        if (!seen.has(`${v.size}|${v.color}`)) await tx.variant.delete({ where: { id: v.id } });
      }
      for (const v of variants) {
        await tx.variant.upsert({
          where: { productId_size_color: { productId: id, size: v.size, color: v.color } },
          update: { stock: v.stock },
          create: { productId: id, ...v },
        });
      }
    });
  } else {
    await db.product.create({ data: { ...data, variants: { create: variants } } });
  }
  refresh();
  redirect("/admin/products");
}

export async function deleteProduct(fd: FormData) {
  await requireAdmin();
  await db.product.delete({ where: { id: String(fd.get("id")) } });
  refresh();
}

export async function updatePrice(fd: FormData) {
  await requireAdmin();
  const price = Math.round(Number(fd.get("price")));
  if (!(price > 0)) return;
  await db.product.update({ where: { id: String(fd.get("id")) }, data: { price } });
  refresh();
}

/* ---------- Categories ---------- */
export async function createCategory(fd: FormData) {
  await requireAdmin();
  const name = String(fd.get("name") ?? "").trim();
  if (!name) return;
  await db.category.upsert({ where: { slug: slugify(name) }, update: {}, create: { name, slug: slugify(name) } });
  refresh();
}

export async function renameCategory(fd: FormData) {
  await requireAdmin();
  const name = String(fd.get("name") ?? "").trim();
  if (!name) return;
  await db.category.update({ where: { id: String(fd.get("id")) }, data: { name, slug: slugify(name) } });
  refresh();
}

export async function deleteCategory(fd: FormData) {
  await requireAdmin();
  const id = String(fd.get("id"));
  if ((await db.product.count({ where: { categoryId: id } })) > 0) return; // guarded in UI too
  await db.category.delete({ where: { id } });
  refresh();
}

/* ---------- Orders ---------- */
export async function updateOrderStatus(id: string, status: string) {
  await requireAdmin();
  if (!(ORDER_STATUSES as readonly string[]).includes(status)) return;
  const order = await db.order.findUnique({ where: { id }, include: { items: true } });
  if (!order || order.status === status) return;

  await db.$transaction(async (tx) => {
    const cancelling = status === "CANCELLED" && order.status !== "CANCELLED";
    const reviving = order.status === "CANCELLED" && status !== "CANCELLED";
    for (const i of order.items) {
      if (!i.productId) continue;
      const v = await tx.variant.findUnique({ where: { productId_size_color: { productId: i.productId, size: i.size, color: i.color } } });
      if (!v) continue;
      if (cancelling) await tx.variant.update({ where: { id: v.id }, data: { stock: v.stock + i.qty } });
      if (reviving) await tx.variant.update({ where: { id: v.id }, data: { stock: Math.max(0, v.stock - i.qty) } });
    }
    await tx.order.update({ where: { id }, data: { status } });
  });
  refresh();
}
