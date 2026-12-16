import type { Prisma } from "@prisma/client";
import { db } from "./db";
import type { CardProduct } from "./types";

const include = { variants: true, category: true } satisfies Prisma.ProductInclude;
export type FullProduct = Prisma.ProductGetPayload<{ include: typeof include }>;

export const parseImages = (json: string): string[] => {
  try {
    const v = JSON.parse(json);
    return Array.isArray(v) ? v : [];
  } catch {
    return [];
  }
};

export function toCard(p: FullProduct): CardProduct {
  return {
    id: p.id,
    slug: p.slug,
    name: p.name,
    price: p.price,
    images: parseImages(p.images),
    category: p.category.name,
    gender: p.gender,
    isNew: p.isNew,
    variants: p.variants.map((v) => ({ size: v.size, color: v.color, stock: v.stock })),
  };
}

type Opts = {
  category?: string;
  gender?: string;
  q?: string;
  sort?: string;
  flag?: "isNew" | "isBestSeller" | "isFeatured";
  take?: number;
  excludeId?: string;
};

export async function listProducts(o: Opts = {}) {
  const where: Prisma.ProductWhereInput = { AND: [] };
  const and = where.AND as Prisma.ProductWhereInput[];
  if (o.category) and.push({ category: { slug: o.category } });
  if (o.gender === "men" || o.gender === "women")
    and.push({ gender: { in: [o.gender, "unisex"] } });
  if (o.q) and.push({ OR: [{ name: { contains: o.q } }, { description: { contains: o.q } }, { category: { name: { contains: o.q } } }] });
  if (o.flag) and.push({ [o.flag]: true });
  if (o.excludeId) and.push({ id: { not: o.excludeId } });

  const orderBy: Prisma.ProductOrderByWithRelationInput =
    o.sort === "price-asc" ? { price: "asc" } : o.sort === "price-desc" ? { price: "desc" } : { createdAt: "desc" };

  const rows = await db.product.findMany({ where, orderBy, take: o.take, include });
  return rows.map(toCard);
}

export const getProduct = (slug: string) =>
  db.product.findUnique({ where: { slug }, include });

export const getCategories = () => db.category.findMany({ orderBy: { name: "asc" } });
