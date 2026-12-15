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

export const nav = [
  { href: "/residential", label: "Residential" },
  { href: "/commercial", label: "Commercial" },
  { href: "/about", label: "How It Works" },
  { href: "/faq", label: "FAQ" },
];

// Shown in the footer and on the request form. Have this reviewed
// against Louisiana rules before launch (see PROJECT_PLAN.md).
export const disclosure = `${site.name} is a referral service, not a roofing contractor. We do not perform roofing work, provide estimates, or collect payment. Contractors in our network are independent businesses that set their own prices, contracts, and warranties. We may receive compensation or discounts from contractors we refer.`;
