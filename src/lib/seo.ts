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
    contactPoint: {
      '@type': 'ContactPoint',
      contactType: 'sales',
      email: site.contact.email,
      telephone: site.contact.phoneHref,
      url: url ? new URL('/contact', url).href : undefined,
    },
    sameAs: site.socials.map((s) => s.href),
  };
}

/** WebSite JSON-LD for the home page. */
export function websiteSchema(siteUrl: URL | undefined) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: siteUrl?.href,
    description: site.description,
    inLanguage: site.locale,
    publisher: { '@type': 'Organization', name: site.name },
  };
}

/** BreadcrumbList JSON-LD. Hrefs are resolved against the site URL. */
export function breadcrumbSchema(items: { label: string; href: string }[], siteUrl: URL | undefined) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.label,
      item: siteUrl ? new URL(item.href, siteUrl).href : item.href,
    })),
  };
}

/** Service JSON-LD for a service detail page. */
export function serviceSchema(
  service: { title: string; description: string; features: { title: string; description: string }[] },
  category: string,
  pageUrl: string,
  siteUrl: URL | undefined,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name: service.title,
    serviceType: service.title,
    category,
    description: service.description,
    url: pageUrl,
    provider: { '@type': 'Organization', name: site.name, url: siteUrl?.href },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${service.title} services`,
      itemListElement: service.features.map((f) => ({
        '@type': 'Offer',
        itemOffered: { '@type': 'Service', name: f.title, description: f.description },
      })),
    },
  };
}

/** Article JSON-LD for blog posts. */
export function articleSchema(
  post: { title: string; description: string; publishDate: Date; updatedDate?: Date; author: string },
  pageUrl: string,
  siteUrl: URL | undefined,
) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: post.title,
    description: post.description,
    datePublished: post.publishDate.toISOString(),
    dateModified: (post.updatedDate ?? post.publishDate).toISOString(),
    author: { '@type': 'Organization', name: post.author },
    publisher: {
      '@type': 'Organization',
      name: site.name,
      logo: siteUrl ? { '@type': 'ImageObject', url: new URL('/favicon.png', siteUrl).href } : undefined,
    },
    mainEntityOfPage: pageUrl,
    image: siteUrl ? new URL(site.defaultOgImage, siteUrl).href : undefined,
  };
}
