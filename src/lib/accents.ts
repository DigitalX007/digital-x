/** Placeholder-artwork gradients, keyed by name so Markdown frontmatter stays simple. */
export const accents = {
  cyan: ['var(--color-cyan-brand)', 'var(--color-blue-deep)'],
  blue: ['var(--color-blue-brand)', 'var(--color-violet-brand)'],
  violet: ['var(--color-violet-brand)', 'var(--color-magenta-brand)'],
} as const;

export type Accent = keyof typeof accents;
export const accentNames = Object.keys(accents) as [Accent, ...Accent[]];
