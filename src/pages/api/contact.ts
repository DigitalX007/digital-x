import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';
import { leadChoices } from '@/data/contact';
import { sanitizeLead, validateLead, type ContactResponse, type FieldErrors } from '@/lib/lead';
import { verifyTurnstile } from '@/lib/server/turnstile';
import { sendLeadEmail } from '@/lib/server/email';

// Runs on demand in the Cloudflare Worker (every other page is prerendered).
export const prerender = false;

const MAX_BODY_BYTES = 20_000;

const json = (status: number, body: ContactResponse) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'Content-Type': 'application/json', 'Cache-Control': 'no-store' },
  });

const fail = (status: number, error: string, fieldErrors?: FieldErrors) =>
  json(status, { ok: false, error, ...(fieldErrors ? { fieldErrors } : {}) });

export const POST: APIRoute = async ({ request }) => {
  // 1. Only same-origin JSON requests.
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) {
    return fail(403, 'Cross-origin requests are not allowed.');
  }
  if (!request.headers.get('Content-Type')?.includes('application/json')) {
    return fail(415, 'Please submit the form as JSON.');
  }
  const declaredLength = Number(request.headers.get('Content-Length') ?? 0);
  if (declaredLength > MAX_BODY_BYTES) return fail(413, 'Your message is too long.');

  let raw: Record<string, unknown>;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) return fail(413, 'Your message is too long.');
    const parsed: unknown = JSON.parse(text);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) throw new Error('Not an object');
    raw = parsed as Record<string, unknown>;
  } catch {
    return fail(400, 'The request could not be read. Please try again.');
  }

  // 2. Honeypot: real users never fill this hidden field. Pretend success so bots move on.
  if (typeof raw.website === 'string' && raw.website.trim() !== '') {
    return json(200, { ok: true });
  }

  // 3. Sanitize + validate with the same rules as the browser.
  const lead = sanitizeLead(raw);
  const fieldErrors = validateLead(lead, leadChoices);
  if (Object.keys(fieldErrors).length > 0) {
    return fail(400, 'Please fix the highlighted fields and try again.', fieldErrors);
  }

  // 4. Spam protection.
  if (!env.TURNSTILE_SECRET_KEY) {
    console.error('[contact] TURNSTILE_SECRET_KEY is not set');
    return fail(500, 'The contact form is not configured correctly. Please contact us directly.');
  }
  const token = typeof raw.turnstileToken === 'string' ? raw.turnstileToken : '';
  const turnstile = await verifyTurnstile(token, env.TURNSTILE_SECRET_KEY, request.headers.get('CF-Connecting-IP'));
  if (!turnstile.success) {
    console.warn('[contact] Turnstile rejected:', turnstile.errorCodes.join(', '));
    return fail(403, 'The spam check failed or expired. Please complete it again and resubmit.');
  }

  // 5. Store the lead.
  let leadId: number | null = null;
  try {
    const result = await env.DB.prepare(
      `INSERT INTO leads (name, email, phone, company, country, service, budget, message, user_agent, referrer)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    )
      .bind(
        lead.name,
        lead.email,
        lead.phone || null,
        lead.company || null,
        lead.country,
        lead.service,
        lead.budget,
        lead.message,
        request.headers.get('User-Agent')?.slice(0, 300) ?? null,
        request.headers.get('Referer')?.slice(0, 300) ?? null,
      )
      .run();
    leadId = Number(result.meta.last_row_id) || null;
  } catch (error) {
    console.error('[contact] Failed to save lead to D1:', error);
  }

  // 6. Notify by email. A failed email doesn't fail the request if the lead was saved.
  let emailSent = false;
  if (env.RESEND_API_KEY) {
    try {
      await sendLeadEmail(lead, {
        apiKey: env.RESEND_API_KEY,
        from: env.CONTACT_FROM_EMAIL,
        to: env.CONTACT_TO_EMAIL,
        leadId,
      });
      emailSent = true;
      if (leadId) await env.DB.prepare('UPDATE leads SET email_sent = 1 WHERE id = ?').bind(leadId).run();
    } catch (error) {
      console.error(`[contact] Failed to send notification email for lead ${leadId ?? '(unsaved)'}:`, error);
    }
  } else {
    console.warn('[contact] RESEND_API_KEY is not set; skipping notification email.');
  }

  // Only a real failure if the lead was neither saved nor emailed.
  if (!leadId && !emailSent) {
    return fail(500, 'We couldn’t send your message right now. Please try again, or contact us directly.');
  }
  return json(200, { ok: true });
};

// Any other method: 405.
export const ALL: APIRoute = () =>
  new Response(JSON.stringify({ ok: false, error: 'Method not allowed.' } satisfies ContactResponse), {
    status: 405,
    headers: { 'Content-Type': 'application/json', Allow: 'POST' },
  });
