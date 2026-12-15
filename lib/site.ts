// ─────────────────────────────────────────────────────────────
// EDIT THIS FILE to change the business name, phone, area, etc.
// Every page reads from here, so you only change it once.
// ─────────────────────────────────────────────────────────────

export const site = {
  name: "Northshore Roof Connect", // placeholder — replace with your brand name
  tagline: "Roofing referrals for homes and businesses",
  phone: "(985) 555-0123", // placeholder
  email: "hello@example.com", // placeholder
  homeBase: "Slidell, LA",
  serviceArea: "Slidell, the Northshore and Greater New Orleans",
  url: "https://roofing-brokerage-website.vercel.app",
};

export const nav = [
  { href: "/residential", label: "Residential" },
  { href: "/commercial", label: "Commercial" },
  { href: "/about", label: "How It Works" },
];

// Shown in the footer and on the request form. Have this reviewed
// against Louisiana rules before launch (see PROJECT_PLAN.md).
export const disclosure = `${site.name} is a referral service, not a roofing contractor. We do not perform roofing work, provide estimates, or collect payment. Contractors in our network are independent businesses that set their own prices, contracts, and warranties. We may receive compensation or discounts from contractors we refer.`;
