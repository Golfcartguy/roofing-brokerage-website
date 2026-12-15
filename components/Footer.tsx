import Link from "next/link";
import { areas } from "@/lib/areas";
import { disclosure, nav, site } from "@/lib/site";

export default function Footer() {
  return (
    <footer className="bg-charcoal text-white/80">
      <div className="mx-auto grid max-w-6xl gap-10 px-5 py-14 md:grid-cols-4">
        <div>
          <p className="font-display text-lg font-bold text-white">{site.name}</p>
          <p className="mt-2 text-sm">{site.tagline}</p>
          <p className="mt-1 text-sm">Serving {site.serviceArea}</p>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white">Explore</p>
          <ul className="mt-3 space-y-2 text-sm">
            {nav.map((n) => (
              <li key={n.href}>
                <Link href={n.href} className="hover:text-white">{n.label}</Link>
              </li>
            ))}
            <li><Link href="/request" className="hover:text-white">Request Roofing Assistance</Link></li>
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white">Areas We Serve</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-4 gap-y-2 text-sm md:grid-cols-1">
            {areas.map((a) => (
              <li key={a.slug}><Link href={`/areas/${a.slug}`} className="hover:text-white">{a.city}</Link></li>
            ))}
          </ul>
        </div>
        <div>
          <p className="text-sm font-semibold uppercase tracking-wider text-white">Contact</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a href={`tel:${site.phone.replace(/\D/g, "")}`} className="hover:text-white">{site.phone}</a></li>
            <li><a href={`mailto:${site.email}`} className="hover:text-white">{site.email}</a></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-white/10">
        <p className="mx-auto max-w-6xl px-5 pt-6 pb-3 text-xs leading-relaxed text-white/60">
          {disclosure} © {new Date().getFullYear()} {site.name}.
        </p>
        <p className="mx-auto flex max-w-6xl gap-5 px-5 pb-6 text-xs text-white/60">
          <Link href="/privacy" className="hover:text-white">Privacy Policy</Link>
          <Link href="/terms" className="hover:text-white">Terms of Use</Link>
        </p>
      </div>
    </footer>
  );
}
