/** Placeholder-artwork gradients, keyed by name so Markdown frontmatter stays simple. */
export const accents = {
  cyan: ['var(--brand-1)', 'var(--brand-3)'],
  blue: ['var(--brand-2)', 'var(--brand-4)'],
  violet: ['var(--brand-4)', 'var(--brand-5)'],
} as const;

export type Accent = keyof typeof accents;
export const accentNames = Object.keys(accents) as [Accent, ...Accent[]];
