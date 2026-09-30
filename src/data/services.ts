import type { IconName } from '@/lib/icons';

export interface Service {
  slug: string;
  title: string;
  summary: string;
}

export interface ServiceCategory {
  id: 'marketing' | 'technology';
  title: string;
  tagline: string;
  description: string;
  icon: IconName;
  services: Service[];
}

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'marketing',
    title: 'Marketing & Growth',
    tagline: 'Reach the right people. Turn attention into revenue.',
    description:
      'Data-driven campaigns, search visibility and creative that compound over time, all measured against the numbers that matter to your business.',
    icon: 'trendingUp',
    services: [
      {
        slug: 'performance-marketing',
        title: 'Performance Marketing',
        summary: 'Paid search and social campaigns built around measurable return on ad spend.',
      },
      {
        slug: 'seo',
        title: 'SEO',
        summary: 'Technical, on-page and content SEO that earns sustainable organic growth.',
      },
      {
        slug: 'social-media-management',
        title: 'Social Media Management',
        summary: 'Consistent, on-brand channels that build community and drive action.',
      },
      {
        slug: 'content-creative',
        title: 'Content & Creative',
        summary: 'Copy, design and video that make your brand impossible to scroll past.',
      },
      {
        slug: 'pr-brand-visibility',
        title: 'PR & Brand Visibility',
        summary: 'Media, partnerships and positioning that grow trust and authority.',
      },
    ],
  },
  {
    id: 'technology',
    title: 'Technology & Development',
    tagline: 'Build fast, reliable products your customers love.',
    description:
      'Modern websites, apps and software engineered for performance, security and scale, designed to support growth rather than hold it back.',
    icon: 'code',
    services: [
      {
        slug: 'web-development',
        title: 'Web Development',
        summary: 'High-performance websites and web apps that convert visitors into customers.',
      },
      {
        slug: 'app-development',
        title: 'App Development',
        summary: 'iOS, Android and cross-platform apps with polished, intuitive experiences.',
      },
      {
        slug: 'saas-dashboards',
        title: 'SaaS & Dashboards',
        summary: 'Scalable SaaS platforms and dashboards that turn data into decisions.',
      },
      {
        slug: 'software-development',
        title: 'Software Development',
        summary: 'Custom software and integrations that automate work and remove bottlenecks.',
      },
    ],
  },
];
