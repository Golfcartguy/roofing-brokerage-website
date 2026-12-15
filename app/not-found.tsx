import Link from "next/link";
import Header from "@/components/Header";
import Footer from "@/components/Footer";

export default function NotFound() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <div className="mx-auto max-w-3xl px-5 py-24 text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-brand-600">Page not found</p>
          <h1 className="mt-3 font-display text-4xl font-extrabold tracking-tight">We couldn&apos;t find that page</h1>
          <p className="mt-4 text-lg text-slate-soft">It may have moved. Try the home page, or tell us about your roof.</p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn-secondary">Home</Link>
            <Link href="/request" className="btn-primary">Request Roofing Assistance</Link>
          </div>
        </div>
      </main>
      <Footer />
    </>
  );
}
