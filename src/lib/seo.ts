import { site } from '@/data/site';

/** Organization JSON-LD for the home page. */
export function organizationSchema(siteUrl: URL | undefined) {
  const url = siteUrl?.href;
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: site.name,
    description: site.description,
    url,
    logo: url ? new URL('/favicon.png', url).href : undefined,
    email: site.contact.email,
    telephone: site.contact.phoneHref,
    sameAs: site.socials.map((s) => s.href),
  };
}
