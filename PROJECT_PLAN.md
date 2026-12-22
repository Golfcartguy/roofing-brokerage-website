# Roofing Brokerage Website — Master Plan

This is the source of truth for the project. Codex reads `AGENTS.md`, which points here.

## 1. The business

- **What it is:** A roofing *referral brokerage* based in Slidell, LA. We connect residential and commercial property owners with licensed, insured local roofing contractors.
- **What it is not:** A roofing contractor. We do **not** do roofing work, give estimates, sign contracts, or collect payment from customers.
- **How we earn:** Contractors in the network give us a discount / referral compensation when we send them business.
- **Website goal:** Generate leads, build trust, collect project details, and let the owner personally call each lead before assigning a roofer.

## 2. Decisions made

| Decision | Choice |
|---|---|
| Design direction | **Option B — Residential focused**: blue, white, charcoal; clean, friendly, professional; must still work for commercial |
| Headline | "Your Roof. Your Property. The Right Roofing Professional." |
| Primary button | Request Roofing Assistance |
| Customer flow | Customer submits form → owner calls them → owner assigns a contractor |
| Tech stack | Next.js (App Router) + Tailwind CSS v4 + TypeScript, hosted on Vercel, code on GitHub |
| Lead delivery (Phase 1) | Emailed via Resend + written to Vercel logs |

## 3. Still to decide (owner)

- [x] **Business/brand name**: "Roofing Broker" (set in `lib/site.ts`)
- [x] **Phone number and email**: (504) 931-9187, Broker1024@gmail.com (set in `lib/site.ts`)
- [x] **Service area**: Louisiana and Mississippi (set in `lib/site.ts`)
- [ ] **Domain name** to buy and connect in Vercel
- [ ] **Legal review:** confirm Louisiana rules on roofing referrals, referral fees and advertising (LSLBC). Have the disclosure in `lib/site.ts` reviewed so the site never implies we are a licensed contractor.
- [ ] Real photos (roofs, local homes/businesses) for `/public`

## 4. Site map

| Page | Path | Status |
|---|---|---|
| Home | `/` | ✅ Built |
| Residential Roofing | `/residential` | ✅ Built |
| Commercial Roofing | `/commercial` | ✅ Built |
| How It Works / About | `/about` | ✅ Built |
| Request Roofing Assistance (lead form) | `/request` | ✅ Built |
| Thank-you page | `/thank-you` | ✅ Built |
| FAQ | `/faq` | ✅ Built |
| Lead API | `/api/lead` | ✅ Built (email + log) |
| Privacy Policy / Terms | `/privacy`, `/terms` | ✅ Built (draft, needs legal review) |
| Service-area pages (Slidell, Mandeville, Covington…) | `/areas/[city]` | ✅ Built (8 Louisiana cities; add more in `lib/areas.ts`) |

## 5. Lead form fields

Name*, phone*, email, preferred contact method, street address, ZIP*, residential/commercial, service needed* (repair / replacement / storm / inspection / other), roof type, approx. size, timeline, description. Hidden honeypot field for spam. (*required)

## 6. Build phases

### Phase 1 — Launch the marketing site ✅ (this starter)
Pages above, lead form, email notification, disclosure in footer and form, mobile layout.

### Phase 2 — Make it real
- Replace placeholders in `lib/site.ts`; add real photos
- Connect custom domain in Vercel
- Add Resend keys in Vercel env vars and verify a sending domain
- ✅ Add `/privacy` and `/terms` pages (drafts, need legal review)
- Add Google Analytics or Vercel Analytics
- ✅ Add `sitemap.ts` and `robots.ts` (plus social share image, favicon and LocalBusiness structured data)
- ✅ Photo upload on the lead form (Vercel Blob; see README Step 4)

### Phase 3 — Owner dashboard (private, login required) ✅ Built (set up with README Step 5)
Using **Supabase** (database + auth):
- ✅ `leads` table: every form submission, with status (new → contacted → referred → won/lost). Schema in `supabase/schema.sql`
- ✅ `contractors` table: name, company, phone, email, license #, license expiry, insurance expiry, service types, areas, notes
- ✅ Assign a lead to a contractor; track referral fee / discount earned
- ✅ Alerts when a contractor's license or insurance is about to expire (30 days)
- ✅ Simple reports: leads per month, conversion rate, earnings by contractor (`/admin/stats`)

### Phase 4 — Grow
Service-area SEO pages, reviews/testimonials (real ones only), blog with roofing tips, storm-response landing pages.

## 7. Design standards

- Colors (defined in `app/globals.css`): brand blue `#1f5fa8`, dark blue `#184c88`, navy `#0f2d52`, light blue `#eef5fc`, charcoal `#24292f`, warm sand `#f6f4ef`
- Fonts: Manrope (headings), Inter (body) — bundled via `@fontsource`
- Buttons: `.btn-primary` and `.btn-secondary` classes
- Max content width `max-w-6xl`, generous white space, rounded-xl cards, subtle borders
- Every page ends with a call to action to `/request`
- Never use wording that suggests *we* do the roofing ("our crews", "we install"). Use "contractors in our network", "the roofer you choose".
- Never invent reviews, testimonials, license numbers or statistics.
