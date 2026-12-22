import Link from "next/link";
import { nav, site } from "@/lib/site";

function Logo() {
  return (
    <svg viewBox="0 0 32 32" className="h-8 w-8" aria-hidden="true">
      <rect width="32" height="32" rx="7" className="fill-brand-600" />
      <path d="M6 17 16 8l10 9" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M10 15.5V24h12v-8.5" fill="none" stroke="#fff" strokeWidth="2.6" strokeLinejoin="round" />
    </svg>
  );
}

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-charcoal/10 bg-white/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
        <Link href="/" className="flex items-center gap-2.5">
          <Logo />
          <span className="font-display text-base font-extrabold leading-tight tracking-tight text-charcoal sm:text-lg">{site.name}</span>
        </Link>

        <nav className="hidden items-center gap-7 md:flex">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-sm font-medium text-slate-soft hover:text-brand-700">
              {item.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <a href={`tel:${site.phone.replace(/\D/g, "")}`} className="hidden text-sm font-semibold text-charcoal lg:block">
            {site.phone}
          </a>
          <Link href="/request" className="btn-primary whitespace-nowrap px-4 py-2 text-sm">
            Get Matched
          </Link>
        </div>
      </div>

      {/* Mobile nav */}
      <nav className="overflow-x-auto border-t border-charcoal/5 md:hidden">
        <div className="mx-auto flex w-max gap-3 whitespace-nowrap px-3 py-2">
          {nav.map((item) => (
            <Link key={item.href} href={item.href} className="text-[13px] font-medium text-slate-soft">
              {item.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
