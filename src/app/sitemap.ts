import type { MetadataRoute } from 'next';
import { GUIDES } from '@/lib/guides';
import { INDUSTRIES, SITE_URL, TOOLS } from '@/lib/site';

// Change a date only when that group of pages really changes. Search engines
// ignore lastmod on sites where every page always claims to be new.
const TOOLS_UPDATED = '2026-12-22';
const CONTENT_UPDATED = '2026-12-22';
const LEGAL_UPDATED = '2026-09-29';

export default function sitemap(): MetadataRoute.Sitemap {
  const entry = (slug: string, lastModified: string) => ({ url: `${SITE_URL}${slug}`, lastModified });

  return [
    entry('', TOOLS_UPDATED),
    entry('/tools', TOOLS_UPDATED),
    ...TOOLS.map((t) => entry(t.slug, TOOLS_UPDATED)),
    entry('/whatsapp-country-codes', TOOLS_UPDATED),
    ...INDUSTRIES.map((i) => entry(i.slug, CONTENT_UPDATED)),
    entry('/guides', CONTENT_UPDATED),
    ...GUIDES.map((g) => entry(`/guides/${g.slug}`, CONTENT_UPDATED)),
    entry('/faq', CONTENT_UPDATED),
    entry('/about', CONTENT_UPDATED),
    ...['/contact', '/privacy', '/terms'].map((slug) => entry(slug, LEGAL_UPDATED)),
  ];
}
