// DRAFT: NEEDS LEGAL REVIEW. Have a Louisiana attorney review these terms, including the
// referral disclosure and Louisiana (LSLBC) and Mississippi rules, before relying on them.

import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { disclosure, site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Terms of Use",
  description: `The terms for using ${site.name}, a roofing referral service.`,
};

export default function Terms() {
  return (
    <LegalPage
      title="Terms of Use"
      updated="December 15, 2026"
      intro={<>By using this website or asking us for a referral, you agree to these terms. Please read them carefully.</>}
    >
      <section>
        <h2>We are a referral service, not a roofing contractor</h2>
        <p>{site.name} connects property owners with independent roofing contractors. We do not perform roofing work, inspect roofs, provide estimates, offer warranties or collect payment for roofing work. We are not a licensed roofing contractor.</p>
      </section>

      <section>
        <h2>Your agreement is with the contractor</h2>
        <p>Any estimate, contract, price, schedule, warranty or payment is between you and the contractor you choose. The contractor is responsible for their work. You are free to decline any contractor we refer and to get other estimates.</p>
        <p>We check that contractors in our network have a license and insurance on file, but we do not guarantee their work, their prices or the results of any project. Before you sign, we encourage you to confirm the contractor&apos;s license and insurance yourself and read the contract carefully.</p>
      </section>

      <section>
        <h2>How we are paid</h2>
        <p>Our service is free for property owners. We may receive a referral fee or discount from contractors we refer.</p>
      </section>

      <section>
        <h2>Contacting you</h2>
        <p>When you submit a request, you agree that we and the contractor we refer may contact you by phone, text or email about your request. Your information is handled as described in our <Link href="/privacy" className="font-semibold text-brand-600">Privacy Policy</Link>.</p>
      </section>

      <section>
        <h2>Website information</h2>
        <p>The information on this website is general and is not professional roofing, insurance or legal advice. We try to keep it accurate, but we provide the website &ldquo;as is&rdquo; without warranties of any kind.</p>
      </section>

      <section>
        <h2>Limitation of liability</h2>
        <p>To the extent the law allows, {site.name} is not liable for any loss or damage arising from work performed by a contractor, from your dealings with a contractor, or from your use of this website.</p>
      </section>

      <section>
        <h2>Changes and contact</h2>
        <p>We may update these terms by posting a new version on this page. Questions? Email <a href={`mailto:${site.email}`} className="font-semibold text-brand-600">{site.email}</a>.</p>
      </section>

      <section>
        <div className="rounded-xl border border-brand-200 bg-brand-50 p-6">
          <h2 className="!text-lg !text-brand-900">Referral disclosure</h2>
          <p className="mt-2 text-sm">{disclosure}</p>
        </div>
      </section>
    </LegalPage>
  );
}
