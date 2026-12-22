import type { MetadataRoute } from 'next';
import { SITE_URL } from '@/lib/site';

// "*" already covers every crawler. AI search bots are also named so the intent
// is explicit: they are welcome to read and cite the public pages.
const AI_SEARCH_BOTS = [
  'Google-Extended',
  'GPTBot',
  'OAI-SearchBot',
  'ChatGPT-User',
  'ClaudeBot',
  'Claude-SearchBot',
  'Claude-User',
  'PerplexityBot',
  'Perplexity-User',
  'Applebot-Extended',
  'CCBot',
];

export default function robots(): MetadataRoute.Robots {
  const rule = { allow: '/', disallow: ['/dashboard', '/api/', '/go/'] };
  return {
    rules: [
      { userAgent: '*', ...rule },
      { userAgent: AI_SEARCH_BOTS, ...rule },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
