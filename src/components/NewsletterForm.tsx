"use client";
import { useActionState, useEffect } from "react";
import { subscribe, type NewsletterState } from "@/app/actions";
import { useStore } from "./store";

export default function NewsletterForm() {
  const [state, action, pending] = useActionState<NewsletterState, FormData>(subscribe, {});
  const { toast } = useStore();
  useEffect(() => { if (state.ok) toast("You're on the list"); }, [state, toast]);

  return (
    <form action={action} className="mx-auto mt-10 max-w-md">
      <div className="flex border-b border-ink">
        <input name="email" type="email" required placeholder="Your email address" className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-muted" />
        <button disabled={pending} className="shrink-0 text-[11px] uppercase tracking-[0.2em] transition-opacity hover:opacity-50 disabled:opacity-30">
          {pending ? "Joining…" : "Subscribe"}
        </button>
      </div>
      {state.error && <p className="err text-left">{state.error}</p>}
      {state.ok && <p className="mt-3 text-left text-xs text-muted">{state.message}</p>}
    </form>
  );
}
