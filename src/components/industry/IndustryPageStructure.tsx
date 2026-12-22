import type { ReactNode } from 'react';
import Link from 'next/link';
import { AdUnit } from '@/components/ads/AdUnit';
import { ToolLayoutWithAds } from '@/components/layout/ToolLayoutWithAds';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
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
    <div className="flex flex-col min-h-screen bg-gray-50">
      <JsonLd data={content.schema} />
      
      {/* Header */}
      <section className="bg-gradient-to-b from-[#E8F8F0] to-gray-50 pt-8 pb-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <Breadcrumbs crumbs={[{ name: content.title, slug }]} />
        </div>
        <div className="max-w-4xl mx-auto mt-6 text-center">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-6">
            {content.title}
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
            {content.subtitle}
          </p>
        </div>
      </section>

      {/* Explanation */}
      <section className="py-8 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto bg-brand-soft border border-brand/30 rounded-xl p-6">
          <p className="text-brand-ink font-medium text-lg m-0 leading-relaxed">
            {content.explanation}
          </p>
        </div>
      </section>

      {/* Main Generator Tool */}
      <AdUnit type="top" className="my-4" />
      <div className="py-8">
        <ToolLayoutWithAds>{children}</ToolLayoutWithAds>
      </div>

      {/* Structured Content */}
      <section className="py-12 px-4 bg-white border-t border-gray-200">
        <div className="max-w-4xl mx-auto space-y-16">
          
          {/* Use Cases */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-2">Industry Use Cases</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {content.useCases.map((uc, idx) => (
                <div key={idx} className="bg-gray-50 p-5 rounded-xl border border-gray-100">
                  <h3 className="font-bold text-gray-900 mb-2">{uc.title}</h3>
                  <p className="text-gray-600 text-sm">{uc.description}</p>
                </div>
              ))}
            </div>
          </div>

          {/* Message Templates */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-2">Ready-to-Use Message Templates</h2>
            <div className="space-y-4">
              {content.messageTemplates.map((tpl, idx) => (
                <div key={idx} className="bg-white border border-gray-200 rounded-lg p-4 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <h4 className="font-semibold text-gray-900 text-sm mb-1">{tpl.name}</h4>
                    <p className="text-gray-600 font-mono text-sm bg-gray-50 p-2 rounded">{tpl.template}</p>
                  </div>
                  <Link href={`/whatsapp-link-generator?text=${encodeURIComponent(tpl.template)}`} className="text-brand-deep font-semibold text-sm hover:underline whitespace-nowrap">
                    Use Template →
                  </Link>
                </div>
              ))}
            </div>
          </div>

          <AdUnit type="section" />

          {/* QR Code Scenarios */}
          <div>
            <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-2">Offline Marketing with QR Codes</h2>
            <ul className="space-y-4">
              {content.qrUseCases.map((qr, idx) => (
                <li key={idx} className="flex items-start">
                  <svg className="w-6 h-6 text-[#25D366] mr-3 flex-shrink-0 mt-0.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-2">Campaign Tracking Strategies</h2>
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
            <h2 className="text-3xl font-bold text-gray-900 mb-6 border-b pb-2">Frequently Asked Questions</h2>
            <FaqList items={content.faq} />
          </div>

          {/* Related Tools */}
          <div>
            <h2 className="text-2xl font-bold text-gray-900 mb-4 border-b pb-2">Related Tools</h2>
            <div className="flex flex-wrap gap-3">
              {content.relatedTools.map((tool, idx) => (
                <Link key={idx} href={tool.url} className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-lg text-brand-deep font-semibold hover:bg-green-50 transition-colors">
                  {tool.name}
                </Link>
              ))}
            </div>
          </div>
          
        </div>
      </section>
    </div>
  );
}
