import { PrismaClient } from "@prisma/client";
import { hashPassword } from "../src/lib/password";

const db = new PrismaClient();
const img = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=80`;

const categories = ["T-shirts", "Shirts", "Trousers", "Jackets", "Dresses", "Knitwear", "Accessories"];
const slug = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");

const LETTERS = ["XS", "S", "M", "L", "XL"];
const WAIST = ["30", "32", "34", "36"];
const ONE = ["One Size"];

type P = {
  name: string; cat: string; gender: "men" | "women" | "unisex"; price: number;
  desc: string; imgs: [string, string]; colors: string[]; sizes: string[];
  isNew?: boolean; best?: boolean; featured?: boolean;
};

const products: P[] = [
  { name: "Boxy Cotton Tee", cat: "T-shirts", gender: "unisex", price: 68, isNew: true, best: true,
    desc: "A heavyweight jersey tee cut square through the shoulder with a slightly cropped body. Garment washed for a soft, lived-in hand.",
    imgs: [img("1521572163474-6864f9cf17ab"), img("1576566588028-4147f3842f27")], colors: ["Ecru", "Black"], sizes: LETTERS },
  { name: "Pocket Tee", cat: "T-shirts", gender: "men", price: 72, best: true,
    desc: "Dense 240gsm organic cotton with a single chest pocket and a ribbed collar that holds its shape wash after wash.",
    imgs: [img("1576566588028-4147f3842f27"), img("1521572163474-6864f9cf17ab")], colors: ["White", "Charcoal"], sizes: LETTERS },
  { name: "Relaxed Poplin Shirt", cat: "Shirts", gender: "men", price: 135, isNew: true,
    desc: "Crisp cotton poplin in a relaxed, easy fit. Mother-of-pearl buttons and a softly rolled collar.",
    imgs: [img("1594938298603-c8148c4dae35"), img("1617137968427-85924c800a22")], colors: ["White", "Sage"], sizes: LETTERS },
  { name: "Oxford Camp Shirt", cat: "Shirts", gender: "men", price: 128,
    desc: "A short-sleeve camp collar shirt in washed oxford cotton. Made for warm evenings and open collars.",
    imgs: [img("1617137968427-85924c800a22"), img("1594938298603-c8148c4dae35")], colors: ["Navy", "Ecru"], sizes: LETTERS },
  { name: "Silk Blend Blouse", cat: "Shirts", gender: "women", price: 190, isNew: true, featured: true,
    desc: "Fluid silk-blend crepe with a concealed placket and a gently dropped shoulder. Dresses up or down with equal ease.",
    imgs: [img("1445205170230-053b83016050"), img("1469334031218-e382a71b716b")], colors: ["Ecru", "Black"], sizes: LETTERS },
  { name: "Pleated Wool Trouser", cat: "Trousers", gender: "men", price: 220, best: true,
    desc: "Double-pleated trousers in a Italian wool blend with a high rise, tapered leg and side adjusters.",
    imgs: [img("1507679799987-c73779587ccf"), img("1542272604-787c3835535d")], colors: ["Charcoal", "Stone"], sizes: WAIST },
  { name: "Wide Leg Linen Trouser", cat: "Trousers", gender: "women", price: 185, isNew: true,
    desc: "Relaxed wide-leg trousers in washed European linen. High waisted with deep pleats and a clean, fluid drape.",
    imgs: [img("1539109136881-3be0616acf4b"), img("1483985988355-763728e1935b")], colors: ["Oat", "Black"], sizes: LETTERS },
  { name: "Straight Denim", cat: "Trousers", gender: "unisex", price: 165,
    desc: "Rigid Japanese selvedge denim in a straight, mid-rise cut. It will soften and fade into your own.",
    imgs: [img("1542272604-787c3835535d"), img("1507679799987-c73779587ccf")], colors: ["Indigo"], sizes: WAIST },
  { name: "Wool Overcoat", cat: "Jackets", gender: "men", price: 520, best: true, featured: true,
    desc: "A single-breasted overcoat in double-faced wool. Clean lines, a notched lapel and a half-canvas construction.",
    imgs: [img("1591047139829-d91aecb6caea"), img("1551028719-00167b16eac5")], colors: ["Camel", "Charcoal"], sizes: LETTERS },
  { name: "Quilted Field Jacket", cat: "Jackets", gender: "men", price: 310,
    desc: "A lightweight quilted jacket with a stand collar, snap closures and four generous pockets.",
    imgs: [img("1551028719-00167b16eac5"), img("1591047139829-d91aecb6caea")], colors: ["Olive", "Black"], sizes: LETTERS },
  { name: "Cropped Trench", cat: "Jackets", gender: "women", price: 395, isNew: true, featured: true,
    desc: "A modern trench cut shorter, in water-resistant cotton gabardine. Storm flap, belted waist and horn buttons.",
    imgs: [img("1515886657613-9f3515b0c78f"), img("1469334031218-e382a71b716b")], colors: ["Stone", "Black"], sizes: LETTERS },
  { name: "Tailored Blazer", cat: "Jackets", gender: "women", price: 340, best: true,
    desc: "A softly structured single-breasted blazer in crease-resistant wool crepe, fully lined in cupro.",
    imgs: [img("1483985988355-763728e1935b"), img("1539109136881-3be0616acf4b")], colors: ["Black", "Oat"], sizes: LETTERS },
  { name: "Column Midi Dress", cat: "Dresses", gender: "women", price: 275, isNew: true, best: true,
    desc: "A long, clean silhouette in a heavy matte crepe. Bateau neckline, hidden back zip and a mid-calf hem.",
    imgs: [img("1572804013309-59a88b7e92f1"), img("1595777457583-95e059d581b8")], colors: ["Black", "Burgundy"], sizes: LETTERS },
  { name: "Satin Slip Dress", cat: "Dresses", gender: "women", price: 210,
    desc: "Bias-cut satin that skims rather than clings. Adjustable straps and a quietly lustrous finish.",
    imgs: [img("1595777457583-95e059d581b8"), img("1496747611176-843222e1e57c")], colors: ["Sand", "Black"], sizes: LETTERS },
  { name: "Linen Wrap Dress", cat: "Dresses", gender: "women", price: 245, isNew: true,
    desc: "A wrap dress in heavyweight Belgian linen, finished with a self-tie waist and a flowing, swinging hem.",
    imgs: [img("1496747611176-843222e1e57c"), img("1572804013309-59a88b7e92f1")], colors: ["Rust", "Ecru"], sizes: LETTERS },
  { name: "Merino Crew Knit", cat: "Knitwear", gender: "unisex", price: 195, best: true,
    desc: "Fine-gauge extra-fine merino in a classic crew. Light enough to layer, warm enough to live in.",
    imgs: [img("1520903920243-00d872a2d1c9"), img("1434389677669-e08b4cac3105")], colors: ["Oat", "Charcoal"], sizes: LETTERS },
  { name: "Cashmere Scarf", cat: "Accessories", gender: "unisex", price: 140,
    desc: "Generously sized and woven from Mongolian cashmere. Hand-finished with a fringed edge.",
    imgs: [img("1523381210434-271e8be1f52b"), img("1558769132-cb1aea458c5e")], colors: ["Camel", "Grey"], sizes: ONE },
  { name: "Leather Tote", cat: "Accessories", gender: "women", price: 360, best: true, featured: true,
    desc: "A structured everyday tote in vegetable-tanned Italian leather with an unlined interior and a single flat strap.",
    imgs: [img("1548036328-c9fa89d128fa"), img("1553062407-98eeb64c6a62")], colors: ["Black", "Tan"], sizes: ONE },
  { name: "Canvas Weekender", cat: "Accessories", gender: "unisex", price: 290,
    desc: "Waxed canvas with leather trims. Roomy enough for a long weekend, handsome enough to keep for years.",
    imgs: [img("1553062407-98eeb64c6a62"), img("1548036328-c9fa89d128fa")], colors: ["Olive", "Tan"], sizes: ONE },
];

async function main() {
  await db.orderItem.deleteMany();
  await db.order.deleteMany();
  await db.variant.deleteMany();
  await db.product.deleteMany();
  await db.category.deleteMany();
  await db.admin.deleteMany();

  await db.admin.create({
    data: { email: "admin@atelier.demo", passwordHash: hashPassword("atelier2026") },
  });

  const cats: Record<string, string> = {};
  for (const name of categories) {
    cats[name] = (await db.category.create({ data: { name, slug: slug(name) } })).id;
  }

  let i = 0;
  for (const p of products) {
    const variants = p.colors.flatMap((color, ci) =>
      p.sizes.map((size, si) => ({ size, color, stock: (i * 3 + ci * 5 + si * 2) % 11 === 0 ? 0 : 3 + ((i + si + ci) % 9) }))
    );
    await db.product.create({
      data: {
        name: p.name, slug: slug(p.name), description: p.desc, price: p.price,
        images: JSON.stringify(p.imgs), gender: p.gender,
        isNew: !!p.isNew, isBestSeller: !!p.best, isFeatured: !!p.featured,
        categoryId: cats[p.cat],
        createdAt: new Date(Date.now() - (products.length - i) * 86_400_000),
        variants: { create: variants },
      },
    });
    i++;
  }

  // A few sample orders so the admin dashboard has something to show
  const demo = [
    { number: "AT-100201", name: "Amelie Laurent", status: "DELIVERED", pick: [0, 4] },
    { number: "AT-100202", name: "Daniel Okafor", status: "SHIPPED", pick: [8] },
    { number: "AT-100203", name: "Mira Tanaka", status: "PENDING", pick: [12, 17] },
  ];
  const all = await db.product.findMany({ orderBy: { createdAt: "asc" }, include: { variants: true } });
  for (const o of demo) {
    const lines = o.pick.map((idx) => {
      const p = all[idx];
      const v = p.variants[0];
      return { productId: p.id, name: p.name, size: v.size, color: v.color, price: p.price, qty: 1 };
    });
    const subtotal = lines.reduce((s, l) => s + l.price * l.qty, 0);
    const shipping = subtotal >= 150 ? 0 : 12;
    await db.order.create({
      data: {
        number: o.number, name: o.name, email: `${o.name.split(" ")[0].toLowerCase()}@example.com`,
        phone: "+65 8123 4567", address: "12 Orchard Road, #08-01", city: "Singapore",
        subtotal, shipping, total: subtotal + shipping, status: o.status,
        items: { create: lines },
      },
    });
  }
  console.log(`Seeded ${products.length} products and ${demo.length} orders.`);
}

main().finally(() => db.$disconnect());
