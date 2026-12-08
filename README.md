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

Open http://localhost:3000.

## Pages

| Route | Screen |
|---|---|
| `/` | Dashboard |
| `/sign-in`, `/sign-in/help`, `/sign-up` | Auth screens |
| `/list-property` → `/count` → `/confirm` → `/channels` → `/location` → `/channel-manager` → `/photos` → `/languages` → `/review` | Listing wizard |

## Deploy to Vercel

Import this repo in Vercel — it auto-detects Next.js. No environment variables are needed.
Build command `next build`, output handled by Vercel.

## Brand

Colours live at the top of `app/globals.css` (`--green-800` `#0f4a3d`, `--amber` `#d8923a`).
The logo is an SVG in `components/Logo.tsx`; the brand name is in `lib/brand.ts`.
