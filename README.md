# Digital X website

Marketing site for Digital X, a digital technology and growth agency. Built with Astro, Tailwind CSS and React islands, and deployed to Cloudflare Workers. The contact form uses a Worker API route with D1, Resend and Turnstile.

## Requirements

- Node.js 22+ (developed on Node 24)
- A Cloudflare account (the free plan is enough)
- A Resend account, to send lead notification emails

## Local development

```bash
npm install
cp .env.example .env            # build-time public values (Turnstile site key)
cp .dev.vars.example .dev.vars  # runtime secrets for the Worker
npm run db:migrate:local        # create the local D1 database + leads table
npm run dev                     # http://localhost:4321
```

The example files use Cloudflare's Turnstile **test keys**, so the contact form works locally without a Cloudflare account. Leads are saved to a local D1 database under `.wrangler/`. Emails are only sent if `RESEND_API_KEY` is set in `.dev.vars`.

View local leads:

```bash
npx wrangler d1 execute digital-x-leads --local --command "SELECT id, created_at, name, email, service, email_sent FROM leads ORDER BY id DESC"
```

Other commands:

| Command | What it does |
| --- | --- |
| `npm run build` | Generate Worker types, type-check and build to `dist/` |
| `npm run preview` | Run the production build locally with `wrangler dev` |
| `npm run deploy` | Build and deploy to Cloudflare |
| `npm run cf-typegen` | Regenerate `worker-configuration.d.ts` after changing `wrangler.jsonc` |

## Environment variables

| Name | Where | Secret? | Purpose |
| --- | --- | --- | --- |
| `PUBLIC_TURNSTILE_SITE_KEY` | `.env` locally; build environment in CI | No, it's public | Turnstile widget site key, inlined at build time. **The build fails if it's missing.** |
| `TURNSTILE_SECRET_KEY` | `.dev.vars` locally; `wrangler secret put` in production | **Yes** | Verifies Turnstile tokens on the server |
| `RESEND_API_KEY` | `.dev.vars` locally; `wrangler secret put` in production | **Yes** | Sends lead notification emails |
| `CONTACT_TO_EMAIL` | `wrangler.jsonc` → `vars` | No | Inbox that receives new leads |
| `CONTACT_FROM_EMAIL` | `wrangler.jsonc` → `vars` | No | Sender address (must be on a domain verified in Resend) |

`.env`, `.dev.vars` and `.wrangler/` are git-ignored. Never put secrets in `wrangler.jsonc`, `src/` or anything committed.

## Contact form setup (production)

The form posts JSON to `/api/contact` ([src/pages/api/contact.ts](src/pages/api/contact.ts)). This is the only route that runs on demand in the Worker; every page is prerendered. The endpoint:

1. accepts only same-origin `POST` requests with JSON, up to 20 KB
2. drops honeypot submissions
3. sanitizes and validates every field with the same rules as the browser ([src/lib/lead.ts](src/lib/lead.ts))
4. verifies the Turnstile token with Cloudflare
5. saves the lead to D1
6. emails a notification through Resend

If the email fails but the lead was saved, the visitor still sees success and the error is logged (`email_sent = 0` in D1). If both fail, the visitor gets an error with direct contact options.

### 1. Log in to Cloudflare

```bash
npx wrangler login
```

### 2. Create the D1 database

```bash
npx wrangler d1 create digital-x-leads
```

Copy the printed `database_id` into `wrangler.jsonc` → `d1_databases[0].database_id`, then create the table:

```bash
npm run db:migrate:remote
```

### 3. Create a Turnstile widget

In the Cloudflare dashboard, go to **Turnstile → Add widget**:

- Hostnames: your production domain (e.g. `digitalx-ai.com`), plus `localhost` if you want to test real keys locally
- Widget mode: **Managed** (recommended)

Then:

- Put the **site key** in `PUBLIC_TURNSTILE_SITE_KEY`, in your local `.env` and in the build environment (see step 6).
- Save the **secret key** as a Worker secret:

  ```bash
  npx wrangler secret put TURNSTILE_SECRET_KEY
  ```

### 4. Set up Resend

1. Create an account at [resend.com](https://resend.com), then **add and verify your domain** (DNS records).
2. Create an API key with "Sending access" and save it as a Worker secret:

   ```bash
   npx wrangler secret put RESEND_API_KEY
   ```

3. In `wrangler.jsonc`, set `CONTACT_FROM_EMAIL` to an address on the verified domain, e.g. `"Digital X Website <website@digitalx-ai.com>"`, and check `CONTACT_TO_EMAIL`.

> Until a domain is verified, Resend only lets `onboarding@resend.dev` send to the email address of the Resend account owner. Use that for testing only.

### 5. Deploy

```bash
npm run deploy
```

Then add your custom domain under **Workers & Pages → digital-x → Settings → Domains & Routes**.

### 6. Deploying from Git (optional)

If you connect the repository with Cloudflare Workers Builds (or another CI), set `PUBLIC_TURNSTILE_SITE_KEY` as a **build variable** there. It's needed at build time. The runtime secrets from steps 3–4 stay in the Worker settings.

### Live setup (current)

| Item | Value |
| --- | --- |
| Live site | https://digitalx-ai.com (`www` redirects here) |
| Worker | `digital-x` on account `digitalxai01@gmail.com` (also at https://digital-x.digitalxai01.workers.dev) |
| Deploys | Workers Builds: every push to `main` on `DigitalX007/digital-x` |
| Domain | Registered at Hostinger, with nameservers pointed to Cloudflare (`bradley`/`nena.ns.cloudflare.com`) |
| Custom domains | `digitalx-ai.com` and `www.digitalx-ai.com`, attached under Worker → Settings → Domains & Routes |
| Database | D1 `digital-x-leads` (`2fa4a3ed-63e1-493c-a41e-5226db7ddadc`) |
| Lead emails | sent from `website@digitalx-ai.com` (domain verified in Resend) to `digitalxai01@gmail.com` |

### Accounts & handover

Everything that keeps the site running belongs to these accounts. The owner needs the login and 2-step verification for each:

| Account | Used for |
| --- | --- |
| GitHub `DigitalX007` | Website code. Pushing to `main` deploys automatically. |
| Cloudflare `digitalxai01@gmail.com` | Hosting (Worker), D1 database, DNS for `digitalx-ai.com`, Turnstile |
| Resend `digitalxai01` | Sending lead emails (domain `digitalx-ai.com` verified) |
| Hostinger | Domain registration. Renews 18 Sep 2027; keep auto-renew on. |
| Gmail `digitalxai01@gmail.com` | Receives lead emails; login for Cloudflare and Resend |

**Making changes:**
- Small content edits can be done on github.com: open a file, click the pencil, then **Commit changes**. Cloudflare deploys in about a minute.
- To push from a computer, use an SSH key (never expires) or sign in through GitHub Desktop or VS Code. Avoid personal access tokens, which expire.
- Deploys use Cloudflare's GitHub App and don't depend on anyone's personal token.

### Viewing leads in production

```bash
npx wrangler d1 execute digital-x-leads --remote --command "SELECT id, created_at, name, email, service, budget, status FROM leads ORDER BY id DESC LIMIT 50"
```

You can also browse the table in the Cloudflare dashboard under **Storage & Databases → D1**. Worker logs, including form errors, are under the Worker's **Observability** tab.

### Troubleshooting

| Symptom | Likely cause |
| --- | --- |
| Build fails with `PUBLIC_TURNSTILE_SITE_KEY` missing | Add it to `.env` locally, or as a build variable in CI |
| "The spam check failed or expired" on every submit | The site key and secret key are from different widgets, or the domain isn't in the widget's hostname list |
| Leads saved but no email (`email_sent = 0`) | `RESEND_API_KEY` is not set or invalid, or `CONTACT_FROM_EMAIL` isn't on a verified Resend domain. Check the Worker logs. |
| "The contact form is not configured correctly" | `TURNSTILE_SECRET_KEY` secret is not set |
| Collections empty or `[slug]` pages 404 in dev | Restart the dev server after changing `src/content.config.ts` |
