import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, CtaBand } from "@/components/Blocks";
import { areas, getArea } from "@/lib/areas";
import { site } from "@/lib/site";

export const dynamicParams = false;

export function generateStaticParams() {
  return areas.map((a) => ({ city: a.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ city: string }> }): Promise<Metadata> {
  const area = getArea((await params).city);
  if (!area) return {};
  return {
    title: `Roofing Referrals in ${area.city}, ${area.state}`,
    description: `Free referrals to licensed, insured roofing contractors in ${area.city}, ${area.state} for homes and businesses: repairs, storm damage, inspections and replacements.`,
    alternates: { canonical: `/areas/${area.slug}` },
  };
}

export default async function AreaPage({ params }: { params: Promise<{ city: string }> }) {
  const area = getArea((await params).city);
  if (!area) notFound();
  const others = areas.filter((a) => a.slug !== area.slug);

  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto max-w-3xl px-5 py-16 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Service area · {area.parish}</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-5xl">Roofing referrals in {area.city}, {area.state}</h1>
          <p className="mt-5 text-lg leading-relaxed text-slate-soft">{area.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/request" className="btn-primary">Request Roofing Assistance</Link>
            <a href={`tel:${site.phone.replace(/\D/g, "")}`} className="btn-secondary">Call {site.phone}</a>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-2xl font-bold md:text-3xl">Common roofing needs in {area.city}</h2>
        <div className="mt-8 grid gap-5 md:grid-cols-3">
          {area.concerns.map((c) => (
            <div key={c.title} className="rounded-xl border border-charcoal/10 bg-white p-6">
              <h3 className="flex gap-2 font-display text-lg font-bold"><Check /> {c.title}</h3>
              <p className="mt-2 text-sm text-slate-soft">{c.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-16">
          <h2 className="font-display text-2xl font-bold md:text-3xl">What kind of property is it?</h2>
          <div className="mt-8 grid gap-5 sm:grid-cols-2">
            <Link href="/residential" className="group rounded-xl border border-charcoal/10 bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md">
              <h3 className="font-display text-lg font-bold group-hover:text-brand-700">Residential roofing in {area.city}</h3>
              <p className="mt-2 text-sm text-slate-soft">Leaks, storm damage, inspections and replacements for homeowners.</p>
              <span className="mt-4 inline-block text-sm font-semibold text-brand-600">Residential roofing →</span>
            </Link>
            <Link href="/commercial" className="group rounded-xl border border-charcoal/10 bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md">
              <h3 className="font-display text-lg font-bold group-hover:text-brand-700">Commercial roofing in {area.city}</h3>
              <p className="mt-2 text-sm text-slate-soft">Flat, metal and low-slope roofs for businesses and property managers.</p>
              <span className="mt-4 inline-block text-sm font-semibold text-brand-600">Commercial roofing →</span>
            </Link>
          </div>
          <p className="mt-8 text-sm text-slate-soft">
            {site.name} is a referral service, not a roofing contractor. The contractor you choose inspects the roof, gives the estimate and does the work.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-12">
        <h2 className="font-display text-lg font-bold">Other areas we serve</h2>
        <ul className="mt-3 flex flex-wrap gap-2">
          {others.map((a) => (
            <li key={a.slug}>
              <Link href={`/areas/${a.slug}`} className="inline-block rounded-full border border-charcoal/15 px-3 py-1 text-sm text-slate-soft hover:border-brand-500 hover:text-brand-700">{a.city}</Link>
            </li>
          ))}
        </ul>
      </section>

      <CtaBand />
    </>
  );
}
