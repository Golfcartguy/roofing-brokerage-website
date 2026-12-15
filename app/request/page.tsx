import type { Metadata } from "next";
import LeadForm from "@/components/LeadForm";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Request Roofing Assistance",
  description: "Tell us about your roof and we'll match you with a licensed, insured local roofing contractor. Free.",
};

export default async function RequestPage({ searchParams }: { searchParams: Promise<{ service?: string }> }) {
  const { service = "" } = await searchParams;
  return (
    <section className="bg-sand">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 lg:grid-cols-[1fr_2fr]">
        <div>
          <h1 className="font-display text-3xl font-extrabold tracking-tight md:text-4xl">Request roofing assistance</h1>
          <p className="mt-4 text-slate-soft">Takes about two minutes. We&apos;ll call you to talk about your project, then connect you with the right roofer.</p>
          <div className="mt-8 rounded-xl bg-white p-5 shadow-sm">
            <p className="text-sm font-semibold">Rather talk now?</p>
            <a href={`tel:${site.phone.replace(/\D/g, "")}`} className="mt-1 block font-display text-2xl font-bold text-brand-600">{site.phone}</a>
          </div>
        </div>
        <div className="rounded-2xl bg-white p-6 shadow-sm md:p-10">
          <LeadForm defaultService={service} />
        </div>
      </div>
    </section>
  );
}
