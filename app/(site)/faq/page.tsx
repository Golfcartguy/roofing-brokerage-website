import type { Metadata } from "next";
import Link from "next/link";
import { CtaBand } from "@/components/Blocks";
import { faqs } from "@/lib/faq";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Frequently Asked Questions",
  description: `Answers about ${site.name}: what it costs, how we choose roofing contractors, licensing and insurance, insurance claims and commercial roofs.`,
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: faqs.map((f) => ({
    "@type": "Question",
    name: f.q,
    acceptedAnswer: { "@type": "Answer", text: f.a.join(" ") },
  })),
};

export default function Faq() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema).replace(/</g, "\\u003c") }} />

      <section className="bg-sand">
        <div className="mx-auto max-w-3xl px-5 py-16 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">FAQ</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-5xl">Frequently asked questions</h1>
          <p className="mt-5 text-lg text-slate-soft">
            Straight answers about how {site.name} works. Don&apos;t see your question? Call{" "}
            <a href={`tel:${site.phone.replace(/\D/g, "")}`} className="font-semibold text-brand-600">{site.phone}</a>.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14">
        <div className="divide-y divide-charcoal/10 rounded-xl border border-charcoal/10 bg-white">
          {faqs.map((f, i) => (
            <details key={f.q} className="group px-5 sm:px-6" open={i === 0}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-5 font-display text-lg font-bold marker:hidden hover:text-brand-700 [&::-webkit-details-marker]:hidden">
                {f.q}
                <svg viewBox="0 0 20 20" className="h-5 w-5 shrink-0 fill-brand-600 transition group-open:rotate-180" aria-hidden="true">
                  <path d="M10 13.4 4.3 7.7l1.4-1.4L10 10.6l4.3-4.3 1.4 1.4z" />
                </svg>
              </summary>
              <div className="space-y-3 pb-6 leading-relaxed text-slate-soft">
                {f.a.map((p) => <p key={p}>{p}</p>)}
              </div>
            </details>
          ))}
        </div>
        <p className="mt-8 text-sm text-slate-soft">
          Want the full details? Read <Link href="/about" className="font-semibold text-brand-600">How It Works</Link> and our{" "}
          <Link href="/terms" className="font-semibold text-brand-600">Terms of Use</Link>.
        </p>
      </section>

      <CtaBand />
    </>
  );
}
