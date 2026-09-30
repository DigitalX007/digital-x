# Digital X — Project Guide

Premium agency website for **Digital X**, a digital technology and growth agency with two service lines: **Marketing & Growth** and **Technology & Development**.

## Stack

- **Astro** (static-first) + **TypeScript** (strict)
- **Tailwind CSS** for all styling
- **React islands** only for interactive parts (theme toggle, mobile nav, contact form, filters). Everything else is plain `.astro`.
- **Cloudflare Pages** (free tier) for hosting
- **Contact form backend:** Cloudflare Pages Function → validate → verify **Turnstile** → store in **D1** → send email via **Resend**

## Project structure

```
/
├── logo.png                 # source logo (copy optimized versions into src/assets or public)
├── public/                  # favicons, robots.txt, static files
├── functions/
│   └── api/contact.ts       # Cloudflare Pages Function for the lead form
├── migrations/              # D1 SQL migrations
├── src/
│   ├── assets/              # images processed by astro:assets
│   ├── components/
│   │   ├── ui/              # buttons, cards, badges, section headings
│   │   ├── layout/          # Header, Footer, WhatsAppButton, SocialLinks
│   │   ├── sections/        # Hero, ServicesGrid, Methodology, CTA, etc.
│   │   └── islands/         # React components (*.tsx) — interactive only
│   ├── data/                # ALL site content lives here
│   ├── layouts/             # BaseLayout (SEO head, theme script), PageLayout
│   ├── lib/                 # small helpers (seo, validation, formatting)
│   ├── pages/               # routes
│   └── styles/global.css    # Tailwind layers + CSS variables for theme
├── wrangler.toml            # Cloudflare config (D1 binding, no secrets)
└── .env.example             # names of required env vars, no values
```

## Pages

`/` Home · `/about` · `/services` (+ `/services/[slug]`) · `/portfolio` · `/case-studies` (+ `/case-studies/[slug]`) · `/testimonials` · `/blog` (+ `/blog/[slug]`) · `/contact` · `404`

## Content rules

- **All site content lives in `src/data/`** — copy, services, projects, testimonials, team, nav, socials, contact details. Components receive data; they never hardcode content.
- Use typed TS files (e.g. `services.ts`, `site.ts`, `navigation.ts`, `testimonials.ts`, `portfolio.ts`, `caseStudies.ts`) with exported types. Blog posts may use an Astro content collection.
- `src/data/site.ts` holds global info: name, tagline, email, phone, WhatsApp number, social URLs, default SEO.

### Services

**Marketing & Growth**
- Performance Marketing
- SEO
- Social Media Management
- Content & Creative
- PR & Brand Visibility

**Technology & Development**
- Web Development
- App Development
- SaaS & Dashboards
- Software Development

### Methodology

Research → Strategy → Launch → Optimize → Scale

## Brand & design

- Colors: electric cyan/blue, deep blue, purple/violet, smooth blue→purple gradients.
- Define colors as CSS variables in `global.css` and map them in `tailwind.config` (e.g. `primary`, `secondary`, `accent`, `bg`, `surface`, `text`). Don't scatter raw hex values in components.
- **Dark mode is the default**; light mode via toggle. Use Tailwind `darkMode: 'class'`, persist choice in `localStorage`, and set the class with an inline script in `<head>` to avoid a flash.
- Look: modern, premium, interactive — glassy surfaces, gradient accents, generous spacing.
- Animations: subtle (fade/slide on scroll, hover lifts). Prefer CSS; always respect `prefers-reduced-motion`.
- Logo: `logo.png` in the project root. Serve an optimized version (WebP/SVG if available), never the raw 1.2 MB file.

## Features checklist

- Dark/light mode · fully responsive (mobile-first)
- Floating WhatsApp button · social links in footer
- Lead form with client + server validation, Turnstile, success/error states
- SEO: unique title/description per page, canonical, Open Graph/Twitter tags, JSON-LD (Organization, Service, Article), `sitemap.xml` (@astrojs/sitemap), `robots.txt`
- Accessibility: semantic HTML, one `h1` per page, alt text, visible focus states, keyboard-navigable menus, WCAG AA contrast in both themes, skip link
- Performance: Lighthouse 90+ in all categories. Minimal JS, `astro:assets` for images, lazy-load below the fold, self-host or preload fonts.
- Error handling: custom 404, graceful form failures, API returns clear JSON errors and never leaks internals.

## Contact form backend

`functions/api/contact.ts`:
1. Accept `POST` JSON only; reject others.
2. Validate and sanitize fields (name, email, phone optional, service, message; length limits).
3. Verify Turnstile token server-side.
4. Insert into D1 (`leads` table, see `migrations/`).
5. Send notification email via Resend.
6. Return `{ ok: true }` or `{ ok: false, error }` with proper status codes. If email fails after the DB insert, still return success and log the error.

## Secrets & security

- Secrets (`RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`, etc.) live **only** in `.dev.vars` / `.env` locally and in Cloudflare secrets (`wrangler secret put`) in production.
- **Never** put secrets in frontend code, `src/data`, `wrangler.toml`, or Git. Only public values (e.g. Turnstile site key) may use `PUBLIC_` env vars.
- `.gitignore` must include `.env`, `.env.*` (except `.env.example`), `.dev.vars`, `.wrangler/`, `node_modules/`, `dist/`.

## Commands

```bash
npm run dev        # Astro dev server
npm run build      # production build
npm run preview    # preview build
npx wrangler pages dev dist   # run with Pages Functions + D1 locally
npx wrangler d1 migrations apply <db-name> --local   # apply migrations locally
```

## Phase 2 — AI features (later)

AI features are kept **fully separate** from the core site (separate folder/worker, separate routes and secrets). The core site must build, deploy, and work without them. Don't add AI code during Phase 1.

## Working rules

- Keep code simple and well organized; small focused components; no unnecessary dependencies.
- Work in **small, commit-friendly steps** — one logical change at a time.
- After each task, **briefly explain what you did** (files touched, what changed, anything to do next).
- Match existing conventions before adding new patterns.
