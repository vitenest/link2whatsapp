import { Children, Fragment, isValidElement, type ReactNode } from 'react';
import Link from 'next/link';
import { AdPlace } from '@/components/ads/AdPlace';
import { ContentWithRails } from '@/components/layout/ToolLayoutWithAds';
import { PageHero } from '@/components/layout/PageHero';
import { JsonLd } from '@/components/seo/JsonLd';
import { GUIDES, GUIDES_UPDATED } from '@/lib/guides';
import { articleSchema } from '@/lib/schema';

/** Adds an ad before every heading of the article except the first. */
function withArticleAds(children: ReactNode) {
  const places = ['article-1', 'article-2', 'article-3'] as const;
  let headings = 0;
  return Children.toArray(children).map((child, i) => {
    const place = isValidElement(child) && child.type === 'h2' && headings++ > 0 ? places[(headings - 2) % places.length] : undefined;
    return (
      <Fragment key={i}>
        {place && <AdPlace name={place} className="py-6" />}
        {child}
      </Fragment>
    );
  });
}

interface GuidePageStructureProps {
  title: string;
  description: string;
  publishDate?: string;
  author?: string;
  slug: string;
  children: ReactNode;
  relatedTool: {
    name: string;
    url: string;
    description: string;
  };
}

export function GuidePageStructure({
  title,
  description,
  publishDate,
  author = "Link2WhatsApp Team",
  slug,
  children,
  relatedTool
}: GuidePageStructureProps) {
  
  return (
    <div className="min-h-screen bg-white">
      <JsonLd data={articleSchema({ title, description, slug, publishDate, updated: GUIDES_UPDATED })} />
      
      <PageHero crumbs={[{ name: 'Guides', slug: '/guides' }, { name: title, slug }]} title={title} intro={description}>
        <p className="mt-6 text-sm text-white/80">
          By {author}
          {' '}&middot; Updated <time dateTime={GUIDES_UPDATED}>{new Date(GUIDES_UPDATED).toLocaleDateString('en-US', { dateStyle: 'long', timeZone: 'UTC' })}</time>
        </p>
      </PageHero>

      <AdPlace name="above-tool" className="px-4 pt-10" />

      {/* Main Content Area */}
      <div className="py-10 px-4 sm:px-6 lg:px-8">
        <ContentWithRails ads={2}>
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Article Body */}
          <article className="min-w-0 prose-table:block prose-table:overflow-x-auto prose-code:break-words prose-code:before:content-none prose-code:after:content-none lg:col-span-8 prose prose-lg prose-green max-w-none prose-headings:text-gray-900 prose-a:text-brand-dark">
            {withArticleAds(children)}
            <AdPlace name="in-content" className="py-6" />
            <h2>More guides</h2>
            <ul>
              {GUIDES.filter((g) => !slug.endsWith(`/${g.slug}`)).slice(0, 5).map((g) => (
                <li key={g.slug}><Link href={`/guides/${g.slug}`}>{g.title}</Link></li>
              ))}
            </ul>
          </article>
          
          {/* Sidebar / CTA */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 space-y-6">
            <div className="rounded-3xl bg-brand-mist p-6">
              <div className="w-12 h-12 rounded-full bg-brand flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-brand-ink" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Do it now</h3>
              <p className="mb-6 text-brand-ink">
                {relatedTool.description}
              </p>
              <Link 
                href={relatedTool.url}
                className="block w-full bg-brand text-brand-ink text-center px-4 py-3 rounded-full font-bold hover:bg-brand-hover transition-colors"
              >
                Use {relatedTool.name}
              </Link>
            </div>
            <AdPlace name="article-side" />
            </div>
          </aside>

        </div>
        </ContentWithRails>
      </div>
    </div>
  );
}
