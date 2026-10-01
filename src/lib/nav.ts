/**
 * Public URL path for the current page. With `build.format: 'file'`, prerendered pages see
 * pathnames like `/services/seo.html` or `/index.html`; the site serves them as `/services/seo`.
 */
export function cleanPath(pathname: string): string {
  const path = pathname.replace(/\/index\.html$/, '/').replace(/\.html$/, '').replace(/\/+$/, '');
  return path || '/';
}

/** True when `href` is the current page, or a parent section of it. */
export function isActive(href: string, pathname: string): boolean {
  const path = pathname.replace(/\/+$/, '') || '/';
  if (href === '/') return path === '/';
  return path === href || path.startsWith(`${href}/`);
}
