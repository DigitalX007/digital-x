export type Theme = 'dark' | 'light';

export const THEME_STORAGE_KEY = 'dx-theme';
export const DEFAULT_THEME: Theme = 'dark';

/** Set <meta name="theme-color"> (browser UI color) from the current --bg token. */
export function syncThemeColor() {
  const meta = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  const bg = getComputedStyle(document.documentElement).getPropertyValue('--bg').trim();
  if (meta && bg) meta.content = bg;
}
