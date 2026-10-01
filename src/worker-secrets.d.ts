// Worker runtime secrets (set with `wrangler secret put` / .dev.vars).
// `wrangler types` only sees them when a local .dev.vars exists, so they're declared here too.
// Otherwise the type check fails in CI (Cloudflare Workers Builds has no .dev.vars).
declare namespace Cloudflare {
  interface Env {
    TURNSTILE_SECRET_KEY: string;
    RESEND_API_KEY: string;
  }
}
