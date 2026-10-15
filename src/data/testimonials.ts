export interface Testimonial {
  quote: string;
  role: string;
  company: string;
  category: 'marketing' | 'technology';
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
  categoryLabels: { marketing: 'Marketing & Growth', technology: 'Technology & Development' },
};
