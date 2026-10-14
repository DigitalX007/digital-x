/*
 * FONTS: the one place to change typefaces.
 * Self-hosted via Fontsource (no third-party requests). To switch fonts:
 *   1. npm install @fontsource-variable/<name>
 *   2. Update the two imports, the two preload URLs and the family names below.
 * Headings use `heading`, everything else uses `body` (see src/styles/theme.css).
 */
import '@fontsource-variable/sora';
import '@fontsource-variable/dm-sans';
// Latin subsets are preloaded; they are the same files the @font-face rules use.
import headingLatin from '@fontsource-variable/sora/files/sora-latin-wght-normal.woff2?url';
import bodyLatin from '@fontsource-variable/dm-sans/files/dm-sans-latin-wght-normal.woff2?url';

export const fonts = {
  heading: "'Sora Variable'",
  body: "'DM Sans Variable'",
  preload: [headingLatin, bodyLatin],
};
