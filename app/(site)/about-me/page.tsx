import type { Metadata } from "next";
import Link from "next/link";
import { Check, CtaBand } from "@/components/Blocks";
import { owner, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "About Me",
  description: `Meet the person behind ${site.name}, a roofing referral service based in ${site.homeBase}.`,
};

const tel = `tel:${site.phone.replace(/\D/g, "")}`;

// The personal details come from `owner` in lib/site.ts. Everything else on this page is
// drawn from how the business works, so nothing here is made up.
const promises = [
  "The referral is free for you. You never pay me anything.",
  "I listen first, so I understand your roof, your timeline and your budget.",
  "I only refer contractors whose license and insurance I have on file.",
  "I follow up to make sure you were taken care of.",
];

export default function AboutMe() {
  const initial = (owner.name || site.name).trim().charAt(0).toUpperCase();
  return (
    <>
      <section className="bg-gradient-to-b from-brand-50 to-white">
        <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 py-16 md:grid-cols-[auto_1fr] md:py-20">
          {owner.photo ? (
            // eslint-disable-next-line @next/next/no-img-element -- owner's own photo from /public
            <img src={owner.photo} alt={owner.name ? `Photo of ${owner.name}` : `Photo of the owner of ${site.name}`} className="h-40 w-40 rounded-full object-cover shadow-lg ring-4 ring-white md:h-56 md:w-56" />
          ) : (
            <div aria-hidden="true" className="flex h-40 w-40 items-center justify-center rounded-full bg-brand-600 font-display text-6xl font-extrabold text-white shadow-lg ring-4 ring-white md:h-56 md:w-56">
              {initial}
            </div>
          )}
          <div>
            <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">About me</p>
            <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight md:text-5xl">
              {owner.name ? `Hi, I'm ${owner.name}.` : "Hi, I'm the person behind " + site.name + "."}
            </h1>
            <p className="mt-5 text-lg text-slate-soft">
              I&apos;m based in {site.homeBase}, and I help homeowners and businesses across {site.serviceArea} find the right roofing contractor for the job. When you call, you talk to me.
            </p>
          </div>
        </div>
      </section>

      {owner.story.length > 0 && (
        <section className="mx-auto max-w-3xl px-5 py-14">
          <h2 className="font-display text-2xl font-bold md:text-3xl">My story</h2>
          <div className="mt-5 space-y-4 text-lg leading-relaxed text-slate-soft">
            {owner.story.map((p) => <p key={p}>{p}</p>)}
          </div>
        </section>
      )}

      <section className={owner.story.length > 0 ? "bg-sand" : ""}>
        <div className="mx-auto grid max-w-5xl gap-10 px-5 py-14 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold md:text-3xl">What you can count on</h2>
            <ul className="mt-5 space-y-3">
              {promises.map((t) => <li key={t} className="flex gap-3"><Check /> {t}</li>)}
            </ul>
          </div>
          <div className="rounded-xl border border-brand-200 bg-brand-50 p-6">
            <h2 className="font-display text-lg font-bold text-brand-900">To be clear</h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-soft">
              I&apos;m not a roofing contractor. I don&apos;t inspect roofs, give estimates or do roofing work. The contractor you choose does that, and you deal with them directly. I may receive a referral fee or discount from the contractor.{" "}
              <Link href="/about" className="font-semibold text-brand-600">How it works →</Link>
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-3xl px-5 py-14 text-center">
        <h2 className="font-display text-2xl font-bold md:text-3xl">Talk to me directly</h2>
        <p className="mt-3 text-lg text-slate-soft">Questions about your roof, or about how this works? Call or email me.</p>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <a href={tel} className="btn-primary">Call {site.phone}</a>
          <a href={`mailto:${site.email}`} className="btn-secondary">Email me</a>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
