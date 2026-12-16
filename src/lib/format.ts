export const money = (n: number) => `$${n.toLocaleString("en-US")}`;
export const FREE_SHIPPING_AT = 150;
export const SHIPPING_FLAT = 12;
export const shippingFor = (subtotal: number) =>
  subtotal === 0 || subtotal >= FREE_SHIPPING_AT ? 0 : SHIPPING_FLAT;

const SIZE_ORDER = ["XXS", "XS", "S", "M", "L", "XL", "XXL"];
export function sortSizes(sizes: string[]) {
  const rank = (s: string) => {
    const i = SIZE_ORDER.indexOf(s.toUpperCase());
    if (i >= 0) return i;
    const n = parseInt(s, 10);
    return Number.isNaN(n) ? 99 : 100 + n;
  };
  return [...sizes].sort((a, b) => rank(a) - rank(b));
}

export const slugify = (s: string) =>
  s.toLowerCase().trim().replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "");

export const ORDER_STATUSES = ["PENDING", "CONFIRMED", "SHIPPED", "DELIVERED", "CANCELLED"] as const;
