import Link from "next/link";
import { requireAdmin } from "@/lib/auth";
import { logout } from "../actions";

export const dynamic = "force-dynamic";

const NAV = [
  ["Overview", "/admin"],
  ["Products", "/admin/products"],
  ["Categories", "/admin/categories"],
  ["Orders", "/admin/orders"],
];

export default async function PanelLayout({ children }: { children: React.ReactNode }) {
  const admin = await requireAdmin();
  return (
    <div className="min-h-screen md:grid md:grid-cols-[230px_1fr]">
      <aside className="border-b border-line md:border-b-0 md:border-r">
        <div className="flex flex-col gap-6 px-5 py-5 md:sticky md:top-0 md:h-screen md:px-8 md:py-10">
          <Link href="/admin" className="font-serif text-2xl font-light tracking-[0.35em]">NOVA</Link>
          <nav className="-mx-1 flex gap-5 overflow-x-auto md:mx-0 md:flex-col md:gap-4">
            {NAV.map(([l, h]) => (
              <Link key={h} href={h} className="whitespace-nowrap text-[11px] uppercase tracking-[0.2em] transition-opacity hover:opacity-50">{l}</Link>
            ))}
          </nav>
          <div className="mt-auto hidden space-y-3 text-xs text-muted md:block">
            <Link href="/" target="_blank" className="block hover:text-ink">View storefront ↗</Link>
            <p className="truncate">{admin.email}</p>
            <form action={logout}><button className="underline underline-offset-4 hover:text-ink">Sign out</button></form>
          </div>
          <form action={logout} className="md:hidden"><button className="text-xs underline underline-offset-4">Sign out</button></form>
        </div>
      </aside>
      <main className="min-w-0 px-5 py-10 md:px-12 md:py-14">{children}</main>
    </div>
  );
}
