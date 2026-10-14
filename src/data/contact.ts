import { serviceCategories } from './services';

/** ISO 3166-1 alpha-2 codes. Names are generated with Intl.DisplayNames, so no translations to maintain. */
const countryCodes = [
  'AF', 'AL', 'DZ', 'AD', 'AO', 'AG', 'AR', 'AM', 'AU', 'AT', 'AZ', 'BS', 'BH', 'BD', 'BB', 'BY', 'BE', 'BZ', 'BJ', 'BT',
  'BO', 'BA', 'BW', 'BR', 'BN', 'BG', 'BF', 'BI', 'CV', 'KH', 'CM', 'CA', 'CF', 'TD', 'CL', 'CN', 'CO', 'KM', 'CG', 'CD',
  'CR', 'CI', 'HR', 'CU', 'CY', 'CZ', 'DK', 'DJ', 'DM', 'DO', 'EC', 'EG', 'SV', 'GQ', 'ER', 'EE', 'SZ', 'ET', 'FJ', 'FI',
  'FR', 'GA', 'GM', 'GE', 'DE', 'GH', 'GR', 'GD', 'GT', 'GN', 'GW', 'GY', 'HT', 'HN', 'HK', 'HU', 'IS', 'IN', 'ID', 'IR',
  'IQ', 'IE', 'IL', 'IT', 'JM', 'JP', 'JO', 'KZ', 'KE', 'KI', 'XK', 'KW', 'KG', 'LA', 'LV', 'LB', 'LS', 'LR', 'LY', 'LI',
  'LT', 'LU', 'MO', 'MG', 'MW', 'MY', 'MV', 'ML', 'MT', 'MH', 'MR', 'MU', 'MX', 'FM', 'MD', 'MC', 'MN', 'ME', 'MA', 'MZ',
  'MM', 'NA', 'NR', 'NP', 'NL', 'NZ', 'NI', 'NE', 'NG', 'KP', 'MK', 'NO', 'OM', 'PK', 'PW', 'PS', 'PA', 'PG', 'PY', 'PE',
  'PH', 'PL', 'PT', 'PR', 'QA', 'RO', 'RU', 'RW', 'KN', 'LC', 'VC', 'WS', 'SM', 'ST', 'SA', 'SN', 'RS', 'SC', 'SL', 'SG',
  'SK', 'SI', 'SB', 'SO', 'ZA', 'KR', 'SS', 'ES', 'LK', 'SD', 'SR', 'SE', 'CH', 'SY', 'TW', 'TJ', 'TZ', 'TH', 'TL', 'TG',
  'TO', 'TT', 'TN', 'TR', 'TM', 'TV', 'UG', 'UA', 'AE', 'GB', 'US', 'UY', 'UZ', 'VU', 'VA', 'VE', 'VN', 'YE', 'ZM', 'ZW',
];

const regionNames = new Intl.DisplayNames(['en'], { type: 'region' });

export const countries = countryCodes
  .map((code) => ({ value: code, label: regionNames.of(code) ?? code }))
  .sort((a, b) => a.label.localeCompare(b.label));

export const NOT_SURE = 'not-sure';

/** Service options grouped by category, from the services data. */
export const serviceOptions = [
  ...serviceCategories.map((category) => ({
    group: category.title,
    options: category.services.map((s) => ({ value: s.slug, label: s.title })),
  })),
  { group: 'Other', options: [{ value: NOT_SURE, label: 'Not sure yet / multiple services' }] },
];

// PLACEHOLDER ranges: confirm currency and brackets with the client.
export const budgetOptions = [
  { value: 'under-1k', label: 'Under $1,000' },
  { value: '1k-5k', label: '$1,000 – $5,000' },
  { value: '5k-10k', label: '$5,000 – $10,000' },
  { value: '10k-25k', label: '$10,000 – $25,000' },
  { value: '25k-plus', label: '$25,000+' },
  { value: NOT_SURE, label: 'Not sure yet' },
];

/** Allowed select values, for server-side validation (see src/lib/lead.ts). */
export const leadChoices = {
  countries: new Set(countries.map((c) => c.value)),
  services: new Set(serviceOptions.flatMap((g) => g.options.map((o) => o.value))),
  budgets: new Set(budgetOptions.map((b) => b.value)),
};

/** All user-facing form copy. */
export const contactForm = {
  title: 'Tell us about your project',
  description: 'Fill in the form and we’ll get back to you with next steps. Fields marked * are required.',
  fields: {
    name: { label: 'Full name', placeholder: 'Jane Smith', autoComplete: 'name' },
    email: { label: 'Email', placeholder: 'jane@company.com', autoComplete: 'email' },
    phone: { label: 'WhatsApp / phone', placeholder: '+1 555 555 0100', autoComplete: 'tel', hint: 'Include your country code.' },
    company: { label: 'Company', placeholder: 'Company name (optional)', autoComplete: 'organization' },
    country: { label: 'Country', placeholder: 'Select your country', autoComplete: 'country' },
    service: { label: 'Service you’re interested in', placeholder: 'Select a service' },
    budget: { label: 'Budget range', placeholder: 'Select a budget range' },
    message: {
      label: 'Project description',
      placeholder: 'Tell us about your goals, timeline and anything else we should know.',
    },
  },
  optional: '(optional)',
  submit: 'Send message',
  submitting: 'Sending…',
  turnstileLabel: 'Spam protection',
  errorSummary: 'Please fix the highlighted fields and try again.',
  genericError: 'Something went wrong and your message wasn’t sent. Please try again, or contact us directly.',
  networkError: 'We couldn’t reach the server. Check your connection and try again.',
  turnstileError: 'The spam check didn’t load. Please refresh the page, or contact us directly.',
  turnstilePending: 'Please complete the spam check before sending.',
  success: {
    title: 'Thank you! Your message is on its way.',
    text: 'We’ve received your enquiry and will get back to you shortly. If it’s urgent, reach us on WhatsApp.',
    again: 'Send another message',
  },
  noscript: 'This form needs JavaScript. You can also reach us directly by email or WhatsApp.',
  privacy: 'We’ll only use your details to respond to your enquiry.',
  privacyLink: { label: 'Privacy policy', href: '/privacy' },
};

export const contactSidebar = {
  title: 'Prefer to talk directly?',
  emailLabel: 'Email us',
  phoneLabel: 'Call us',
  whatsappLabel: 'Chat on WhatsApp',
  nextTitle: 'What happens next',
  nextSteps: [
    'We review your enquiry and any details you’ve shared.',
    'We schedule a free consultation to understand your goals.',
    'You receive a clear proposal with scope, timeline and pricing.',
  ],
  socialTitle: 'Follow us',
};

/** Copy for the /book page (Cal.com embed). */
export const bookingPage = {
  expectTitle: 'What to expect',
  expect: [
    'A relaxed 30-minute video call on Google Meet',
    'A look at your goals, challenges and current setup',
    'Honest advice on where marketing or technology can help',
    'Clear next steps, with no obligation',
  ],
  detailsDuration: 'minutes',
  timezoneNote: 'Times are shown in your local time zone.',
  loading: 'Loading available times…',
  fallbackTitle: 'The booking calendar isn’t available right now',
  fallbackText: 'You can still reach us: send a message through the contact form and we’ll suggest a time, or chat with us on WhatsApp.',
  fallbackCta: 'Use the contact form',
  fallbackWhatsapp: 'Chat on WhatsApp',
  calendarLabel: 'Booking calendar',
};
