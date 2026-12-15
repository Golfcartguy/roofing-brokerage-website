import type { Metadata } from "next";
import { Check, CtaBand } from "@/components/Blocks";
import { disclosure, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "How It Works",
  description: `How ${site.name} connects property owners with independent, licensed roofing contractors.`,
};

export default function About() {
  return (
    <>
      <section className="bg-sand">
        <div className="mx-auto max-w-3xl px-5 py-16 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">About us</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-5xl">We&apos;re the connection, not the contractor</h1>
          <p className="mt-5 text-lg text-slate-soft">
            {site.name} is a local roofing referral service based in {site.homeBase}. We built a network of roofing contractors we trust, and we match property owners with the one that fits their project.
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-16 md:grid-cols-2">
        <div>
          <h2 className="font-display text-2xl font-bold">What we do</h2>
          <ul className="mt-5 space-y-3">
            {[
              "Listen to what your roof needs",
              "Recommend a qualified contractor from our network",
              "Verify contractor license and insurance on file",
              "Follow up to make sure you were taken care of",
            ].map((t) => (<li key={t} className="flex gap-3"><Check /> {t}</li>))}
          </ul>
        </div>
        <div>
          <h2 className="font-display text-2xl font-bold">What the contractor does</h2>
          <ul className="mt-5 space-y-3">
            {[
              "Inspects your roof and provides the estimate",
              "Signs the contract directly with you",
              "Performs the roofing work and provides any warranty",
              "Bills you and collects payment directly",
            ].map((t) => (<li key={t} className="flex gap-3"><Check /> {t}</li>))}
          </ul>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 pb-16">
        <div className="rounded-xl border border-brand-200 bg-brand-50 p-6">
          <h2 className="font-display text-lg font-bold text-brand-900">Our referral relationship</h2>
          <p className="mt-2 text-sm leading-relaxed text-slate-soft">{disclosure}</p>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
