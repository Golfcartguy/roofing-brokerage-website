import { site } from "@/lib/site";

// Questions and answers for /faq. Plain text only, because the same text is used
// in the FAQPage structured data for search engines.
export const faqs: { q: string; a: string[] }[] = [
  {
    q: "Is this service free?",
    a: [
      `Yes. ${site.name} is free for homeowners and businesses. You never pay us anything.`,
      "We may receive a referral fee or discount from the contractor we refer. That never changes the price the contractor quotes you, and you are always free to get other estimates.",
    ],
  },
  {
    q: "Are you a roofing company?",
    a: [
      `No. ${site.name} is a referral service, not a roofing contractor. We do not inspect roofs, give estimates, do roofing work, offer warranties or collect payment.`,
      "We connect you with an independent roofing contractor. The contractor inspects your roof, gives you the estimate, signs the contract with you, does the work and bills you directly.",
    ],
  },
  {
    q: "How do you choose contractors?",
    a: [
      "We work with a network of local roofing contractors. Before we refer a contractor, we check that they have a license and insurance on file.",
      "When you contact us, we talk through your property, the kind of work you need, your location and your timeline. Then we recommend a contractor in our network who handles that type of job in your area.",
    ],
  },
  {
    q: "Are contractors licensed and insured?",
    a: [
      "We check that every contractor in our network has a license and insurance on file before we refer them, and we track when those expire.",
      "We still encourage you to confirm a contractor's license and insurance yourself before you sign. In Louisiana you can look up a contractor with the Louisiana State Licensing Board for Contractors, and in Mississippi with the Mississippi State Board of Contractors. You can also ask the contractor for a current certificate of insurance.",
    ],
  },
  {
    q: "Do you help with insurance claims?",
    a: [
      "We don't handle or negotiate insurance claims, and we can't give insurance advice. Your claim is between you and your insurance company.",
      "If your roof was damaged in a storm, we can connect you with a contractor who has experience with storm damage. They can inspect the roof and document what they find, which you can share with your insurer.",
    ],
  },
  {
    q: "How fast will someone contact me?",
    a: [
      `We aim to call you ${site.responseTime} after you submit a request. After a big storm, when many people need help at once, it may take longer.`,
      `If your roof is actively leaking or you need help sooner, call us at ${site.phone}.`,
    ],
  },
  {
    q: "Do you do commercial roofs?",
    a: [
      "Yes. We refer contractors for commercial properties too, including flat, low-slope and metal roofs on offices, shops, warehouses, churches and apartment buildings.",
      "Tell us about the building when you submit your request, and we'll match you with a contractor who handles commercial work.",
    ],
  },
];
