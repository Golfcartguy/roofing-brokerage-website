import Link from "next/link";

/** Simple roofline illustration used until real photos are added to /public. */
export function RooflineArt({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 520 360" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#d6e7f7" />
          <stop offset="1" stopColor="#eef5fc" />
        </linearGradient>
      </defs>
      <rect width="520" height="360" rx="20" fill="url(#sky)" />
      <circle cx="420" cy="78" r="34" fill="#fff" opacity=".9" />
      {/* commercial building */}
      <rect x="300" y="150" width="180" height="170" fill="#aecfee" />
      <rect x="292" y="140" width="196" height="14" fill="#184c88" />
      {[0, 1, 2].map((r) =>
        [0, 1, 2, 3].map((c) => (
          <rect key={`${r}-${c}`} x={316 + c * 40} y={172 + r * 44} width="26" height="28" rx="2" fill="#eef5fc" />
        ))
      )}
      {/* house */}
      <path d="M40 210 170 110l130 100" fill="#1f5fa8" />
      <path d="M40 210 170 110l130 100" fill="none" stroke="#0f2d52" strokeWidth="6" strokeLinejoin="round" />
      {[0, 1, 2, 3].map((i) => {
        const y = 186 - i * 20;
        const inset = (210 - y) * 1.3 + 10; // keep stripes inside the roof slope
        return <path key={i} d={`M${40 + inset} ${y} L${300 - inset} ${y}`} stroke="#2f74c0" strokeWidth="3" />;
      })}
      <rect x="66" y="208" width="208" height="112" fill="#fff" />
      <rect x="150" y="248" width="40" height="72" rx="3" fill="#24292f" />
      <rect x="92" y="236" width="38" height="34" rx="3" fill="#d6e7f7" />
      <rect x="210" y="236" width="38" height="34" rx="3" fill="#d6e7f7" />
      <rect x="0" y="318" width="520" height="42" rx="0" fill="#24292f" opacity=".08" />
    </svg>
  );
}

export function CtaBand() {
  return (
    <section className="bg-brand-700">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-5 py-14 md:flex-row md:items-center">
        <div>
          <h2 className="font-display text-2xl font-bold text-white md:text-3xl">Have a roof that needs attention?</h2>
          <p className="mt-2 text-brand-100">Tell us about it in two minutes. We&apos;ll call you and match you with the right local roofer, free.</p>
        </div>
        <Link href="/request" className="inline-flex shrink-0 items-center rounded-md bg-white px-6 py-3 font-semibold text-brand-700 hover:bg-brand-50">
          Request Roofing Assistance
        </Link>
      </div>
    </section>
  );
}

export function Check() {
  return (
    <svg viewBox="0 0 20 20" className="mt-0.5 h-5 w-5 shrink-0 fill-brand-600" aria-hidden="true">
      <path d="M10 1.5a8.5 8.5 0 1 0 0 17 8.5 8.5 0 0 0 0-17Zm-1.2 12.1L5 9.8l1.3-1.3 2.5 2.5 4.9-4.9L15 7.4l-6.2 6.2Z" />
    </svg>
  );
}

/** Shared layout for Residential and Commercial pages. */
export function ServicePage(props: {
  eyebrow: string;
  title: string;
  intro: string;
  services: { name: string; text: string }[];
  whoFor: string[];
}) {
  return (
    <>
      <section className="bg-sand">
        <div className="mx-auto max-w-6xl px-5 py-16 md:py-20">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">{props.eyebrow}</p>
          <h1 className="mt-3 max-w-3xl font-display text-4xl font-extrabold tracking-tight md:text-5xl">{props.title}</h1>
          <p className="mt-5 max-w-2xl text-lg text-slate-soft">{props.intro}</p>
          <div className="mt-8 flex flex-wrap gap-3">
            <Link href="/request" className="btn-primary">Request Roofing Assistance</Link>
            <Link href="/about" className="btn-secondary">How It Works</Link>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-5 py-16">
        <h2 className="font-display text-2xl font-bold md:text-3xl">Projects we can help with</h2>
        <div className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {props.services.map((s) => (
            <div key={s.name} className="rounded-xl border border-charcoal/10 p-6 transition hover:border-brand-200 hover:shadow-sm">
              <h3 className="font-display text-lg font-bold">{s.name}</h3>
              <p className="mt-2 text-slate-soft">{s.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-t border-charcoal/10">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 py-16 md:grid-cols-2">
          <div>
            <h2 className="font-display text-2xl font-bold md:text-3xl">Who we work with</h2>
            <p className="mt-3 text-slate-soft">Our service is free to you. The roofer you choose provides the estimate, signs the contract and does the work.</p>
          </div>
          <ul className="space-y-3">
            {props.whoFor.map((w) => (
              <li key={w} className="flex gap-3"><Check /> <span>{w}</span></li>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
