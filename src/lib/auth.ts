import { createHmac, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { db } from "./db";

const COOKIE = "atelier_admin";
const MAX_AGE = 60 * 60 * 8; // 8 hours
const secret = () => process.env.AUTH_SECRET ?? "dev-only-secret";
const sign = (v: string) => createHmac("sha256", secret()).update(v).digest("hex");

export async function createSession(adminId: string) {
  const exp = Math.floor(Date.now() / 1000) + MAX_AGE;
  const payload = `${adminId}.${exp}`;
  (await cookies()).set(COOKIE, `${payload}.${sign(payload)}`, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: MAX_AGE,
  });
}

export async function destroySession() {
  (await cookies()).delete(COOKIE);
}

export async function getAdmin() {
  const token = (await cookies()).get(COOKIE)?.value;
  if (!token) return null;
  const [id, exp, sig] = token.split(".");
  if (!id || !exp || !sig) return null;
  const expected = sign(`${id}.${exp}`);
  const ok =
    sig.length === expected.length &&
    timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  if (!ok || Number(exp) < Date.now() / 1000) return null;
  return db.admin.findUnique({ where: { id } });
}

export async function requireAdmin() {
  const admin = await getAdmin();
  if (!admin) redirect("/admin/login");
  return admin;
}
