# Roofing Brokerage Website

Lead-generation website for a roofing referral brokerage (Slidell, LA).
Built with Next.js + Tailwind CSS, hosted on Vercel. See `PROJECT_PLAN.md` for the full plan.

---

## Setup: GitHub → Vercel (about 15 minutes, no coding needed)

### Step 1 — Put the code on GitHub
1. Unzip `roofing-brokerage-website.zip` on your computer.
2. Go to **github.com → + (top right) → New repository**.
   - Name: `roofing-brokerage-website`
   - Private
   - **Leave "Add a README" UNCHECKED** (this project already has one)
   - Click **Create repository**.
3. On the next screen, click the link **"uploading an existing file"**.
4. Open the unzipped folder, select **everything inside it** (not the folder itself), and drag it onto the GitHub page.
   - On a Mac, press `Cmd + Shift + .` in Finder to show hidden files so `.gitignore` gets included.
5. Scroll down, click **Commit changes**.

You should now see folders `app`, `components`, `lib` and files like `package.json` at the top level of the repository.

### Step 2 — Connect Vercel
1. Go to **vercel.com → Add New… → Project**.
2. Under **Import Git Repository**, find `roofing-brokerage-website` and click **Import**.
   (If you don't see it: click "Adjust GitHub App Permissions" and give Vercel access to this repo.)
3. Vercel will detect **Next.js** automatically. Leave every setting on its default.
4. Click **Deploy**. In 1–2 minutes you'll get a live link like `roofing-brokerage-website.vercel.app`.

This is a separate project, so your existing golf cart projects are not touched.

### Step 3 — Get lead emails (optional but recommended)
Without this, form submissions only show in Vercel → Project → **Logs** (search "NEW LEAD").
1. Sign up free at **resend.com** and create an API key.
2. In Vercel: **Project → Settings → Environment Variables**, add:
   - `RESEND_API_KEY` = your key
   - `LEAD_NOTIFY_EMAIL` = the email where you want leads
   - `LEAD_FROM_EMAIL` = `onboarding@resend.dev` (until you verify your own domain in Resend)
3. Go to **Deployments → ⋯ on the latest → Redeploy**.
4. Submit a test request on your live site and check your inbox.

> Note: `onboarding@resend.dev` can only send to the email you signed up to Resend with. Verify your own domain in Resend to send from your business address.

### Step 4 — Connect Codex
1. In Codex, connect your GitHub account and select the `roofing-brokerage-website` repo.
2. Codex automatically reads `AGENTS.md`, which tells it the rules and points to `PROJECT_PLAN.md`.
3. Give it one task at a time, for example:
   - "Change the business name to ___ and phone to ___ in lib/site.ts."
   - "Add a /privacy page following the design standards in PROJECT_PLAN.md."
   - "Add sitemap.ts and robots.ts."
4. Codex opens a pull request → Vercel builds a **preview link** → check it → merge → it goes live.

---

## Changing the basics yourself
Edit **`lib/site.ts`** on GitHub (click the file → pencil icon → Commit). Business name, phone, email and service area update on every page. Vercel redeploys automatically.

## Running it locally (optional)
Needs Node.js 20+.
```bash
npm install
npm run dev
```
Open http://localhost:3000
