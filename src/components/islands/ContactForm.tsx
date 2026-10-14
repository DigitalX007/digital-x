import { useEffect, useMemo, useRef, useState, type ReactNode, type SyntheticEvent } from 'react';
import {
  LEAD_FIELDS,
  LIMITS,
  sanitizeLead,
  validateField,
  validateLead,
  type ContactResponse,
  type FieldErrors,
  type LeadField,
  type LeadInput,
} from '@/lib/lead';
import type { contactForm } from '@/data/contact';

interface Option {
  value: string;
  label: string;
}

interface Props {
  siteKey: string;
  copy: typeof contactForm;
  countries: Option[];
  serviceGroups: { group: string; options: Option[] }[];
  budgets: Option[];
  fallback: { email: string; whatsappUrl: string };
}

type Status = 'idle' | 'submitting' | 'success' | 'error';

// Minimal typing for the Turnstile global (explicit rendering).
interface Turnstile {
  render: (el: HTMLElement, options: Record<string, unknown>) => string;
  reset: (widgetId: string) => void;
  remove: (widgetId: string) => void;
}
declare global {
  interface Window {
    turnstile?: Turnstile;
  }
}

const TURNSTILE_SRC = 'https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit';

function loadTurnstile(): Promise<Turnstile> {
  if (window.turnstile) return Promise.resolve(window.turnstile);
  return new Promise((resolve, reject) => {
    let script = document.querySelector<HTMLScriptElement>(`script[src="${TURNSTILE_SRC}"]`);
    if (!script) {
      script = document.createElement('script');
      script.src = TURNSTILE_SRC;
      script.async = true;
      document.head.appendChild(script);
    }
    script.addEventListener('load', () => (window.turnstile ? resolve(window.turnstile) : reject(new Error('turnstile missing'))));
    script.addEventListener('error', () => reject(new Error('turnstile failed to load')));
  });
}

const emptyLead: LeadInput = { name: '', email: '', phone: '', company: '', country: '', service: '', budget: '', message: '' };

const inputClass =
  'w-full rounded-xl border border-border bg-surface px-4 py-3 text-fg transition placeholder:text-muted/70 ' +
  'hover:border-primary/40 focus:border-primary focus:ring-2 focus:ring-primary/25 focus:outline-none ' +
  'aria-invalid:border-danger aria-invalid:focus:ring-danger/25';

export default function ContactForm({ siteKey, copy, countries, serviceGroups, budgets, fallback }: Props) {
  const [values, setValues] = useState<LeadInput>(emptyLead);
  const [errors, setErrors] = useState<FieldErrors>({});
  const [touched, setTouched] = useState<Set<LeadField>>(new Set());
  const [status, setStatus] = useState<Status>('idle');
  const [formError, setFormError] = useState('');
  const [token, setToken] = useState('');
  const [turnstileFailed, setTurnstileFailed] = useState(false);

  const formRef = useRef<HTMLFormElement>(null);
  const honeypotRef = useRef<HTMLInputElement>(null);
  const turnstileRef = useRef<HTMLDivElement>(null);
  const widgetIdRef = useRef<string | null>(null);
  const successRef = useRef<HTMLHeadingElement>(null);
  const errorRef = useRef<HTMLDivElement>(null);

  const choices = useMemo(
    () => ({
      countries: new Set(countries.map((c) => c.value)),
      services: new Set(serviceGroups.flatMap((g) => g.options.map((o) => o.value))),
      budgets: new Set(budgets.map((b) => b.value)),
    }),
    [countries, serviceGroups, budgets],
  );

  // Pre-select a service from /contact?service=<slug> (links on the service pages).
  useEffect(() => {
    const service = new URLSearchParams(location.search).get('service');
    if (service && choices.services.has(service)) setValues((v) => ({ ...v, service }));
  }, [choices]);

  // Load and render Turnstile lazily: when the widget approaches the viewport or the visitor
  // first focuses a field, whichever happens first. Keeps third-party JS off the initial load.
  const [turnstileWanted, setTurnstileWanted] = useState(false);

  useEffect(() => {
    const container = turnstileRef.current;
    if (!container || turnstileWanted) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setTurnstileWanted(true);
      },
      { rootMargin: '300px' },
    );
    observer.observe(container);
    return () => observer.disconnect();
  }, [turnstileWanted, status === 'success']);

  useEffect(() => {
    const container = turnstileRef.current;
    if (!container || !turnstileWanted || status === 'success') return;
    let cancelled = false;

    loadTurnstile()
      .then((turnstile) => {
        if (cancelled || widgetIdRef.current) return;
        widgetIdRef.current = turnstile.render(container, {
          sitekey: siteKey,
          // The normal widget is 300px wide; use the compact one on very narrow screens.
          size: container.clientWidth < 300 ? 'compact' : 'normal',
          theme: document.documentElement.classList.contains('dark') ? 'dark' : 'light',
          callback: (t: string) => {
            setToken(t);
            setTurnstileFailed(false);
          },
          'expired-callback': () => setToken(''),
          'error-callback': () => {
            setToken('');
            setTurnstileFailed(true);
          },
        });
      })
      .catch(() => !cancelled && setTurnstileFailed(true));

    return () => {
      cancelled = true;
      if (widgetIdRef.current) {
        window.turnstile?.remove(widgetIdRef.current);
        widgetIdRef.current = null;
      }
    };
  }, [siteKey, turnstileWanted, status === 'success']);

  useEffect(() => {
    if (status === 'success') successRef.current?.focus();
  }, [status]);

  function resetTurnstile() {
    setToken('');
    if (widgetIdRef.current) window.turnstile?.reset(widgetIdRef.current);
  }

  function update(field: LeadField, value: string) {
    setValues((v) => ({ ...v, [field]: value }));
    if (touched.has(field)) {
      setErrors((e) => ({ ...e, [field]: validateField(field, sanitizeLead({ ...values, [field]: value })[field], choices) }));
    }
  }

  function blur(field: LeadField) {
    setTouched((t) => new Set(t).add(field));
    setErrors((e) => ({ ...e, [field]: validateField(field, sanitizeLead(values)[field], choices) }));
  }

  function focusFirstError(fieldErrors: FieldErrors) {
    const first = LEAD_FIELDS.find((f) => fieldErrors[f]);
    if (first) formRef.current?.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
  }

  async function onSubmit(event: SyntheticEvent<HTMLFormElement>) {
    event.preventDefault();
    if (status === 'submitting') return;

    const lead = sanitizeLead(values);
    const fieldErrors = validateLead(lead, choices);
    setTouched(new Set(LEAD_FIELDS));
    setErrors(fieldErrors);
    if (Object.keys(fieldErrors).length > 0) {
      setStatus('error');
      setFormError(copy.errorSummary);
      focusFirstError(fieldErrors);
      return;
    }
    if (!token) {
      setStatus('error');
      setFormError(turnstileFailed ? copy.turnstileError : copy.turnstilePending);
      errorRef.current?.focus();
      return;
    }

    setStatus('submitting');
    setFormError('');
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...lead, website: honeypotRef.current?.value ?? '', turnstileToken: token }),
      });
      const data = (await res.json().catch(() => null)) as ContactResponse | null;

      if (res.ok && data?.ok) {
        setStatus('success');
        setValues({ ...emptyLead });
        setTouched(new Set());
        setErrors({});
        return;
      }
      const serverFieldErrors = data && !data.ok ? data.fieldErrors : undefined;
      if (serverFieldErrors) {
        setErrors(serverFieldErrors);
        focusFirstError(serverFieldErrors);
      }
      setStatus('error');
      setFormError((data && !data.ok && data.error) || copy.genericError);
    } catch {
      setStatus('error');
      setFormError(copy.networkError);
    }
    // Tokens are single-use: get a fresh one for the next attempt.
    resetTurnstile();
  }

  useEffect(() => {
    if (status === 'error' && formError && formError !== copy.errorSummary) errorRef.current?.focus();
  }, [status, formError, copy.errorSummary]);

  if (status === 'success') {
    return (
      <div role="status" className="animate-fade-in flex flex-col items-center py-10 text-center">
        <span className="bg-action-gradient shadow-glow inline-flex size-16 items-center justify-center rounded-full text-on-accent">
          <svg className="size-8" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 6 9 17l-5-5" />
          </svg>
        </span>
        <h2 ref={successRef} tabIndex={-1} className="mt-6 text-2xl font-semibold focus:outline-none">
          {copy.success.title}
        </h2>
        <p className="mt-3 max-w-md text-muted">{copy.success.text}</p>
        <button
          type="button"
          onClick={() => {
            setStatus('idle');
            setTurnstileWanted(true);
          }}
          className="mt-8 inline-flex h-11 items-center rounded-full border border-border bg-surface/60 px-6 text-sm font-medium text-fg transition hover:border-highlight/70"
        >
          {copy.success.again}
        </button>
      </div>
    );
  }

  const f = copy.fields;
  const submitting = status === 'submitting';

  return (
    <form
      ref={formRef}
      onSubmit={onSubmit}
      onFocus={() => setTurnstileWanted(true)}
      noValidate
      aria-busy={submitting}
      className="space-y-6"
    >
      {status === 'error' && formError && (
        <div
          ref={errorRef}
          tabIndex={-1}
          role="alert"
          className="rounded-xl border border-danger/40 bg-danger/10 px-4 py-3 text-sm text-fg focus:outline-none"
        >
          <p className="font-medium">{formError}</p>
          {formError !== copy.errorSummary && (
            <p className="mt-1 text-muted">
              <a href={`mailto:${fallback.email}`} className="underline underline-offset-2 hover:text-highlight">
                {fallback.email}
              </a>
              {' · '}
              <a href={fallback.whatsappUrl} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2 hover:text-highlight">
                WhatsApp
              </a>
            </p>
          )}
        </div>
      )}

      <div className="grid gap-6 sm:grid-cols-2">
        <Field id="name" label={f.name.label} required error={errors.name}>
          {(a) => (
            <input {...a} type="text" autoComplete={f.name.autoComplete} placeholder={f.name.placeholder} maxLength={LIMITS.name.max}
              value={values.name} onChange={(e) => update('name', e.target.value)} onBlur={() => blur('name')} className={inputClass} />
          )}
        </Field>
        <Field id="email" label={f.email.label} required error={errors.email}>
          {(a) => (
            <input {...a} type="email" inputMode="email" autoComplete={f.email.autoComplete} placeholder={f.email.placeholder}
              maxLength={LIMITS.email.max} value={values.email} onChange={(e) => update('email', e.target.value)} onBlur={() => blur('email')}
              className={inputClass} />
          )}
        </Field>
        <Field id="phone" label={f.phone.label} optional={copy.optional} hint={f.phone.hint} error={errors.phone}>
          {(a) => (
            <input {...a} type="tel" inputMode="tel" autoComplete={f.phone.autoComplete} placeholder={f.phone.placeholder}
              maxLength={LIMITS.phone.max} value={values.phone} onChange={(e) => update('phone', e.target.value)} onBlur={() => blur('phone')}
              className={inputClass} />
          )}
        </Field>
        <Field id="company" label={f.company.label} optional={copy.optional} error={errors.company}>
          {(a) => (
            <input {...a} type="text" autoComplete={f.company.autoComplete} placeholder={f.company.placeholder} maxLength={LIMITS.company.max}
              value={values.company} onChange={(e) => update('company', e.target.value)} onBlur={() => blur('company')} className={inputClass} />
          )}
        </Field>
        <Field id="country" label={f.country.label} required error={errors.country}>
          {(a) => (
            <Select {...a} autoComplete={f.country.autoComplete} value={values.country} onChange={(v) => update('country', v)} onBlur={() => blur('country')}>
              <option value="">{f.country.placeholder}</option>
              {countries.map((c) => (
                <option key={c.value} value={c.value}>{c.label}</option>
              ))}
            </Select>
          )}
        </Field>
        <Field id="budget" label={f.budget.label} required error={errors.budget}>
          {(a) => (
            <Select {...a} value={values.budget} onChange={(v) => update('budget', v)} onBlur={() => blur('budget')}>
              <option value="">{f.budget.placeholder}</option>
              {budgets.map((b) => (
                <option key={b.value} value={b.value}>{b.label}</option>
              ))}
            </Select>
          )}
        </Field>
        <div className="sm:col-span-2">
          <Field id="service" label={f.service.label} required error={errors.service}>
            {(a) => (
              <Select {...a} value={values.service} onChange={(v) => update('service', v)} onBlur={() => blur('service')}>
                <option value="">{f.service.placeholder}</option>
                {serviceGroups.map((g) => (
                  <optgroup key={g.group} label={g.group}>
                    {g.options.map((o) => (
                      <option key={o.value} value={o.value}>{o.label}</option>
                    ))}
                  </optgroup>
                ))}
              </Select>
            )}
          </Field>
        </div>
        <div className="sm:col-span-2">
          <Field
            id="message"
            label={f.message.label}
            required
            error={errors.message}
            counter={`${values.message.trim().length} / ${LIMITS.message.max}`}
          >
            {(a) => (
              <textarea {...a} rows={6} placeholder={f.message.placeholder} maxLength={LIMITS.message.max} value={values.message}
                onChange={(e) => update('message', e.target.value)} onBlur={() => blur('message')} className={`${inputClass} min-h-40 resize-y`} />
            )}
          </Field>
        </div>
      </div>

      {/* Honeypot: hidden from people and assistive tech; bots tend to fill it in. */}
      <div aria-hidden="true" className="absolute -left-[9999px] h-px w-px overflow-hidden">
        <label htmlFor="website">Website</label>
        <input ref={honeypotRef} id="website" name="website" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div>
        <p className="sr-only">{copy.turnstileLabel}</p>
        <div ref={turnstileRef} className="min-h-[65px]" />
        {turnstileFailed && <p className="mt-2 text-sm text-danger">{copy.turnstileError}</p>}
      </div>

      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-muted">
          {copy.privacy}{' '}
          <a href={copy.privacyLink.href} className="underline underline-offset-2 hover:text-highlight">
            {copy.privacyLink.label}
          </a>
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="btn bg-action-gradient gradient-shift shadow-glow inline-flex h-13 shrink-0 items-center justify-center gap-2 rounded-full px-8 font-medium text-on-accent hover:-translate-y-0.5 hover:shadow-glow-strong active:scale-[0.97] disabled:cursor-wait disabled:opacity-70 disabled:hover:translate-y-0"
        >
          {submitting && (
            <svg className="size-5 animate-spin" viewBox="0 0 24 24" fill="none" aria-hidden="true">
              <circle cx="12" cy="12" r="10" stroke="currentColor" strokeOpacity="0.3" strokeWidth="3" />
              <path d="M22 12a10 10 0 0 0-10-10" stroke="currentColor" strokeWidth="3" strokeLinecap="round" />
            </svg>
          )}
          {submitting ? copy.submitting : copy.submit}
        </button>
      </div>
    </form>
  );
}

interface FieldA11y {
  id: string;
  name: string;
  required?: boolean;
  'aria-invalid'?: boolean;
  'aria-describedby'?: string;
}

function Field({
  id,
  label,
  required,
  optional,
  hint,
  counter,
  error,
  children,
}: {
  id: LeadField;
  label: string;
  required?: boolean;
  optional?: string;
  /** Help text shown under the field */
  hint?: string;
  /** Short status shown top-right, e.g. a character count */
  counter?: string;
  error?: string;
  children: (a11y: FieldA11y) => ReactNode;
}) {
  const describedBy = [error && `${id}-error`, hint && !error && `${id}-hint`].filter(Boolean).join(' ') || undefined;
  return (
    <div>
      <div className="mb-2 flex items-baseline justify-between gap-2">
        <label htmlFor={id} className="text-sm font-medium text-fg">
          {label}
          {required && <span className="ml-0.5 text-danger" aria-hidden="true">*</span>}
          {optional && <span className="ml-1 font-normal text-muted">{optional}</span>}
        </label>
        {counter && (
          <span className="text-xs text-muted" aria-hidden="true">
            {counter}
          </span>
        )}
      </div>
      {children({ id, name: id, required, 'aria-invalid': error ? true : undefined, 'aria-describedby': describedBy })}
      {hint && !error && (
        <p id={`${id}-hint`} className="mt-2 text-xs text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${id}-error`} className="mt-2 flex items-start gap-1.5 text-sm text-danger">
          <svg className="mt-0.5 size-4 shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 8v4M12 16h.01" />
          </svg>
          {error}
        </p>
      )}
    </div>
  );
}

function Select({
  onChange,
  children,
  ...props
}: FieldA11y & {
  value: string;
  autoComplete?: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  children: ReactNode;
}) {
  return (
    <div className="relative">
      <select {...props} onChange={(e) => onChange(e.target.value)} className={`${inputClass} appearance-none pr-11`}>
        {children}
      </select>
      <svg
        className="pointer-events-none absolute top-1/2 right-4 size-4 -translate-y-1/2 text-muted"
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        strokeLinecap="round"
        aria-hidden="true"
      >
        <path d="m6 9 6 6 6-6" />
      </svg>
    </div>
  );
}
