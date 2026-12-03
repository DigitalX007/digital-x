# Digital X — Project Guide

Premium agency website for **Digital X**, a digital technology and growth agency with three service lines: **Digital Marketing**, **Development** and **Creative & Content** (category ids `marketing` / `technology` / `creative`; ids stay stable through renames so `/services#<id>` links keep working).

## Stack

- **Astro** (static-first) + **TypeScript** (strict)
- **Tailwind CSS v4** for all styling (via `@tailwindcss/vite`; config lives in `src/styles/global.css`, there is no `tailwind.config`)
- **React islands** only where state is complex: currently just the contact form. Simple interactivity (theme toggle, mobile menu, portfolio filter, category tabs, home process tabs) uses small plain `<script>`s in `.astro` components, which keeps React off every other page. Prefer that for new small widgets.
- **Cloudflare Workers** (free tier) via `@astrojs/cloudflare` (v14). All pages are prerendered to static assets. Only `src/pages/api/contact.ts` (`prerender = false`) runs on demand in the Worker.
- **Contact form backend:** Worker API route → validate → verify **Turnstile** → store in **D1** → send email via **Resend** (REST, no SDK)
- Bindings and secrets are read with `import { env } from 'cloudflare:workers'` (not `Astro.locals.runtime`, which was removed). `astro dev` runs in `workerd`.

## Project structure

```
/
├── public/                  # favicons, robots.txt, static files
├── migrations/              # D1 SQL migrations (wrangler d1 migrations apply)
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
│   ├── pages/               # routes (+ api/contact.ts, the only on-demand route)
│   ├── lib/server/          # server-only helpers (Turnstile, Resend); never import from islands
│   └── styles/global.css    # Tailwind layers + CSS variables for theme
├── wrangler.jsonc           # Worker config: D1 binding, non-secret vars (no secrets!)
├── .env.example             # build-time public vars → copy to .env
└── .dev.vars.example        # Worker runtime secrets → copy to .dev.vars
```

## Pages

`/` Home · `/about` · `/services` (+ `/services/[slug]`) · `/portfolio` (+ `/portfolio/[slug]`) · `/case-studies` (+ `/case-studies/[slug]`) · `/testimonials` · `/blog` (+ `/blog/[slug]`) · `/contact` · `/privacy` · `404`

## Layouts & SEO

- Pages use `PageLayout` (Header, `<main id="main">`, Footer, floating WhatsApp button), which wraps `BaseLayout` (html shell, theme script, `SEO`).
- Pass SEO via layout props: `title`, `description`, `image`, `type`, `noindex`, `jsonLd`. `SEO.astro` builds canonical + OG/Twitter URLs from `site` in `astro.config.mjs`.
- **Content collections** (Markdown, schemas in `src/content.config.ts`) hold long-form content: `src/content/blog`, `src/content/case-studies`, `src/content/portfolio`. Each file name is its URL slug. Query them through the helpers in `src/lib/content.ts`. Portfolio items can link to a case study with `caseStudy: <slug>`. `services` must be valid service slugs, or the build fails. Add a `cover` image to replace the gradient placeholder art.
- Everything else (About, testimonials, UI labels in `contentCopy.ts`) lives in `src/data/`.
- **Services page** (`ServicesExplorer.astro`): category tabs (all sizes) → per category a service selector + one detail panel per service, rendered once (no duplicate content). The selector is the rotating orbit on `lg+` (its centre shows the category icon and name) (Web Animations API, slows to 0.2× on hover/focus, paused off screen, static with reduced motion; click/arrow keys select, hover doesn't) and chips (`aria-pressed`) below `lg`. Each panel shows what's included and the service's own five stages. `#marketing`/`#technology`/`#creative`/`#<slug>` deep links work, including same-page hash changes. The header has a Services dropdown generated from the services data.
- **Service detail pages** (`/services/[slug]`): hero with breadcrumbs, category eyebrow, `headline` (words in `[brackets]` get the gradient), description and CTAs on the left, and `ServiceHub.astro` on the right (side by side from `xl`, stacked below). The hub shows the service (`tagline` in the centre card) with its `features` split half left / half right, joined by animated connector lines; below `sm` it stacks without lines. It's decorative (`aria-hidden`) because "What's included" below lists the same sub-services with descriptions. Each feature has an `icon`. Sub-service content comes from the client's hub PDFs.
- The closing `CtaBanner` is a compact strip (text left, buttons right on `lg`), used on every page.
- **Per-service process:** every service in `services.ts` has its own `process` (5 stages: title + description), shown in its Services page panel and in full on `/services/[slug]`. The agency-wide stages (Research → Strategy → Launch → Optimize → Scale, `processSteps` in `home.ts`) are only for the home timeline and About page.
- **Booking** (`/book`): Cal.com inline embed. Link in `site.booking.calLink` (`src/data/site.ts`). `embed.js` loads after first paint, is themed from tokens, and follows the theme toggle. It falls back to contact form + WhatsApp if the link is still the placeholder, fails, or times out. `/book?service=<slug>` passes the service as booking metadata. Every "Book a call / Free Consultation" CTA links to `/book`.
- Renamed or removed service slugs need an entry in `redirects` (`astro.config.mjs`).
- `src/data/services.ts` is the single source for services. It drives `/services`, `/services/[slug]` (via `getStaticPaths`), the home overview and the footer. Adding a service there creates its page automatically.
- Page titles, descriptions and header copy live in `src/data/pages.ts`. Home section copy lives in `src/data/home.ts`. The home services section (`ServicesOverview.astro`) introduces the categories only: one balanced panel per category with the category tagline, service-name chips and a CTA (`ctaLabel` in `services.ts`) to `/services#<category>`, each with its own accent (marketing = violet/magenta, technology = cyan/blue, creative = magenta/cyan) and decorative graphic (growth chart / connected nodes / pen-tool curve). Descriptions, deliverables and processes belong on the Services pages only. (Hero headline: each sentence of `heading.before` gets its own line on desktop, and `highlight` gets the gradient).
- **Tools & platforms** (Home, sliding logo rows only, no visible heading): `src/data/tools.ts`, grouped by service. Logos come from `simple-icons` at build time (`src/lib/tools.ts`, never shipped to the browser). An unknown icon name fails the build. Tools without an official simple-icons logo are left out, not drawn. Nav links and CTA live in `src/data/navigation.ts`. Contact, WhatsApp and socials live in `src/data/site.ts`.
- Desktop nav shows at `xl` (1280px+). Below that, `MobileMenu.astro` is used (plain script; its panel is moved to `<body>`, focus-trapped, Esc closes).
- SEO titles: `SEO.astro` drops the ` | Digital X` suffix when the full title would exceed 60 characters. Keep page titles keyword-led (e.g. "Digital Marketing, Development & Design Services") and meta descriptions 100–160 characters. Service pages use `summary` + the CTA suffix, falling back to `summary` alone if that would pass 160.
- Structured data (`src/lib/seo.ts`): Organization (with `@id`, `knowsAbout` and an OfferCatalog of every service) + WebSite on Home; `webPageSchema()` (AboutPage / ContactPage / CollectionPage / WebPage) + breadcrumbs on About, Contact, Blog, Book and Services; `servicesListSchema()` on Services; Service on each service page (provider points to the Organization `@id`); Article on blog posts.
- Service page h1s start with the service name (styled as the eyebrow), then the `headline`. Blog posts should link to the related `/services/<slug>` pages, not only to /contact.
- `sitemap-index.xml` comes from `@astrojs/sitemap` (the filter in `astro.config.mjs` excludes noindex pages). `robots.txt` is generated by `src/pages/robots.txt.ts`. The custom 404 is `src/pages/404.astro`, and the Worker returns it with a 404 status.
- The privacy policy is Markdown in `src/content/legal/privacy.md` (a template to review with the client).

## Content rules

- **All site content lives in `src/data/`** — copy, services, projects, testimonials, team, nav, socials, contact details. Components receive data; they never hardcode content.
- Use typed TS files (e.g. `services.ts`, `site.ts`, `navigation.ts`, `testimonials.ts`, `portfolio.ts`, `caseStudies.ts`) with exported types. Blog posts may use an Astro content collection.
- `src/data/site.ts` holds global info: name, tagline, email, phone, WhatsApp number, social URLs, default SEO.

### No invented proof

- Never show fabricated client names, logos, testimonials, case studies, results, stats, awards or partnerships. Only add what the client has confirmed.
- `stats` (`home.ts`) is empty until real numbers exist; its section hides itself. `testimonials.ts` holds real client reviews (`realTestimonials`; name, country, rating, service, quote). Don't name review platforms (Fiverr, Upwork, WhatsApp) anywhere. The rating summary is calculated from the reviews. `sampleTestimonials` only show on the dev server while there are no real ones, never in a build.
- Portfolio and case study entries with `draft: true` are never published. The current entries are fictional examples kept as templates.
- While Portfolio, Case Studies or Testimonials has nothing published, its page shows a neutral `EmptyState`, is noindex, is left out of the sitemap (`astro.config.mjs`) and its nav link is hidden (`requires` in `navigation.ts` → `getMainNav()` in `src/lib/content.ts`). Publishing the first entry brings it all back automatically.

### Services

Each category has four services (slug in brackets). The header Services dropdown has one column per category.

**Digital Marketing** (`marketing`)
- Paid Media & Social (`paid-media-social`)
- Influencer Marketing (`influencer-marketing`)
- Search Engine Optimization (`seo`)
- AI Search Visibility (`ai-search-visibility`)

**Development** (`technology`)
- Web Development (`web-development`)
- App Development (`app-development`)
- Software Development (`software-development`)
- SaaS & Dashboards (`saas-dashboards`)

**Creative & Content** (`creative`)
- Logo Design (`logo-design`)
- Brand Identity (`brand-identity`)
- Content Strategy (`content-strategy`)
- UI/UX Design (`ui-ux-design`)

Retired slugs redirect (`astro.config.mjs`): performance-marketing and social-media-management → paid-media-social, content-design and content-creative → content-strategy, pr-brand-visibility → /services.

### Methodology

Research → Strategy → Launch → Optimize → Scale

## Brand & design

- Colors: electric cyan/blue, deep blue, purple/violet, smooth blue→purple gradients.
- **All colors live in `src/styles/theme.css`** (retheme guide at the top of that file): brand palette `--brand-1…5`, `--brand-ink`, `--whatsapp`, `--on-accent`, `--scrim`, plus light/dark semantic tokens. Never put hex/rgb values in components. Use Tailwind token classes (`bg-surface`, `text-muted`, `text-highlight`, `text-on-accent`, `bg-brand-1`…) or `var(--…)`/`color-mix()`. Exception: the email HTML in `src/lib/server/email.ts`, since email clients can't read CSS variables.
  - `text-highlight` = eyebrows/icons/small accents (primary in light, cyan in dark).
  - Utilities: `bg-brand-gradient` (decorative), `bg-action-gradient` (white text on it; add `gradient-shift` for the hover slide), `text-gradient`, `shadow-glow`, `shadow-glow-strong`, `animate-gradient`, `animate-glow`.
- **Fonts:** Sora (headings, `font-display`) and DM Sans (body, `font-sans`), self-hosted via Fontsource. Change them in **`src/styles/fonts.ts` only** (imports, preloads, family names). The type scale is fluid (`clamp`) and overrides Tailwind's `text-lg`…`text-7xl` in `theme.css`, so use those classes rather than fixed sizes or custom leading.
- **Motion tokens** (`theme.css`): `--ease-brand`, `--dur-fast/base/slow`, `--stagger`. Tailwind's default `transition` uses them. Everything animated must respect `prefers-reduced-motion` (`global.css` handles that globally).
- **Page transitions:** native cross-document View Transitions (`@view-transition` in `global.css`, no JS). The header keeps `view-transition-name: site-header`. Don't add Astro's `<ClientRouter />`; the component scripts assume full page loads.
- **Cursor accent:** `src/components/layout/Cursor.astro` + `.cursor` styles in `global.css`. A 6px dot tracks the pointer exactly; a thin 28px ring glides after it (time-based easing, `FOLLOW_MS = 75`, the same at 60/120 Hz) and grows to 48px over clickable elements. The native cursor stays visible, and it's hidden over inputs/iframes. Fine pointer + motion allowed only.
- **Social links:** LinkedIn, Instagram and Facebook only (plus the WhatsApp button). No X/Twitter or YouTube anywhere, including meta tags.
- **Dark mode is the default**; light mode via `ThemeToggle` island. `.dark` class on `<html>` (Tailwind `@custom-variant dark`), choice saved in `localStorage` key `dx-theme`, applied by an inline `<head>` script in `BaseLayout` before paint (no flash).
- UI primitives in `src/components/ui/`: `Container`, `Section`, `Button`, `Card`, `GradientText`, `Icon` (icons in `src/lib/icons.ts`). Reuse them before creating new ones.
- `/design-system` is an internal noindex reference page for these tokens and components.
- Look: modern, premium, interactive — glassy surfaces, gradient accents, generous spacing.
- Animations: subtle (fade/slide on scroll, hover lifts). Prefer CSS; always respect `prefers-reduced-motion`.
  - Scroll reveal: add `data-reveal` (variants `="left" | "right" | "scale" | "fade"`). Items revealed together stagger automatically; override with `style="--reveal-delay: 100ms"`. Handled by `src/scripts/reveal.ts`. Content is only hidden when JS runs and motion is allowed. Don't put `data-reveal` on an element that has its own hover transform; wrap it instead.
  - Count-up numbers: `data-count` + `data-count-to` / `-decimals` / `-prefix` / `-suffix`, or `data-count-text` to animate the first number in text like "+180%". Server-render the final value.
  - Above-the-fold (hero) uses the CSS `animate-fade-up` on load, not `data-reveal`.
- Logo: the "Digital X" wordmark. `src/assets/logo-light.png` (dark text, light mode) and `logo-dark.png` (white text, dark mode), swapped by `Logo.astro` with the theme. The gradient X alone is `src/assets/logo-mark.svg` (home services visual) and `public/favicon.svg` / `favicon.png`. The share image for links (LinkedIn, WhatsApp, Facebook) is `public/og-image.jpg` (1200×630, current wordmark), set as `defaultOgImage` in `site.ts`. The old "DX" logo was deleted; never reintroduce it.

## Features checklist

- Dark/light mode · fully responsive (mobile-first)
- Floating WhatsApp button · social links in footer
- Lead form with client + server validation, Turnstile, success/error states
- SEO: unique title/description per page, canonical, Open Graph/Twitter tags, JSON-LD (Organization, Service, Article), `sitemap.xml` (@astrojs/sitemap), `robots.txt`
- Accessibility: semantic HTML, one `h1` per page, alt text, visible focus states, keyboard-navigable menus, WCAG AA contrast in both themes, skip link
- Performance: Lighthouse 90+ in all categories. Minimal JS, `astro:assets` for images, lazy-load below the fold, self-host or preload fonts.
- Error handling: custom 404, graceful form failures, API returns clear JSON errors and never leaks internals.

## Contact form backend

- Form: `src/components/islands/ContactForm.tsx` (React island). Copy and select options (countries, services, budgets) live in `src/data/contact.ts`.
- Validation: `src/lib/lead.ts` is shared by the browser and the server. It's dependency-free, and the allowed select values are passed in as `LeadChoices` so the services data isn't bundled into the island.
- Endpoint: `src/pages/api/contact.ts`. Same-origin JSON `POST` only (≤ 20 KB) → honeypot (`website`) → sanitize + validate → Turnstile siteverify → insert into D1 `leads` → Resend email (`Idempotency-Key: lead-<id>`). Returns `{ ok: true }` or `{ ok: false, error, fieldErrors? }`. If the email fails after the insert, it still succeeds and logs the error. It only fails if the lead was neither saved nor emailed.
- Turnstile loads lazily, when the widget nears the viewport or on first focus. Tokens are single-use, so the widget resets after every submit.
- Links to `/contact?service=<slug>` preselect the service.
- Full setup and deploy steps: `README.md`.

## Secrets & security

- Secrets (`RESEND_API_KEY`, `TURNSTILE_SECRET_KEY`) live **only** in `.dev.vars` locally and in Cloudflare secrets (`wrangler secret put`) in production.
- **Never** put secrets in frontend code, `src/data`, `wrangler.jsonc`, or Git. Only public values may use `PUBLIC_` vars. `PUBLIC_TURNSTILE_SITE_KEY` is declared in `astro.config.mjs` → `env.schema` and read via `astro:env/client`.
- The build copies `.dev.vars` to `dist/server/` for local `wrangler dev`. It isn't part of the deploy upload, but never publish `dist/server` anywhere else.
- `.gitignore` must include `.env`, `.env.*` (except `.env.example`), `.dev.vars`, `.wrangler/`, `node_modules/`, `dist/`.

## Commands

```bash
npm run dev        # wrangler types + Astro dev server in workerd (Astro 7 runs it detached; see below)
npx astro dev stop | status | logs   # manage the detached dev server
npm run build      # wrangler types + astro check + production build (dist/client + dist/server)
npm run preview    # run the built Worker locally with wrangler dev (port 8787)
npm run deploy     # build + wrangler deploy
npm run db:migrate:local | db:migrate:remote   # apply D1 migrations
```

Gotchas:
- TypeScript is pinned to **6.x**. `astro check` does not support TS 7 yet.
- The dev server uses its own Vite cache (`node_modules/.vite-dev`, set in `astro.config.mjs`), so builds/checks while it runs can't break hydration any more. If `_jsxDEV is not a function` ever appears: `npx astro dev stop && rm -rf node_modules/.vite-dev && npm run dev -- --force`.
- Hover convention: clickable text and icons turn `text-highlight` on hover (`hover:text-highlight`), and bordered controls get `hover:border-highlight/70`.
- Import alias: `@/` → `src/`.
- Two-column layouts that collapse on mobile: use `grid grid-cols-1 lg:grid-cols-[...]`, not just `grid`. The implicit auto column grows to fit non-wrapping content and overflows at 320px.
- `worker-configuration.d.ts` overrides some DOM types in client scripts (e.g. `el.hidden` is `string | boolean`, `body.append` has a Workers signature). Use `hasAttribute('hidden')` and `appendChild`.
- URLs have no trailing slash: `trailingSlash: 'never'` + `build.format: 'file'` (outputs `contact.html`). This is so Cloudflare serves `/contact` without redirecting. During prerender, `Astro.url.pathname` ends in `.html`, so always pass it through `cleanPath()` from `src/lib/nav.ts`.
- `worker-configuration.d.ts` is generated (git-ignored). Run `npm run cf-typegen` after editing `wrangler.jsonc`.
- After creating or changing `src/content.config.ts`, restart the dev server. Otherwise collections silently come back empty and every `[slug]` page returns 404.

## Phase 2 — AI features (later)

AI features are kept **fully separate** from the core site (separate folder/worker, separate routes and secrets). The core site must build, deploy, and work without them. Don't add AI code during Phase 1.

## Working rules

- Keep code simple and well organized; small focused components; no unnecessary dependencies.
- Work in **small, commit-friendly steps** — one logical change at a time.
- After each task, **briefly explain what you did** (files touched, what changed, anything to do next).
- Match existing conventions before adding new patterns.
