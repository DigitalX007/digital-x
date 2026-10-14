export type SocialPlatform = 'linkedin' | 'instagram' | 'facebook';

export interface SocialLink {
  platform: SocialPlatform;
  label: string;
  href: string;
}

export interface SiteConfig {
  name: string;
  tagline: string;
  description: string;
  locale: string;
  /** Open Graph locale, e.g. en_US */
  ogLocale: string;
  /** Default social share image, relative to /public */
  defaultOgImage: string;
  contact: {
    email: string;
    /** Display format */
    phone: string;
    /** tel: format, digits with leading + */
    phoneHref: string;
  };
  whatsapp: {
    /** International format, digits only (no +, spaces or dashes) */
    number: string;
    /** Pre-filled message */
    message: string;
    label: string;
  };
  socials: SocialLink[];
  booking: {
    /** Cal.com link: username/event-slug (cal.com/digital-x/strategy-call) */
    calLink: string;
    /** Shown on the /book page */
    durationMinutes: number;
    location: string;
  };
}

// Real contact details, social links and Cal.com booking link.
export const site: SiteConfig = {
  name: 'Digital X',
  tagline: 'Digital technology & growth agency',
  description:
    'Digital X helps ambitious brands grow with performance marketing, SEO, content and custom web, app and software development.',
  locale: 'en',
  ogLocale: 'en_US',
  defaultOgImage: '/og-default.jpg',
  contact: {
    email: 'digitalxai01@gmail.com',
    phone: '+92 324 4966450',
    phoneHref: '+923244966450',
  },
  whatsapp: {
    number: '923244966450',
    message: "Hi Digital X! I'd like to talk about a project.",
    label: 'Chat with us on WhatsApp',
  },
  booking: {
    // "strategy-call" must match the event type's URL slug in Cal.com.
    calLink: 'digital-x/strategy-call',
    durationMinutes: 30,
    location: 'Google Meet',
  },
  socials: [
    { platform: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/officialdigital-x' },
    { platform: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/officialdigitalx/' },
    { platform: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/OfficialDigitalX' },
  ],
};

export const whatsappUrl = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.message)}`;
