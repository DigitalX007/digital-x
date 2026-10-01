/**
 * Contact form validation, shared by the browser (ContactForm island) and the
 * server (/api/contact). Dependency-free so it adds very little to the client bundle:
 * the allowed select values are passed in as `LeadChoices` instead of imported.
 */

export interface LeadInput {
  name: string;
  email: string;
  phone: string;
  company: string;
  country: string;
  service: string;
  budget: string;
  message: string;
}

export type LeadField = keyof LeadInput;
export type FieldErrors = Partial<Record<LeadField, string>>;

/** Allowed values for the select fields. */
export interface LeadChoices {
  countries: Set<string>;
  services: Set<string>;
  budgets: Set<string>;
}

export const LIMITS = {
  name: { min: 2, max: 100 },
  email: { max: 254 },
  phone: { max: 30 },
  company: { max: 120 },
  message: { min: 20, max: 5000 },
} as const;

export const MESSAGES = {
  nameRequired: 'Please enter your name.',
  nameLength: `Name must be between ${LIMITS.name.min} and ${LIMITS.name.max} characters.`,
  emailRequired: 'Please enter your email address.',
  emailInvalid: 'Please enter a valid email address, like name@company.com.',
  phoneInvalid: 'Please enter a valid phone number, including your country code.',
  companyLength: `Company name must be ${LIMITS.company.max} characters or fewer.`,
  countryRequired: 'Please select your country.',
  serviceRequired: 'Please select the service you’re interested in.',
  budgetRequired: 'Please select a budget range.',
  messageRequired: 'Please tell us a little about your project.',
  messageLength: `Please write at least ${LIMITS.message.min} characters (maximum ${LIMITS.message.max}).`,
};

// Pragmatic email check: something@something.tld, no spaces.
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
// Digits, spaces and + ( ) - . with 7 to 15 digits in total.
const PHONE_CHARS_RE = /^\+?[\d\s().-]+$/;

/** Trim, normalize and strip control characters (newlines kept only where allowed). */
export function clean(value: unknown, { multiline = false } = {}): string {
  if (typeof value !== 'string') return '';
  let v = value.normalize('NFKC');
  v = multiline
    ? v.replace(/\r\n?/g, '\n').replace(/[^\S\n]+/g, ' ').replace(/\n{3,}/g, '\n\n')
    : v.replace(/\s+/g, ' ');
  // Remove remaining control / zero-width characters.
  v = v.replace(/[\u0000-\u0008\u000B-\u001F\u007F​-‍﻿]/g, '');
  return v.trim();
}

/** Sanitize raw input into a LeadInput (unknown keys are ignored). */
export function sanitizeLead(raw: Partial<Record<LeadField, unknown>>): LeadInput {
  return {
    name: clean(raw.name),
    email: clean(raw.email).toLowerCase(),
    phone: clean(raw.phone),
    company: clean(raw.company),
    country: clean(raw.country).toUpperCase(),
    service: clean(raw.service),
    budget: clean(raw.budget),
    message: clean(raw.message, { multiline: true }),
  };
}

export function validateField(field: LeadField, value: string, choices: LeadChoices): string | undefined {
  switch (field) {
    case 'name':
      if (!value) return MESSAGES.nameRequired;
      if (value.length < LIMITS.name.min || value.length > LIMITS.name.max) return MESSAGES.nameLength;
      return;
    case 'email':
      if (!value) return MESSAGES.emailRequired;
      if (value.length > LIMITS.email.max || !EMAIL_RE.test(value)) return MESSAGES.emailInvalid;
      return;
    case 'phone': {
      if (!value) return; // optional
      const digits = value.replace(/\D/g, '').length;
      if (value.length > LIMITS.phone.max || !PHONE_CHARS_RE.test(value) || digits < 7 || digits > 15)
        return MESSAGES.phoneInvalid;
      return;
    }
    case 'company':
      if (value.length > LIMITS.company.max) return MESSAGES.companyLength;
      return;
    case 'country':
      if (!choices.countries.has(value.toUpperCase())) return MESSAGES.countryRequired;
      return;
    case 'service':
      if (!choices.services.has(value)) return MESSAGES.serviceRequired;
      return;
    case 'budget':
      if (!choices.budgets.has(value)) return MESSAGES.budgetRequired;
      return;
    case 'message':
      if (!value) return MESSAGES.messageRequired;
      if (value.length < LIMITS.message.min || value.length > LIMITS.message.max) return MESSAGES.messageLength;
      return;
  }
}

export const LEAD_FIELDS: LeadField[] = ['name', 'email', 'phone', 'company', 'country', 'service', 'budget', 'message'];

export function validateLead(lead: LeadInput, choices: LeadChoices): FieldErrors {
  const errors: FieldErrors = {};
  for (const field of LEAD_FIELDS) {
    const error = validateField(field, lead[field], choices);
    if (error) errors[field] = error;
  }
  return errors;
}

/** Response shape of POST /api/contact */
export type ContactResponse = { ok: true } | { ok: false; error: string; fieldErrors?: FieldErrors };
