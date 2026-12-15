import type { Metadata } from "next";
import { ServicePage } from "@/components/Blocks";

export const metadata: Metadata = {
  title: "Residential Roofing Referrals",
  description: "Get matched with a licensed, insured local roofer for repairs, storm damage and roof replacement on your home.",
};

export default function Residential() {
  return (
    <ServicePage
      eyebrow="Residential roofing"
      title="The right roofer for your home, without the guesswork"
      intro="From a small leak to a full replacement after a storm, we connect homeowners with trusted local roofing contractors."
      services={[
        { name: "Leak repair", text: "Stop water damage early with a fast, professional repair." },
        { name: "Storm & hurricane damage", text: "Contractors experienced with wind and hail damage and insurance claims." },
        { name: "Roof replacement", text: "Shingle, metal and tile roofs installed by established crews." },
        { name: "Roof inspections", text: "Buying, selling or just checking after a storm." },
        { name: "Gutters & flashing", text: "The details that keep water out of your attic." },
        { name: "Metal roofing", text: "Long-lasting, energy-efficient options for coastal homes." },
      ]}
      whoFor={[
        "Homeowners with a leak or visible damage",
        "Families planning a roof replacement",
        "Home buyers and sellers who need an inspection",
        "Landlords with single-family rentals",
      ]}
    />
  );
}
