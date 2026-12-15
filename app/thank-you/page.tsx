import Link from "next/link";
import { site } from "@/lib/site";

export const metadata = { title: "Request Received", robots: { index: false } };

export default function ThankYou() {
  return (
    <section className="mx-auto max-w-2xl px-5 py-24 text-center">
      <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-100">
        <svg viewBox="0 0 24 24" className="h-8 w-8 stroke-brand-600" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"><path d="m5 12 5 5L20 7" /></svg>
      </div>
      <h1 className="mt-6 font-display text-3xl font-extrabold md:text-4xl">Thanks, we got your request</h1>
      <p className="mt-4 text-lg text-slate-soft">
        We&apos;ll reach out shortly to talk about your roof. If it&apos;s an emergency, call us at{" "}
        <a href={`tel:${site.phone.replace(/\D/g, "")}`} className="font-semibold text-brand-600">{site.phone}</a>.
      </p>
      <Link href="/" className="btn-secondary mt-8">Back to home</Link>
    </section>
  );
}
