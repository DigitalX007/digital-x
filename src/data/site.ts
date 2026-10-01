export type SocialPlatform = 'linkedin' | 'instagram' | 'facebook' | 'x' | 'youtube';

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
}

// PLACEHOLDER values: replace the email, phone, WhatsApp number and social URLs before launch.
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
  socials: [
    { platform: 'linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/company/officialdigital-x' },
    { platform: 'instagram', label: 'Instagram', href: 'https://www.instagram.com/officialdigitalx/' },
    { platform: 'facebook', label: 'Facebook', href: 'https://www.facebook.com/OfficialDigitalX' },
    { platform: 'x', label: 'X (Twitter)', href: 'https://x.com/' },
    { platform: 'youtube', label: 'YouTube', href: 'https://www.youtube.com/' },
  ],
};

export const whatsappUrl = `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(site.whatsapp.message)}`;
