# Nook Partner Hub (frontend design)

Frontend-only Next.js (App Router, TypeScript) design for the Nook partner hub:
dashboard, sign-in / sign-up, and the "list your property" wizard.
There is no backend — forms keep their state in the browser only.

## Run locally

```bash
npm install
npm run dev       # Turbopack dev server + warms up all pages
npm run preview   # production build + start (real speed)
```

Open http://localhost:3000 — it opens the sign-in page. Any username/password takes you to the dashboard (UI only).

## Pages

| Route | Screen |
|---|---|
| `/` | Redirects to `/sign-in` (landing page) |
| `/dashboard` | Dashboard |
| `/sign-in`, `/sign-in/help`, `/sign-up` | Auth screens |
| `/list-property` → `/count` → `/confirm` → `/channels` → `/location` → `/channel-manager` | Wizard · Basic information |
| `/list-property/photos` | Wizard · Photos |
| `/languages` → `/rooms` → `/name` → `/amenities` → `/services` → `/rules` → `/host` | Wizard · Property setup |
| `/pricing` → `/pricing/price` → `/pricing/cancellation` → `/pricing/availability` | Wizard · Pricing and calendar |
| `/legal` → `/legal/declaration` | Wizard · Legal information |
| `/list-property/review` | Wizard · Review and complete (+ success screen) |

## Deploy to Vercel

Import this repo in Vercel — it auto-detects Next.js. No environment variables are needed.
Build command `next build`, output handled by Vercel.

## Brand

Colours live at the top of `app/globals.css` (`--green-800` `#0f4a3d`, `--amber` `#d8923a`).
The real logo is in `public/nook-logo.png` (light backgrounds) and `public/nook-logo-light.png` (green backgrounds), used via `components/Logo.tsx`; the brand name is in `lib/brand.ts`.
