import type { LeadInput } from '@/lib/lead';
import { budgetOptions, countries, serviceOptions } from '@/data/contact';
import { site } from '@/data/site';

const RESEND_URL = 'https://api.resend.com/emails';

const escapeHtml = (value: string) =>
  value.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

const labelFor = (options: { value: string; label: string }[], value: string) =>
  options.find((o) => o.value === value)?.label ?? value;

/** Human-readable rows for the notification email. */
export function leadRows(lead: LeadInput) {
  return [
    ['Name', lead.name],
    ['Email', lead.email],
    ['WhatsApp / phone', lead.phone || '—'],
    ['Company', lead.company || '—'],
    ['Country', labelFor(countries, lead.country)],
    ['Service', labelFor(serviceOptions.flatMap((g) => g.options), lead.service)],
    ['Budget', labelFor(budgetOptions, lead.budget)],
  ] as const;
}

interface SendOptions {
  apiKey: string;
  from: string;
  to: string;
  leadId: number | null;
}

/** Send the new-lead notification via the Resend REST API. Throws on failure. */
export async function sendLeadEmail(lead: LeadInput, { apiKey, from, to, leadId }: SendOptions): Promise<void> {
  const rows = leadRows(lead);
  const service = rows.find(([k]) => k === 'Service')?.[1];
  const subject = `New lead: ${lead.name}${service ? ` – ${service}` : ''}`;
  const idLine = leadId ? `Lead #${leadId}` : 'Lead (not saved to the database)';

  const text = [
    `${idLine} from the ${site.name} website`,
    '',
    ...rows.map(([k, v]) => `${k}: ${v}`),
    '',
    'Project description:',
    lead.message,
  ].join('\n');

  const html = `<div style="font-family:Arial,sans-serif;font-size:15px;color:#0b1030;max-width:600px">
  <h2 style="margin:0 0 4px">New website enquiry</h2>
  <p style="margin:0 0 16px;color:#4b5375">${escapeHtml(idLine)} from the ${escapeHtml(site.name)} website</p>
  <table cellpadding="8" style="border-collapse:collapse;width:100%">
    ${rows
      .map(
        ([k, v]) =>
          `<tr><td style="border-bottom:1px solid #dde2f0;color:#4b5375;width:40%">${escapeHtml(k)}</td><td style="border-bottom:1px solid #dde2f0">${escapeHtml(v)}</td></tr>`,
      )
      .join('\n    ')}
  </table>
  <h3 style="margin:24px 0 8px">Project description</h3>
  <p style="white-space:pre-wrap;margin:0">${escapeHtml(lead.message)}</p>
  <p style="margin-top:24px;color:#4b5375;font-size:13px">Reply to this email to respond to ${escapeHtml(lead.name)} directly.</p>
</div>`;

  const res = await fetch(RESEND_URL, {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${apiKey}`,
      'Content-Type': 'application/json',
      // Prevents duplicate emails if the request is retried.
      ...(leadId ? { 'Idempotency-Key': `lead-${leadId}` } : {}),
    },
    body: JSON.stringify({ from, to: [to], reply_to: lead.email, subject, text, html }),
    signal: AbortSignal.timeout(10000),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => '');
    throw new Error(`Resend responded ${res.status}: ${detail.slice(0, 300)}`);
  }
}
