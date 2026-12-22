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

### Step 4 — Turn on photo uploads (optional)
Customers can attach up to 5 photos (10 MB each) to their request. The photos are stored in **Vercel Blob**, and the links are included in the lead email. Until you do this step, the form still works, but anyone who adds photos sees a message asking them to remove them or call you.
1. In Vercel, open your project and click the **Storage** tab.
2. Click **Create Database** (or **Connect Database**), choose **Blob**, and click **Continue**.
3. Name it `lead-photos`, choose **Public** access, and click **Create**.
   - Public means anyone who has a photo's link can view it. Each link includes a long random code, so it can't be guessed.
4. When asked which environments to connect, keep **Production**, **Preview** and **Development** checked, then click **Connect**.
5. Go to **Settings → Environment Variables** and check that `BLOB_READ_WRITE_TOKEN` is listed.
   - If you only see `BLOB_STORE_ID`, open the Blob store, go to its **Settings** (or **Tokens**), create a read-write token, and add it yourself as `BLOB_READ_WRITE_TOKEN`.
6. Go to **Deployments → ⋯ on the latest → Redeploy**.
7. Submit a test request with a photo. The lead email should list a link for each photo, and the photo should show in the Blob store's **Browser** tab.

To delete photos later (for example, after a job is done), open the Blob store's **Browser** tab, select the files and delete them.

### Step 5 — Set up the owner dashboard (Supabase)
The private dashboard at `/admin` keeps every lead, your contractors and your referral earnings in a free **Supabase** database. Lead emails keep working either way.

**A. Create the database**
1. Sign up at **supabase.com** and click **New project**. Pick a name (e.g. `roofing-broker`), set a database password (save it somewhere safe), choose the **East US** region, and click **Create new project**. Wait a minute or two.
2. In the left menu, open **SQL Editor → New query**.
3. On GitHub, open `supabase/schema.sql` in this repository, copy everything, paste it into the editor and click **Run**. You should see "Success. No rows returned."

**B. Create your login (only you)**
1. Open **Authentication → Sign In / Providers**. Under **Email**, make sure email sign-in is on, then turn **off** "Allow new users to sign up" and click **Save**. This stops strangers from creating accounts.
2. Open **Authentication → Users → Add user → Create new user**. Enter your email and a strong password, check **Auto Confirm User**, and click **Create user**.
3. Go back to **SQL Editor → New query**, paste this with your email, and click **Run**:
   ```sql
   insert into admins (email) values ('you@example.com');
   ```
   Only emails in the `admins` table can see or change dashboard data, even if someone else gets a login.

**C. Connect it to the website**
1. In Supabase, open **Project Settings → API Keys** (and **Data API** for the URL). Copy:
   - the **Project URL**
   - the **Publishable** key (older projects call it **anon**)
   - the **Secret** key (older projects call it **service_role**). Keep this one private.
2. In Vercel: **Project → Settings → Environment Variables**, add:
   - `NEXT_PUBLIC_SUPABASE_URL` = the Project URL
   - `NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY` = the Publishable key (or name it `NEXT_PUBLIC_SUPABASE_ANON_KEY` if it's the anon key)
   - `SUPABASE_SECRET_KEY` = the Secret key (or name it `SUPABASE_SERVICE_ROLE_KEY` if it's the service_role key)
3. Go to **Deployments → ⋯ on the latest → Redeploy**.
4. Submit a test request on the website. In Supabase, open **Table Editor → leads**: your test should be there.

**D. Use the dashboard**
Go to `your-site/admin` (for example `roofing-brokerage-website.vercel.app/admin`) and sign in with the email and password from part B. Search engines are told not to list these pages.
- **Leads:** every request, newest first. Filter by status, change a lead's status from the list, and open a lead to see all its details, photos and your private notes.
- **Contractors:** add the roofers in your network with their license number, license and insurance expiry dates, services, areas and notes. Anyone whose license or insurance has expired or expires within 30 days is highlighted in yellow here and flagged at the top of the Leads page. Uncheck "Active" to stop assigning someone new work without losing their history.
- **Referrals:** on a lead's page, choose the contractor you referred it to and record what you earned (a referral fee or a discount) and the amount. Choosing a contractor moves a New or Contacted lead to Referred; set it to Won or Lost when you hear back.
- **Stats:** leads this month, conversion rate (Won ÷ all leads), total earned, earnings by contractor, and the last 6 months.

### Step 6 — Connect Codex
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

**About Me page:** in the same file, fill in `owner`: your first name, your story (one paragraph per line in quotes) and, optionally, a photo. For the photo, upload it to a `public` folder in the repository (e.g. `public/owner.jpg`) and set `photo: "/owner.jpg"`. Until you add a photo, the page shows your first initial in a blue circle.

## Running it locally (optional)
Needs Node.js 20+.
```bash
npm install
npm run dev
```
Open http://localhost:3000
