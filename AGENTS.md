# Instructions for Codex (and any AI coding agent)

Read `PROJECT_PLAN.md` before making changes. It describes the business, decisions, and build phases.

## Project
Roofing **referral brokerage** lead-generation site. Next.js (App Router) + TypeScript + Tailwind CSS v4. Deployed on Vercel from the `main` branch on GitHub.

## Commands
- `npm install` — install
- `npm run dev` — local dev at http://localhost:3000
- `npm run build` — must pass before any commit

## Structure
- `lib/site.ts` — business name, phone, service area, disclosure text. Use these values; never hard-code the business name or phone elsewhere.
- `app/(site)/` — public website pages (one folder per route). `app/api/lead/route.ts` handles the form.
- `app/admin/` — private owner dashboard (Supabase login). `proxy.ts` guards it; `lib/admin/auth.ts` `requireAdmin()` must be called by every admin page and server action. Database schema: `supabase/schema.sql`.
- `components/` — shared UI (`Header`, `Footer`, `Blocks`, `LeadForm`)
- `app/globals.css` — design tokens (colors, fonts) and button/field classes

## Rules
1. **Legal wording:** The business is NOT a roofing contractor. Never write copy saying we perform roofing work, give estimates, offer warranties, or collect payment. Keep the disclosure visible in the footer and on the lead form.
2. **No fake content:** Do not invent testimonials, reviews, ratings, license numbers, statistics, or contractor names.
3. **Design:** Use the existing color tokens (`brand-*`, `charcoal`, `slate-soft`, `sand`) and `.btn-primary` / `.btn-secondary`. Don't add new UI libraries without a reason.
4. **Mobile first:** Every page must look right at 390px wide.
5. **Secrets:** API keys go in environment variables (see `.env.example`), never in code.
6. Keep changes small and focused; one feature per pull request. Run `npm run build` before finishing.
