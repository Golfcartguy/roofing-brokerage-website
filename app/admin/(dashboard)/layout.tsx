import Link from "next/link";
import { signOut } from "@/app/admin/actions";
import { requireAdmin } from "@/lib/admin/auth";
import { isSupabaseConfigured } from "@/lib/supabase/env";
import { site } from "@/lib/site";

// Every page in this folder requires an admin login.
export const dynamic = "force-dynamic";

const links = [
  { href: "/admin", label: "Leads" },
  { href: "/admin/contractors", label: "Contractors" },
  { href: "/admin/stats", label: "Stats" },
];

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  if (!isSupabaseConfigured) {
    return (
      <main className="mx-auto max-w-xl px-5 py-20">
        <h1 className="font-display text-2xl font-extrabold">Owner dashboard</h1>
        <p className="mt-3 text-slate-soft">The dashboard isn&apos;t connected to Supabase yet. Follow Step 5 in the README, then redeploy.</p>
      </main>
    );
  }
  const { user } = await requireAdmin();

  return (
    <>
      <header className="border-b border-charcoal/10 bg-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-6 gap-y-2 px-5 py-3">
          <Link href="/admin" className="font-display font-extrabold text-charcoal">{site.name} <span className="font-semibold text-slate-soft">· Owner</span></Link>
          <nav className="flex items-center gap-5 text-sm font-medium">
            {links.map((l) => (
              <Link key={l.href} href={l.href} className="text-slate-soft hover:text-brand-700">{l.label}</Link>
            ))}
          </nav>
          <form action={signOut} className="flex items-center gap-3 text-sm">
            <span className="hidden text-slate-soft sm:inline">{user.email}</span>
            <button className="font-semibold text-brand-600 hover:text-brand-700">Sign out</button>
          </form>
        </div>
      </header>
      <main className="mx-auto w-full max-w-6xl flex-1 px-5 py-8">{children}</main>
    </>
  );
}
