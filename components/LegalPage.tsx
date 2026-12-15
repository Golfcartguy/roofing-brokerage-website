import type { ReactNode } from "react";

/** Shared layout for the Privacy Policy and Terms of Use pages. */
export default function LegalPage({ title, updated, intro, children }: { title: string; updated: string; intro: ReactNode; children: ReactNode }) {
  return (
    <>
      <section className="bg-sand">
        <div className="mx-auto max-w-3xl px-5 py-14 md:py-16">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Legal</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-5xl">{title}</h1>
          <p className="mt-3 text-sm text-slate-soft">Last updated: {updated}</p>
          <p className="mt-5 text-lg text-slate-soft">{intro}</p>
        </div>
      </section>
      <article className="mx-auto max-w-3xl space-y-10 px-5 py-14 leading-relaxed text-slate-soft [&_h2]:font-display [&_h2]:text-2xl [&_h2]:font-bold [&_h2]:text-charcoal [&_h2]:mb-3 [&_li]:ml-5 [&_li]:list-disc [&_p+p]:mt-3 [&_ul]:mt-3 [&_ul]:space-y-2">
        {children}
      </article>
    </>
  );
}
