import type { Metadata } from "next";
import { ServicePage } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Commercial Roofing Referrals",
  description: "Connect with licensed, insured commercial roofing contractors for flat, metal and low-slope roofs.",
};

export default function Commercial() {
  return (
    <ServicePage
      eyebrow="Commercial roofing"
      title="Commercial roofing contractors you can rely on"
      intro="We help business owners and property managers find qualified commercial roofers for repairs, maintenance and full replacements."
      services={[
        { name: "Flat & low-slope roofs", text: "TPO, EPDM, modified bitumen and built-up systems." },
        { name: "Metal roofing", text: "Standing seam and panel systems for warehouses and retail." },
        { name: "Roof coatings", text: "Extend roof life and reduce cooling costs." },
        { name: "Maintenance programs", text: "Scheduled inspections that catch problems early." },
        { name: "Storm damage", text: "Rapid response and documentation for insurance." },
        { name: "Full replacement", text: "Planned re-roofs with minimal disruption to tenants." },
      ]}
      whoFor={[
        "Business and building owners",
        "Property and facility managers",
        "Churches, schools and nonprofits",
        "Multi-family and HOA communities",
      ]}
    />
  );
}
