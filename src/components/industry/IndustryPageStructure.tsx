import type { ReactNode } from 'react';
import Link from 'next/link';
import { AdPlace } from '@/components/ads/AdPlace';
import { AdsBetween } from '@/components/ads/AdsBetween';
import { ContentWithRails, ToolLayoutWithAds } from '@/components/layout/ToolLayoutWithAds';
import { overlap, PageHero } from '@/components/layout/PageHero';
import { FaqList } from '@/components/seo/FaqList';
import { JsonLd } from '@/components/seo/JsonLd';

interface IndustryPageStructureProps {
  content: {
    title: string;
    subtitle: string;
    explanation: string;
    useCases: { title: string; description: string }[];
    messageTemplates: { name: string; template: string }[];
    qrUseCases: { title: string; description: string }[];
    trackingExamples: { scenario: string; benefit: string }[];
    faq: { question: string; answer: string }[];
    relatedTools: { name: string; url: string }[];
    schema: object;
  };
  slug: string;
  children: ReactNode;
}

export function IndustryPageStructure({ content, slug, children }: IndustryPageStructureProps) {
  return (
    <div className="flex flex-col min-h-screen bg-canvas">
      <JsonLd data={content.schema} />
      
      <PageHero crumbs={[{ name: content.title, slug }]} title={content.title} intro={content.subtitle} roomBelow>
        <AdPlace name="above-tool" className="mt-8" />
      </PageHero>
      <div className={overlap}>
        <ToolLayoutWithAds>{children}</ToolLayoutWithAds>
      </div>

      <div className="px-4 py-14">
        <p className="mx-auto max-w-4xl rounded-3xl rounded-tl-md bg-brand-mist p-6 text-lg leading-relaxed text-brand-ink md:p-8 md:text-xl md:leading-relaxed">
          {content.explanation}
        </p>
        <AdPlace name="in-content" className="mt-12" />
      </div>

      {/* Structured Content */}
      <section className="bg-white px-4 py-16">
        <ContentWithRails ads={3}>
        <div className="max-w-4xl mx-auto space-y-16">
          <AdsBetween>
          
          {/* Use Cases */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">Industry Use Cases</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {content.useCases.map((uc, idx) => (
                <div key={idx} className="rounded-2xl bg-canvas p-6">
                  <h3 className="font-bold text-gray-900 mb-2">{uc.title}</h3>
                  <p className="text-gray-600 text-sm">{uc.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Message Templates */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">Ready-to-Use Message Templates</h2>
            <div className="space-y-4">
              {content.messageTemplates.map((tpl, idx) => (
                <div key={idx} className="flex rounded-2xl border border-gray-200 bg-white p-5 flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">{tpl.name}</h4>
                    <p className="text-gray-600 mt-2 inline-block rounded-2xl rounded-tl-sm bg-brand-mist px-4 py-2 text-gray-900">{tpl.template}</p>
                  </div>
                  <Link href={`/whatsapp-link-generator?text=${encodeURIComponent(tpl.template)}`} className="text-brand-deep font-semibold text-sm hover:underline whitespace-nowrap">
                    Use Template →
                  </Link>
                </div>
              ))}
            </div>
          </div>

          {/* QR Code Scenarios */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">Offline Marketing with QR Codes</h2>
            <ul className="space-y-4">
              {content.qrUseCases.map((qr, idx) => (
                <li key={idx} className="flex items-start">
                  <svg className="w-6 h-6 text-brand mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>
                  <div>
                    <strong className="text-gray-900 block">{qr.title}</strong>
                    <span className="text-gray-600 text-sm">{qr.description}</span>
                  </div>
                </li>
              ))}
            </ul>
          </div>

          {/* Tracking Examples */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">Campaign Tracking Strategies</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse">
                <thead>
                  <tr className="bg-gray-50 border-y border-gray-200">
                    <th className="py-3 px-4 font-semibold text-gray-900">Scenario</th>
                    <th className="py-3 px-4 font-semibold text-gray-900">Benefit of Tracking</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {content.trackingExamples.map((track, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="py-3 px-4 font-medium text-gray-900">{track.scenario}</td>
                      <td className="py-3 px-4 text-gray-600">{track.benefit}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* FAQ */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 tracking-tight">Frequently Asked Questions</h2>
            <FaqList items={content.faq} />
          </div>

          {/* Related Tools */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 tracking-tight">Related Tools</h2>
            <div className="flex flex-wrap gap-3">
              {content.relatedTools.map((tool, idx) => (
                <Link key={idx} href={tool.url} className="rounded-full border border-gray-200 bg-white px-5 py-2.5 text-brand-deep font-semibold hover:bg-green-50 transition-colors">
                  {tool.name}
                </Link>
              ))}
            </div>
          </div>
          </AdsBetween>
        </div>
        </ContentWithRails>
      </section>
    </div>
  );
}
