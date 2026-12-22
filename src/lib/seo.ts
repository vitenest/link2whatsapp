import { cache } from 'react';
import type { Metadata } from 'next';
import { prisma } from '@/lib/prisma';
import { OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/site';

interface PageMetaInput {
  title: string;
  description: string;
  slug: string;
  type?: 'website' | 'article';
}

/** Title, description, canonical and social tags for a page with fixed copy. */
export function pageMetadata({ title, description, slug, type = 'website' }: PageMetaInput): Metadata {
  const url = `${SITE_URL}${slug}`;
  const images = [{ url: OG_IMAGE, width: 1200, height: 630, alt: `${SITE_NAME}: free WhatsApp tools` }];
  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, siteName: SITE_NAME, locale: 'en_US', type, images },
    twitter: { card: 'summary_large_image', title, description, images },
  };
}

/** Per-page overrides saved in the database. Read once per render. */
const getOverride = cache(async (slug: string) => {
  if (!process.env.DATABASE_URL) return null;
  try {
    return await prisma.pageSEO.findUnique({ where: { slug } });
  } catch {
    return null;
  }
});

export async function getSeoMetadata(defaults: PageMetaInput): Promise<Metadata> {
  const override = await getOverride(defaults.slug);
  const meta = pageMetadata({
    ...defaults,
    title: override?.metaTitle || defaults.title,
    description: override?.metaDescription || defaults.description,
  });
  if (!override) return meta;

  return {
    ...meta,
    alternates: { canonical: override.canonicalUrl || meta.alternates?.canonical },
    robots: override.noindex ? { index: false, follow: false } : undefined,
    openGraph: {
      ...meta.openGraph,
      title: override.ogTitle || override.metaTitle || defaults.title,
      description: override.ogDescription || override.metaDescription || defaults.description,
    },
  };
}

interface PageContentDefaults {
  h1: string;
  intro: string;
  directAnswer?: string;
  faq?: { question: string; answer: string }[];
}

function parseJson<T>(json: string | null | undefined, fallback: T): T {
  if (!json) return fallback;
  try {
    return JSON.parse(json);
  } catch {
    return fallback;
  }
}

/** On-page copy (H1, intro, FAQ, schema) with any database overrides applied. */
export async function getPageContent(slug: string, defaults: PageContentDefaults) {
  const override = await getOverride(slug);
  return {
    slug,
    h1: override?.h1 || defaults.h1,
    pageTitle: override?.pageTitle || defaults.h1,
    introContent: override?.introContent || defaults.intro,
    directAnswer: defaults.directAnswer,
    faq: parseJson(override?.faq, defaults.faq ?? null),
    schema: parseJson<object | null>(override?.schemaSettings, null),
  };
}
