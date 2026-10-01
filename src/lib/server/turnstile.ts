const SITEVERIFY_URL = 'https://challenges.cloudflare.com/turnstile/v0/siteverify';

export interface TurnstileResult {
  success: boolean;
  errorCodes: string[];
}

/** Verify a Turnstile token server-side. Tokens are single-use and valid for 5 minutes. */
export async function verifyTurnstile(token: string, secret: string, remoteIp?: string | null): Promise<TurnstileResult> {
  if (!token || token.length > 2048) return { success: false, errorCodes: ['invalid-input-response'] };

  const body = new FormData();
  body.append('secret', secret);
  body.append('response', token);
  if (remoteIp) body.append('remoteip', remoteIp);
  body.append('idempotency_key', crypto.randomUUID());

  try {
    const res = await fetch(SITEVERIFY_URL, { method: 'POST', body, signal: AbortSignal.timeout(8000) });
    const data = (await res.json()) as { success?: boolean; 'error-codes'?: string[] };
    return { success: data.success === true, errorCodes: data['error-codes'] ?? [] };
  } catch (error) {
    console.error('[contact] Turnstile verification request failed:', error);
    return { success: false, errorCodes: ['internal-error'] };
  }
}
