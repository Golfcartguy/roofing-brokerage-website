import type { Metadata } from "next";
import Link from "next/link";
import LoginForm from "./LoginForm";
import { signOut } from "@/app/admin/actions";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { site } from "@/lib/site";

export const metadata: Metadata = { title: "Sign in" };

export default async function LoginPage({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  const { error } = await searchParams;
  return (
    <main className="flex flex-1 items-center justify-center px-5 py-16">
      <div className="w-full max-w-sm rounded-xl border border-charcoal/10 bg-white p-6 shadow-sm sm:p-8">
        <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">{site.name}</p>
        <h1 className="mt-2 font-display text-2xl font-extrabold">Owner dashboard</h1>

        {!isSupabaseConfigured ? (
          <p className="mt-4 rounded-md bg-amber-50 p-3 text-sm text-amber-900">
            The dashboard isn&apos;t connected to Supabase yet. Follow <strong>Step 5</strong> in the README, then redeploy.
          </p>
        ) : (
          <>
            {error === "not-admin" && (
              <div className="mt-4 rounded-md bg-red-50 p-3 text-sm text-red-700">
                This login doesn&apos;t have access to the dashboard.
                <form action={signOut} className="mt-2">
                  <button className="font-semibold underline">Sign out</button>
                </form>
              </div>
            )}
            <div className="mt-6"><LoginForm /></div>
          </>
        )}

        <Link href="/" className="mt-6 block text-center text-sm text-slate-soft hover:text-brand-700">← Back to the website</Link>
      </div>
    </main>
  );
}
