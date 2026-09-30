# Digital X — Project Guide

Premium agency website for **Digital X**, a digital technology and growth agency with two service lines: **Marketing & Growth** and **Technology & Development**.

## Stack

- **Astro** (static-first) + **TypeScript** (strict)
- **Tailwind CSS v4** for all styling (via `@tailwindcss/vite`; config lives in `src/styles/global.css`, there is no `tailwind.config`)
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

## Layouts & SEO

- Pages use `PageLayout` (Header, `<main id="main">`, Footer, floating WhatsApp button), which wraps `BaseLayout` (html shell, theme script, `SEO`).
- Pass SEO via layout props: `title`, `description`, `image`, `type`, `noindex`, `jsonLd`. `SEO.astro` builds canonical + OG/Twitter URLs from `site` in `astro.config.mjs`.
- Page titles, descriptions and header copy live in `src/data/pages.ts`. Home section copy lives in `src/data/home.ts`. Nav links and CTA live in `src/data/navigation.ts`. Contact, WhatsApp and socials live in `src/data/site.ts`.
- Desktop nav shows at `xl` (1280px+). Below that, the `MobileMenu` island is used (portaled to `<body>`, focus-trapped, Esc closes).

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
- Tokens live in `src/styles/global.css`:
  - Brand (fixed): `cyan-brand` #00E5FF, `blue-brand` #0A6CFF, `blue-deep` #0433D6, `violet-brand` #7B2CF5, `magenta-brand` #D14BF7, `navy` #060B24.
  - Semantic (swap per theme): `bg`, `surface`, `surface-2`, `border`, `fg`, `muted`, `primary`, `primary-fg`, `accent`, `ring` → use as `bg-surface`, `text-muted`, etc.
  - Utilities: `bg-brand-gradient` (decorative only), `bg-action-gradient` (use when white text sits on a gradient, since it keeps AA contrast), `text-gradient`, `shadow-glow`.
  - Components use semantic tokens; don't scatter raw hex values.
- Fonts: **Inter Variable** (`font-sans`, body) and **Space Grotesk Variable** (`font-display`, headings), self-hosted via Fontsource.
- **Dark mode is the default**; light mode via `ThemeToggle` island. `.dark` class on `<html>` (Tailwind `@custom-variant dark`), choice saved in `localStorage` key `dx-theme`, applied by an inline `<head>` script in `BaseLayout` before paint (no flash).
- UI primitives in `src/components/ui/`: `Container`, `Section`, `Button`, `Card`, `GradientText`, `Icon` (icons in `src/lib/icons.ts`). Reuse them before creating new ones.
- `/design-system` is an internal noindex reference page for these tokens and components.
- Look: modern, premium, interactive — glassy surfaces, gradient accents, generous spacing.
- Animations: subtle (fade/slide on scroll, hover lifts). Prefer CSS; always respect `prefers-reduced-motion`.
  - Scroll reveal: add `data-reveal` (optional `style="--reveal-delay: 100ms"`). Handled by `src/scripts/reveal.ts`. Content is only hidden when JS runs and motion is allowed. Don't put `data-reveal` on an element that has its own hover transform; wrap it instead.
  - Count-up numbers: `data-count` + `data-count-to` / `-decimals` / `-prefix` / `-suffix`. Server-render the final value.
  - Above-the-fold (hero) uses the CSS `animate-fade-up` on load, not `data-reveal`.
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
npm run dev        # Astro dev server (Astro 7 runs it detached; see below)
npx astro dev stop | status | logs   # manage the detached dev server
npm run build      # astro check (types) + production build
npm run preview    # preview build
npx wrangler pages dev dist   # run with Pages Functions + D1 locally
npx wrangler d1 migrations apply <db-name> --local   # apply migrations locally
```

Gotchas:
- TypeScript is pinned to **6.x**. `astro check` does not support TS 7 yet.
- Don't run `npm run build` while the dev server is running. It overwrites the Vite deps cache with production React and hydration breaks (`_jsxDEV is not a function`). If that happens: `npx astro dev stop && rm -rf node_modules/.vite && npm run dev -- --force`.
- Import alias: `@/` → `src/`.

## Phase 2 — AI features (later)

AI features are kept **fully separate** from the core site (separate folder/worker, separate routes and secrets). The core site must build, deploy, and work without them. Don't add AI code during Phase 1.

## Working rules

- Keep code simple and well organized; small focused components; no unnecessary dependencies.
- Work in **small, commit-friendly steps** — one logical change at a time.
- After each task, **briefly explain what you did** (files touched, what changed, anything to do next).
- Match existing conventions before adding new patterns.
