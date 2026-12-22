import type { ReactNode } from 'react';
import Link from 'next/link';
import { ContentWithRails, ToolLayoutWithAds } from '@/components/layout/ToolLayoutWithAds';
import { AdPlace } from '@/components/ads/AdPlace';
import { AdsBetween } from '@/components/ads/AdsBetween';
import { overlap, PageHero } from '@/components/layout/PageHero';
import { FaqList } from '@/components/seo/FaqList';
import { JsonLd } from '@/components/seo/JsonLd';
import { toolSchema } from '@/lib/schema';

interface FaqItem {
  question: string;
  answer: string;
}

interface SeoPageStructureProps {
  content: {
    slug: string;
    h1: string;
    pageTitle: string;
    introContent: string;
    directAnswer?: string;
    faq: FaqItem[] | null;
    schema: object | null;
  };
  children: ReactNode; // The actual interactive tool component
  howItWorks?: string;
  stepByStep?: string[];
  examples?: { term: string; definition: string }[];
  useCases?: { title: string; description: string }[];
  importantNotes?: string[];
  relatedTools?: { name: string; url: string }[];
  /** Page-specific section shown first in the article. */
  extra?: ReactNode;
}

export function SeoPageStructure({ 
  content, 
  children, 
  howItWorks,
  stepByStep,
  examples,
  useCases, 
  importantNotes,
  relatedTools,
  extra,
}: SeoPageStructureProps) {
  const schema =
    content.schema ?? toolSchema({ name: content.pageTitle, description: content.introContent, slug: content.slug });

  return (
    <div className="flex flex-col w-full bg-canvas min-h-screen">
      <JsonLd data={schema} />
      <PageHero
        crumbs={[{ name: 'Tools', slug: '/tools' }, { name: content.h1, slug: content.slug }]}
        title={content.h1}
        intro={<div dangerouslySetInnerHTML={{ __html: content.introContent }} />}
        roomBelow
      >
        <AdPlace name="above-tool" className="mt-8" />
      </PageHero>
      <div id="tool" className={overlap}>
        <ToolLayoutWithAds>{children}</ToolLayoutWithAds>
      </div>

      <div className="w-full px-4 pb-16 pt-12">
        {content.directAnswer && (
          <div className="mx-auto mb-14 max-w-4xl rounded-3xl rounded-tl-md bg-brand-mist p-6 md:p-8">
            <p className="text-lg leading-relaxed text-brand-ink md:text-xl md:leading-relaxed">{content.directAnswer}</p>
          </div>
        )}
        {content.directAnswer && <AdPlace name="in-content" className="mb-14" />}

        {/* SEO Content Body */}
        <ContentWithRails ads={3}>
        <article className="prose prose-gray max-w-4xl mx-auto space-y-12">
        <AdsBetween>
        {extra}
        {/* How it works */}
        {howItWorks && (
          <section>
            <h2 className="m-0 text-3xl font-bold tracking-tight text-gray-900">How It Works</h2>
            <p className="text-gray-700 mt-4 leading-relaxed">{howItWorks}</p>
          </section>
        )}

        {/* Step by step */}
        {stepByStep && stepByStep.length > 0 && (
          <section>
            <h2 className="m-0 text-3xl font-bold tracking-tight text-gray-900">Step-by-Step Instructions</h2>
            <ol className="mt-4 space-y-2">
              {stepByStep.map((step, idx) => (
                <li key={idx} className="text-gray-700">{step}</li>
              ))}
            </ol>
          </section>
        )}
        
        {/* Examples (Description List / Table equivalent) */}
        {examples && examples.length > 0 && (
          <section>
            <h2 className="m-0 text-3xl font-bold tracking-tight text-gray-900">Examples</h2>
            <div className="mt-4 bg-white border border-gray-200 rounded-2xl overflow-x-auto">
              <table className="!m-0 w-full text-left text-sm">
                <thead className="bg-gray-50 border-b border-gray-200">
                  <tr>
                    <th className="px-4 py-3 font-semibold text-gray-700">Type</th>
                    <th className="px-4 py-3 font-semibold text-gray-700">Output Example</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {examples.map((ex, idx) => (
                    <tr key={idx} className="hover:bg-gray-50 transition-colors">
                      <td className="px-4 py-3 font-medium text-gray-900 whitespace-nowrap">{ex.term}</td>
                      <td className="px-4 py-3 text-gray-600 font-mono text-xs">{ex.definition}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}

        {/* Use Cases */}
        {useCases && useCases.length > 0 && (
          <section>
            <h2 className="m-0 text-3xl font-bold tracking-tight text-gray-900">Common Use Cases</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              {useCases.map((uc, idx) => (
                <div key={idx} className="rounded-2xl border border-gray-200 bg-white p-5">
                  <h3 className="font-bold text-gray-900 m-0 mb-1">{uc.title}</h3>
                  <p className="text-gray-600 m-0 text-sm">{uc.description}</p>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Important Notes */}
        {importantNotes && importantNotes.length > 0 && (
          <section>
            <h2 className="m-0 text-3xl font-bold tracking-tight text-gray-900">Good to know</h2>
            <ul className="mt-4 space-y-2 list-disc pl-5">
              {importantNotes.map((note, idx) => (
                <li key={idx} className="text-gray-700">{note}</li>
              ))}
            </ul>
          </section>
        )}

        {/* FAQ from DB */}
        {content.faq && content.faq.length > 0 && (
          <section>
            <h2 className="m-0 text-3xl font-bold tracking-tight text-gray-900">Frequently Asked Questions</h2>
            <div className="mt-6">
              <FaqList items={content.faq} />
            </div>
          </section>
        )}

        {/* Related Tools */}
        {relatedTools && relatedTools.length > 0 && (
          <section>
            <h2 className="m-0 text-3xl font-bold tracking-tight text-gray-900">Related Tools</h2>
            <ul className="mt-4 flex flex-wrap gap-3 list-none pl-0">
              {relatedTools.map((tool, idx) => (
                <li key={idx} className="m-0">
                  <Link href={tool.url} className="inline-flex items-center px-5 py-2.5 bg-white border border-gray-200 rounded-full text-brand-deep font-semibold hover:border-brand transition-colors no-underline">
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
        </AdsBetween>
      </article>
      </ContentWithRails>
      </div>
    </div>
  );
}
