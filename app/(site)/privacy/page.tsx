// DRAFT: NEEDS LEGAL REVIEW. Have a Louisiana attorney review this privacy policy
// (including Mississippi, since we serve both states) before relying on it.

import type { Metadata } from "next";
import Link from "next/link";
import LegalPage from "@/components/LegalPage";
import { site } from "@/lib/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${site.name} collects, uses and shares the information you give us.`,
};

const tel = `tel:${site.phone.replace(/\D/g, "")}`;

export default function Privacy() {
  return (
    <LegalPage
      title="Privacy Policy"
      updated="December 15, 2026"
      intro={<>{site.name} is a roofing referral service. This page explains what information we collect when you ask for roofing help, why we collect it, and who we share it with.</>}
    >
      <section>
        <h2>What we collect</h2>
        <p>When you fill out our request form or contact us, we collect:</p>
        <ul>
          <li>Your name</li>
          <li>Your phone number</li>
          <li>Your email address</li>
          <li>The property address and ZIP code</li>
          <li>Project details, such as the type of property, the service you need, roof type and size, your timeline, and your description of the problem</li>
          <li>Photos of the roof or property, if you choose to upload them</li>
        </ul>
        <p>Like most websites, our hosting provider may also record basic technical information, such as your IP address and browser type, to keep the site running and secure.</p>
      </section>

      <section>
        <h2>Why we collect it</h2>
        <p>We use your information only to refer you to a roofing contractor. That means reviewing your request, contacting you about it, matching you with a contractor in our network and following up to make sure you were helped.</p>
      </section>

      <section>
        <h2>Who we share it with</h2>
        <p>We share your information with the roofing contractor we refer you to, so they can contact you, inspect the roof and give you an estimate. That contractor is an independent business. Once they have your information, their own privacy practices apply.</p>
        <p>We also use service providers that handle information for us, such as website hosting and email delivery. They may use it only to provide those services to us.</p>
        <p>We do not sell your information. We may disclose it if the law requires us to.</p>
      </section>

      <section>
        <h2>How long we keep it</h2>
        <p>Photos you upload are stored with our file storage provider at a private, hard-to-guess web link. Anyone who has the link can view the photo, so we share these links only with the contractor we refer you to.</p>
        <p>We keep your request for as long as we need it to handle your referral and keep our business records. You can ask us to delete it at any time.</p>
      </section>

      <section>
        <h2>Your choices</h2>
        <p>To see, correct or delete the information we have about you, or to ask us to stop contacting you, call <a href={tel} className="font-semibold text-brand-600">{site.phone}</a> or email <a href={`mailto:${site.email}`} className="font-semibold text-brand-600">{site.email}</a>.</p>
      </section>

      <section>
        <h2>Changes to this policy</h2>
        <p>If we change this policy, we will post the new version on this page and update the date at the top. See also our <Link href="/terms" className="font-semibold text-brand-600">Terms of Use</Link>.</p>
      </section>
    </LegalPage>
  );
}
