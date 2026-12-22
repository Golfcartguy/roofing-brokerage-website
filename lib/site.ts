// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to change the business name, phone, area, etc.
// Every page reads from here, so you only change it once.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Roofing Broker",
  tagline: "Roofing referrals for homes and businesses",
  phone: "(504) 931-9187",
  email: "Broker1024@gmail.com",
  homeBase: "Slidell, LA",
  serviceArea: "Louisiana and Mississippi",
  url: "https://roofing-brokerage-website.vercel.app",
  // How soon we aim to call back after a request (shown on the FAQ page). Change it to match what you can promise.
  responseTime: "within one business day",
};

// ABOUT ME page (/about-me). Fill these in with your own details.
// Leave a field empty ("") and the page simply leaves that part out.
export const owner = {
  name: "", // your first name, e.g. "Alex"
  photo: "", // a photo of you: put the file in the /public folder and write its name here, e.g. "/owner.jpg"
  // Your story, one paragraph per line. Why you started the business, your background, your ties to the area.
  story: [] as string[],
};

export const nav = [
  { href: "/residential", label: "Residential" },
  { href: "/commercial", label: "Commercial" },
  { href: "/about", label: "How It Works" },
  { href: "/faq", label: "FAQ" },
  { href: "/about-me", label: "About Me" },
];

// Shown in the footer and on the request form. Have this reviewed
// against Louisiana rules before launch (see PROJECT_PLAN.md).
export const disclosure = `${site.name} is a referral service, not a roofing contractor. We do not perform roofing work, provide estimates, or collect payment. Contractors in our network are independent businesses that set their own prices, contracts, and warranties. We may receive compensation or discounts from contractors we refer.`;
