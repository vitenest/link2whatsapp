import { JsonLd } from '@/components/seo/JsonLd';
import { pageSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { Fragment } from 'react';
import { AdPlace } from '@/components/ads/AdPlace';
import { ContentWithRails } from '@/components/layout/ToolLayoutWithAds';
import { PageHero } from '@/components/layout/PageHero';
import { GUIDES } from '@/lib/guides';

export const metadata = pageMetadata({
  title: 'WhatsApp Business Guides: Links, QR Codes & Tracking',
  description: 'Step-by-step WhatsApp guides for business: create links and QR codes, add chat to your website, write messages and track clicks.',
  slug: '/guides',
});


export default function GuidesIndexPage() {
  return (
    <div className="min-h-screen bg-canvas pb-24">
      <JsonLd data={pageSchema({ type: 'CollectionPage', name: 'WhatsApp Business guides', slug: '/guides', items: GUIDES.map((g) => ({ name: g.title, slug: `/guides/${g.slug}` })) })} />
      <PageHero
        crumbs={[{ name: 'Guides', slug: '/guides' }]}
        title="WhatsApp Business guides"
        intro="Tutorials on using WhatsApp links, QR codes and tracking to grow your business."
      />
      <div className="px-4 pt-10">
      <ContentWithRails>
        <AdPlace name="above-tool" className="mb-10" />

        {[0, 4, 8].map((start, i) => (
          <Fragment key={start}>
            {i > 0 && <AdPlace name={i === 1 ? 'section-1' : 'section-2'} className="pb-5" />}
            <div className="mb-5 grid grid-cols-1 gap-5 md:grid-cols-2">
              {GUIDES.slice(start, i === 2 ? undefined : start + 4).map((guide) => (
            <Link
              key={guide.slug}
              href={`/guides/${guide.slug}`}
              className="group rounded-3xl border border-gray-200 bg-white p-7 transition-colors hover:border-brand"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900 group-hover:text-brand-dark transition-colors pr-4">
                  {guide.title}
                </h2>
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-brand-soft transition-colors shrink-0">
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-brand" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {guide.description}
              </p>
            </Link>
              ))}
            </div>
          </Fragment>
        ))}
        <AdPlace name="section-3" className="mt-12" />
      </ContentWithRails>
      </div>
    </div>
  );
}
