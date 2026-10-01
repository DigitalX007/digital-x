export interface NavLink {
  label: string;
  href: string;
}

export const mainNav: NavLink[] = [
  { label: 'Home', href: '/' },
  { label: 'About', href: '/about' },
  { label: 'Services', href: '/services' },
  { label: 'Portfolio', href: '/portfolio' },
  { label: 'Case Studies', href: '/case-studies' },
  { label: 'Testimonials', href: '/testimonials' },
  { label: 'Blog', href: '/blog' },
  { label: 'Contact', href: '/contact' },
];

export const headerCta: NavLink = { label: 'Get a Free Consultation', href: '/contact' };

export const footer = {
  companyHeading: 'Company',
  servicesHeading: 'Services',
  contactHeading: 'Get in touch',
  socialHeading: 'Follow us',
  rights: 'All rights reserved.',
  legalLinks: [{ label: 'Privacy Policy', href: '/privacy' }] satisfies NavLink[],
};
