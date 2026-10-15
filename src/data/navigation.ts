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

export const headerCta: NavLink = { label: 'Get a Free Consultation', href: '/book' };

export const footer = {
  companyHeading: 'Company',
  servicesHeading: 'Services',
  contactHeading: 'Get in touch',
  socialHeading: 'Follow us',
  rights: 'All rights reserved.',
  legalLinks: [{ label: 'Privacy Policy', href: '/privacy' }] satisfies NavLink[],
};
