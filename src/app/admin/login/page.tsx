import { redirect } from "next/navigation";
import { getAdmin } from "@/lib/auth";
import LoginForm from "./LoginForm";

export const dynamic = "force-dynamic";
export const metadata = { title: "Admin sign in" };

export default async function LoginPage() {
  if (await getAdmin()) redirect("/admin");
  return (
    <div className="flex min-h-screen items-center justify-center px-5">
      <div className="w-full max-w-sm">
        <p className="text-center font-serif text-3xl font-light tracking-[0.38em] pl-[0.38em]">NOVA</p>
        <p className="eyebrow mt-3 text-center">Admin</p>
        <LoginForm />
        <p className="mt-10 border-t border-line pt-6 text-center text-xs text-muted">
          Demo account<br />admin@atelier.demo · atelier2026
        </p>
      </div>
    </div>
  );
}
