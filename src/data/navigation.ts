import type { IconName } from '@/lib/icons';

/** Sections that stay out of the nav until they have published content. */
export type ContentSection = 'portfolio' | 'caseStudies' | 'testimonials';

export interface NavLink {
  label: string;
  href: string;
  /** Hide this link while the section is empty (see getMainNav in src/lib/content.ts) */
  requires?: ContentSection;
}

export const mainNav: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio', requires: 'portfolio' },
  { label: 'Case Studies', href: '/case-studies', requires: 'caseStudies' },
  { label: 'Testimonials', href: '/testimonials', requires: 'testimonials' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const headerCta: NavLink = { label: 'Book a Call', href: '/book' };

/* ---------------------------------------------------------------------------
   Header navigation (grouped). The footer and 404 page keep using the flat `mainNav` above.
   --------------------------------------------------------------------------- */

export interface NavMenuItem extends NavLink {
  description: string;
  icon: IconName;
}

export interface HeaderNavItem extends NavLink {
  /** Dropdown shown for this item. `services` is generated from src/data/services.ts. */
  menu?: 'services' | 'work' | 'company';
  /** Extra paths that mark this item as current, e.g. /case-studies for "Work". */
  match?: string[];
}

export const headerNav: HeaderNavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Services', href: '/services', menu: 'services' },
  { label: 'Work', href: '/portfolio', menu: 'work', match: ['/case-studies'] },
  { label: 'Company', href: '/about', menu: 'company', match: ['/testimonials'] },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const navMenus = {
  services: {
    viewAll: { label: 'View all services', href: '/services' },
    promo: {
      title: 'Not sure what you need?',
      text: 'Book a free call and we’ll point you in the right direction.',
      cta: { label: 'Book a free call', href: '/book' },
    },
  },
  work: {
    items: [
      { label: 'Portfolio', href: '/portfolio', description: 'Websites, apps, campaigns and brands', icon: 'layout', requires: 'portfolio' },
      { label: 'Case Studies', href: '/case-studies', description: 'The challenge, the approach and the results', icon: 'fileText', requires: 'caseStudies' },
    ] satisfies NavMenuItem[],
    featuredLabel: 'Latest case study',
    featuredCta: 'Read the case study',
    proof: { label: (count: number) => `from ${count} client reviews`, href: '/testimonials' },
  },
  company: {
    items: [
      { label: 'About us', href: '/about', description: 'Who we are and what we stand for', icon: 'users' },
      { label: 'Our process', href: '/about#process', description: 'Research, strategy, launch, optimize, scale', icon: 'refresh' },
      { label: 'Testimonials', href: '/testimonials', description: 'What our clients say about us', icon: 'star', requires: 'testimonials' },
    ] satisfies NavMenuItem[],
  },
  /** Accessible name of each dropdown's toggle button */
  toggleLabel: (label: string) => `Show ${label.toLowerCase()} menu`,
  /** Mobile menu labels */
  mobile: { open: 'Open menu', close: 'Close menu', whatsapp: 'Chat on WhatsApp' },
};

export const footer = {
  companyHeading: 'Quick links',
  /** "Get in touch" row: label above, value below */
  contactItems: {
    call: 'Call us',
    email: 'Email us',
    whatsapp: { label: 'WhatsApp', value: 'Chat with our team' },
    book: { label: 'Book a call', value: 'Free strategy call', href: '/book' },
  },
  servicesHeading: 'Services',
  contactHeading: 'Get in touch',
  socialHeading: 'Follow us',
  rights: 'All rights reserved.',
  legalLinks: [{ label: 'Privacy Policy', href: '/privacy' }] satisfies NavLink[],
};
