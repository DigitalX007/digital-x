import type { CategoryId } from './services';

export interface Testimonial {
  quote: string;
  role: string;
  company: string;
  category: CategoryId;
  /** Shown on the home page */
  featured?: boolean;
}

/*
 * Real, attributable client quotes only (with the client's permission). While this list is
 * empty, the home testimonials section is hidden, /testimonials shows a neutral message and
 * is noindex, and the nav link is hidden. Example entry:
 *   {
 *     quote: 'What the client said, word for word.',
 *     role: 'Head of Marketing',
 *     company: 'Company name (or a description, if they prefer)',
 *     category: 'marketing',
 *     featured: true,
 *   },
 */
export const testimonials: Testimonial[] = [];

export const testimonialsPage = {
  categoryLabels: { marketing: 'Digital Marketing', technology: 'Development', creative: 'Creative & Content' } satisfies Record<CategoryId, string>,
};
