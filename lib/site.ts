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
  name: "Gary", // your first name
  photo: "", // a photo of you: put the file in the /public folder and write its name here, e.g. "/owner.jpg"
  // Your story, one paragraph per line. Why you started the business, your background, your ties to the area.
  story: [
    "I've worked in real estate and construction for over 25 years. In that time I've watched property owners get a bad deal again and again, because they have no way to know who to trust. Who has insurance? Who is licensed? Is the price fair? Will the crew even show up?",
    "That's why I built this site. I've handpicked roofing contractors I know are trustworthy and dependable, and I have them compete for your job so you get a fair price. In most cases, that's a better price than you'd get by calling them on your own.",
    "It costs you nothing. Reach out, and I'll connect you with a contractor who will give you an honest, fair quote on your roof.",
  ] as string[],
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
