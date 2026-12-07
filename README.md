# PARAKH PLAZA — Bilingual Showroom Catalogue & Enquiry Platform

Production-ready bilingual (English & Marathi) electronics, home appliances, and furniture showroom website for **PARAKH PLAZA** (Opposite Bus Stand, Malkapur, Maharashtra 443101 — Established 1992), with a secure owner-managed Admin Dashboard backed by Supabase.

## Tech Stack

- **Frontend:** React 19 + TypeScript + Vite
- **Styling:** Tailwind CSS v4 + `Plus Jakarta Sans` & `Noto Sans Devanagari`
- **Routing:** React Router v7
- **Backend & Auth:** Supabase PostgreSQL, Supabase Auth, Supabase Storage, Row Level Security (RLS)
- **Deployment:** Vercel

## Key Features

- **Bilingual (English / मराठी):** Full UI and database-backed product/category names and descriptions in English and Marathi Unicode script, persisted across navigation.
- **Public Showroom Catalogue:** Category filtering, bilingual search, product detail pages, optional pricing (shows "Enquire for Price" when price is `null`), showroom gallery with lightbox, About & Contact pages with Google Maps.
- **WhatsApp Enquiry:** Direct `https://wa.me/919422324126?text=...` links with pre-filled messages in the currently selected language.
- **Secure Admin Dashboard (`/admin`):**
  - Protected routes using Supabase Auth + `profiles.role = 'admin'`
  - Overview metrics (Total, Published, Unpublished products, Categories)
  - Full Product CRUD (English & Marathi fields, optional price, publish/unpublish toggle, featured flag, image upload to Supabase Storage with live preview, delete confirmation)
  - Category CRUD

## Local Setup

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and fill in your Supabase project URL and anon key:
   ```bash
   cp .env.example .env
   ```
   > **Security:** Never place your Supabase `service_role` key in `.env` or any frontend code.

3. **Set up Supabase Database, RLS & Storage**
   - Open your Supabase Dashboard → **SQL Editor**.
   - Run [supabase/migrations/001_initial_schema.sql](supabase/migrations/001_initial_schema.sql) to create `categories`, `products`, `profiles`, `is_admin()`, RLS policies, and the `product-images` storage bucket + policies.
   - Run [supabase/seed.sql](supabase/seed.sql) to populate the 4 initial categories and 15 verified showroom entries from `https://fabvisitingcard.in/parakh-plaza`.

4. **Provision the First Admin Account Safely**
   Public sign-up is intentionally disabled. To create an owner admin account:
   1. In Supabase Dashboard → **Authentication → Users**, click **Add user → Create new user** and enter the owner's email and password.
   2. Copy the new user's UUID.
   3. In **SQL Editor**, insert their admin profile:
      ```sql
      insert into public.profiles (id, full_name, role)
      values ('<USER_UUID>', 'Mr. Manish Parakh', 'admin')
      on conflict (id) do update set role = 'admin';
      ```
   4. (Recommended) In **Authentication → Providers → Email**, disable public sign-ups if you want strictly invite/admin-only user creation.

5. **Run Development Server**
   ```bash
   npm run dev
   ```

6. **Build for Production**
   ```bash
   npm run build
   ```

## Cloudflare Deployment (Recommended)

This project is pre-configured for **Cloudflare Workers (Static Assets)** via [wrangler.jsonc](wrangler.jsonc) with `"not_found_handling": "single-page-application"` so all client-side routes (`/products/:slug`, `/categories/:slug`, `/admin/*`) work on reload.

### Option A: Deploy from Git via Cloudflare Dashboard

1. Push this repository to GitHub or GitLab.
2. In **Cloudflare Dashboard → Workers & Pages → Create → Import a repository**, select your repo.
3. Configure the build:
   - **Build command:** `npm run build`
   - **Deploy command:** `npx wrangler deploy`
4. Under **Settings → Build → Variables and secrets**, add:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
5. Click **Save and Deploy**.

### Option B: Deploy from Local CLI

1. Ensure `.env` has your `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`.
2. Build and deploy with Wrangler:
   ```bash
   npm run build
   npx wrangler login
   npx wrangler deploy
   ```

*(If deploying to classic **Cloudflare Pages** instead of Workers Static Assets, use build command `npm run build`, build output directory `dist`, remove `wrangler.jsonc`, and add the same `VITE_*` environment variables.)*

## Vercel Deployment (Alternative)

1. Push this repository to GitHub/GitLab/Bitbucket.
2. Import the project in **Vercel** (Framework Preset: **Vite**).
3. Add the environment variables in Vercel Project Settings:
   - `VITE_SUPABASE_URL`
   - `VITE_SUPABASE_ANON_KEY`
4. Deploy. `vercel.json` already configures SPA fallback rewrites so direct visits to `/products/:slug` and `/admin/*` resolve cleanly.

## Testing Checklist

- [ ] Public routes (`/`, `/products`, `/products/:slug`, `/categories/:slug`, `/about`, `/gallery`, `/contact`) load without errors on desktop and mobile.
- [ ] `EN | मराठी` toggle updates all navigation, headings, labels, product names, and WhatsApp pre-filled messages, and persists across page reloads.
- [ ] Products with `price = null` display "Enquire for Price" / "किंमतीसाठी चौकशी करा"; products with a price display `₹...`.
- [ ] WhatsApp links open `https://wa.me/919422324126` with URL-encoded product name in the active language.
- [ ] Unauthenticated users visiting `/admin` are redirected to `/admin/login`.
- [ ] Non-admin users cannot log in to `/admin` or insert/update/delete rows in Supabase (enforced by RLS).
- [ ] Admin can create, edit, publish/unpublish, upload images to `product-images` Storage, and delete products and categories.
- [ ] No horizontal overflow on mobile (`390px` width).

## Pending Owner Confirmations

- Confirm permission to reuse or replace the reference CloudFront product and gallery images (`https://fabvisitingcard.in/parakh-plaza`).
- Confirm opening hours, additional About-section product range items, and any product prices to display publicly.
- Confirm both phone numbers (`+91 9422324126` primary WhatsApp & call; `+91 9422180889` call).
