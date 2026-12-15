import Link from "next/link";
import { Check, CtaBand, RooflineArt } from "@/components/Blocks";
import { areas } from "@/lib/areas";
import { site } from "@/lib/site";

const steps = [
  { n: "1", title: "Tell us about your roof", text: "Fill out a short request form, or call us. Photos help but aren't required." },
  { n: "2", title: "We talk it through", text: "We call you to understand the project, your timeline and what matters to you." },
  { n: "3", title: "Get matched with a pro", text: "We connect you with a licensed, insured local roofer who fits the job." },
];

const services = [
  { title: "Residential Roofing", text: "Leaks, storm damage, inspections and full replacements for homeowners.", href: "/residential" },
  { title: "Commercial Roofing", text: "Flat, metal and low-slope roofs for businesses and property managers.", href: "/commercial" },
  { title: "Roof Repair", text: "Missing shingles, leaks and flashing problems handled before they spread.", href: "/request?service=repair" },
  { title: "Roof Replacement", text: "Full tear-offs and new roofs from contractors with a proven track record.", href: "/request?service=replacement" },
];

// LocalBusiness structured data for search engines. All values come from lib/site.ts.
const [city, region] = site.homeBase.split(",").map((s) => s.trim());
const localBusiness = {
  "@context": "https://schema.org",
  "@type": "LocalBusiness",
  "@id": `${site.url}/#business`,
  name: site.name,
  description: `${site.tagline}. ${site.name} is a referral service that connects property owners with independent roofing contractors.`,
  url: site.url,
  telephone: site.phone,
  email: site.email,
  image: `${site.url}/opengraph-image`,
  logo: `${site.url}/icon.svg`,
  address: { "@type": "PostalAddress", addressLocality: city, addressRegion: region, addressCountry: "US" },
  areaServed: site.serviceArea.split(/,| and /).map((s) => s.trim()).filter(Boolean).map((name) => ({ "@type": "AdministrativeArea", name })),
};

export default function Home() {
  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(localBusiness).replace(/</g, "\\u003c") }}
      />
      {/* Hero */}
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-2 md:py-24">
          <div>
            <p className="inline-block rounded-full bg-brand-100 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-brand-700">
              Free roofing referrals · {site.homeBase}
            </p>
            <h1 className="mt-5 font-display text-4xl font-extrabold leading-[1.1] tracking-tight md:text-5xl">
              Your Roof. Your Property. <span className="text-brand-600">The Right Roofing Professional.</span>
            </h1>
            <p className="mt-5 max-w-xl text-lg text-slate-soft">
              We connect homeowners and businesses with qualified, licensed and insured local roofing contractors, so you don&apos;t have to guess who to call.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/request" className="btn-primary">Request Roofing Assistance</Link>
              <a href="#services" className="btn-secondary">Explore Roofing Services</a>
            </div>
            <ul className="mt-8 grid gap-2 text-sm text-slate-soft sm:grid-cols-2">
              {["Free for property owners", "Licensed & insured roofers", "Residential and commercial", `Serving ${site.serviceArea}`].map((t) => (
                <li key={t} className="flex gap-2"><Check /> {t}</li>
              ))}
            </ul>
          </div>
          <RooflineArt className="w-full drop-shadow-xl" />
        </div>
      </section>

      {/* Services */}
      <section id="services" className="mx-auto max-w-6xl scroll-mt-20 px-5 py-20">
        <div className="max-w-2xl">
          <h2 className="font-display text-3xl font-bold md:text-4xl">Roofing help for every kind of property</h2>
          <p className="mt-3 text-lg text-slate-soft">Whether it&apos;s one leak or a 50,000 sq ft warehouse, we know which roofer to call.</p>
        </div>
        <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {services.map((s) => (
            <Link key={s.title} href={s.href} className="group rounded-xl border border-charcoal/10 bg-white p-6 transition hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-md">
              <h3 className="font-display text-lg font-bold group-hover:text-brand-700">{s.title}</h3>
              <p className="mt-2 text-sm text-slate-soft">{s.text}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-brand-600">Learn more →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <h2 className="font-display text-3xl font-bold md:text-4xl">How it works</h2>
          <div className="mt-10 grid gap-8 md:grid-cols-3">
            {steps.map((s) => (
              <div key={s.n}>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-600 font-display text-lg font-bold text-white">{s.n}</span>
                <h3 className="mt-4 font-display text-xl font-bold">{s.title}</h3>
                <p className="mt-2 text-slate-soft">{s.text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-2">
        <div>
          <h2 className="font-display text-3xl font-bold md:text-4xl">Why property owners call us first</h2>
          <p className="mt-4 text-lg text-slate-soft">
            Finding a good roofer after a storm is hard. We already know the local contractors who show up, do the work right and stand behind it.
          </p>
        </div>
        <dl className="grid gap-6 sm:grid-cols-2">
          {[
            ["Vetted network", "Every contractor's license and insurance is checked before we refer."],
            ["One call", "Skip the search. Tell us once, and we find the right fit."],
            ["No cost to you", "Our referral service is free for homeowners and businesses."],
            ["Local knowledge", "We know Gulf South weather, roofs and building codes."],
          ].map(([t, d]) => (
            <div key={t} className="rounded-xl bg-brand-50 p-5">
              <dt className="font-display font-bold text-brand-900">{t}</dt>
              <dd className="mt-1 text-sm text-slate-soft">{d}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Areas we serve */}
      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-20">
          <div className="max-w-2xl">
            <h2 className="font-display text-3xl font-bold md:text-4xl">Areas we serve</h2>
            <p className="mt-3 text-lg text-slate-soft">We refer roofing contractors across {site.serviceArea}, including these communities.</p>
          </div>
          <ul className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {areas.map((a) => (
              <li key={a.slug}>
                <Link href={`/areas/${a.slug}`} className="group flex items-center justify-between rounded-xl border border-charcoal/10 bg-white px-5 py-4 transition hover:border-brand-200 hover:shadow-md">
                  <span>
                    <span className="block font-display font-bold group-hover:text-brand-700">{a.city}, {a.state}</span>
                    <span className="block text-xs text-slate-soft">{a.parish}</span>
                  </span>
                  <span className="text-brand-600" aria-hidden="true">→</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
