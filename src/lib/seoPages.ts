import { INDUSTRIES, TOOLS } from '@/lib/site';

/** Pages whose Google title and description can be changed in the admin panel. */
export const SEO_PAGES = [
  { slug: '', name: 'Home page' },
  ...[...TOOLS, ...INDUSTRIES].map(({ slug, name }) => ({ slug: slug as string, name: name as string })),
];
