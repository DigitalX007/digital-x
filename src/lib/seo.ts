import { site } from '@/data/site';
import { serviceCategories } from '@/data/services';

/** Stable ids so pages can reference the same Organization / WebSite node. */
const orgId = (url?: string) => (url ? `${url}#organization` : undefined);
const siteId = (url?: string) => (url ? `${url}#website` : undefined);

/** Organization JSON-LD for the home page. */
export function organizationSchema(siteUrl: URL | undefined) {
  const url = siteUrl?.href;
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId(url),
    name: site.name,
    description: site.description,
    url,
    logo: url ? { '@type': 'ImageObject', url: new URL('/favicon.png', url).href } : undefined,
    image: url ? new URL(site.defaultOgImage, url).href : undefined,
    knowsAbout: serviceCategories.flatMap((c) => c.services.map((s) => s.title)),
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: `${site.name} services`,
      itemListElement: serviceCategories.map((c) => ({
        '@type': 'OfferCatalog',
        name: c.title,
        itemListElement: c.services.map((s) => ({
          '@type': 'Offer',
          itemOffered: { '@type': 'Service', name: s.title, url: url ? new URL(`/services/${s.slug}`, url).href : undefined },
        })),
      })),
    },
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
    '@id': siteId(siteUrl?.href),
    name: site.name,
    url: siteUrl?.href,
    description: site.description,
    inLanguage: site.locale,
    publisher: { '@id': orgId(siteUrl?.href) },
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
    provider: { '@type': 'Organization', '@id': orgId(siteUrl?.href), name: site.name, url: siteUrl?.href },
    areaServed: 'Worldwide',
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

/** WebPage JSON-LD (AboutPage, ContactPage, CollectionPage…) tied to the site and organization. */
export function webPageSchema(
  type: 'WebPage' | 'AboutPage' | 'ContactPage' | 'CollectionPage',
  page: { title: string; description: string },
  pageUrl: string,
  siteUrl: URL | undefined,
) {
  return {
    '@context': 'https://schema.org',
    '@type': type,
    name: page.title,
    description: page.description,
    url: pageUrl,
    inLanguage: site.locale,
    isPartOf: { '@id': siteId(siteUrl?.href) },
    about: { '@id': orgId(siteUrl?.href) },
  };
}

/** FAQPage JSON-LD for a list of questions and answers. */
export function faqSchema(faqs: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((f) => ({
      '@type': 'Question',
      name: f.question,
      acceptedAnswer: { '@type': 'Answer', text: f.answer },
    })),
  };
}

/** ItemList of every service, for the Services page. */
export function servicesListSchema(siteUrl: URL | undefined) {
  const services = serviceCategories.flatMap((c) => c.services);
  return itemListSchema(
    `${site.name} services`,
    services.map((s) => ({ name: s.title, href: `/services/${s.slug}` })),
    siteUrl,
  );
}

/** ItemList JSON-LD for a hub page (portfolio, case studies, services). */
export function itemListSchema(name: string, items: { name: string; href: string }[], siteUrl: URL | undefined) {
  return {
    '@context': 'https://schema.org',
    '@type': 'ItemList',
    name,
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      url: siteUrl ? new URL(item.href, siteUrl).href : item.href,
    })),
  };
}

/** Meta description: the text plus a suffix, unless that would pass 160 characters. */
export function metaDescription(text: string, suffix: string) {
  const withSuffix = `${text} ${suffix}`;
  return withSuffix.length <= 160 ? withSuffix : text;
}
