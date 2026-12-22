import { OG_IMAGE, SITE_NAME, SITE_URL } from '@/lib/site';

type JsonLdObject = Record<string, unknown>;

const ORG_ID = `${SITE_URL}/#organization`;

export const siteSchema: JsonLdObject = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'Organization',
      '@id': ORG_ID,
      name: SITE_NAME,
      url: SITE_URL,
      logo: { '@type': 'ImageObject', url: `${SITE_URL}/icon.png`, width: 512, height: 512 },
      email: 'hello@vitenest.com',
      parentOrganization: { '@type': 'Organization', name: 'ViteNest', url: 'https://vitenest.com' },
    },
    {
      '@type': 'WebSite',
      '@id': `${SITE_URL}/#website`,
      name: SITE_NAME,
      alternateName: ['Link 2 WhatsApp', 'link2whatsapp.com'],
      url: SITE_URL,
      inLanguage: 'en',
      publisher: { '@id': ORG_ID },
    },
  ],
};

const plainText = (html: string) => html.replace(/<[^>]*>/g, '');

export function toolSchema(tool: { name: string; description: string; slug: string }): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebApplication',
    name: tool.name,
    description: plainText(tool.description),
    url: `${SITE_URL}${tool.slug}`,
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Any',
    browserRequirements: 'Requires JavaScript',
    isAccessibleForFree: true,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
    publisher: { '@id': ORG_ID },
  };
}

/** A page about the site or a list of its pages (tools, guides). */
export function pageSchema(page: {
  type: 'CollectionPage' | 'AboutPage';
  name: string;
  slug: string;
  items?: { name: string; slug: string }[];
}): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': page.type,
    name: page.name,
    url: `${SITE_URL}${page.slug}`,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': ORG_ID },
    ...(page.items && {
      mainEntity: {
        '@type': 'ItemList',
        itemListElement: page.items.map((item, i) => ({
          '@type': 'ListItem',
          position: i + 1,
          name: item.name,
          url: `${SITE_URL}${item.slug}`,
        })),
      },
    }),
  };
}

export function faqSchema(items: { question: string; answer: string }[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: { '@type': 'Answer', text: plainText(item.answer) },
    })),
  };
}

export function breadcrumbSchema(crumbs: { name: string; slug: string }[]): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [{ name: 'Home', slug: '' }, ...crumbs].map((crumb, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: crumb.name,
      item: `${SITE_URL}${crumb.slug}`,
    })),
  };
}

export function articleSchema(article: {
  title: string;
  description: string;
  slug: string;
  publishDate?: string;
  updated?: string;
}): JsonLdObject {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: article.title,
    description: article.description,
    mainEntityOfPage: `${SITE_URL}${article.slug}`,
    image: `${SITE_URL}${OG_IMAGE}`,
    author: { '@id': ORG_ID, '@type': 'Organization', name: SITE_NAME, url: SITE_URL },
    publisher: { '@id': ORG_ID },
    ...(article.publishDate && { datePublished: article.publishDate }),
    ...(article.updated && { dateModified: article.updated }),
    inLanguage: 'en',
    isPartOf: { '@id': `${SITE_URL}/#website` },
  };
}
