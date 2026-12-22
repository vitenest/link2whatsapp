import type { ReactNode } from 'react';
import Link from 'next/link';
import { ToolLayoutWithAds } from '@/components/layout/ToolLayoutWithAds';
import { AdUnit } from '@/components/ads/AdUnit';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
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
}

export function SeoPageStructure({ 
  content, 
  children, 
  howItWorks,
  stepByStep,
  examples,
  useCases, 
  importantNotes,
  relatedTools 
}: SeoPageStructureProps) {
  const schema =
    content.schema ?? toolSchema({ name: content.pageTitle, description: content.introContent, slug: content.slug });

  return (
    <div className="flex flex-col w-full bg-canvas min-h-screen">
      <div className="w-full bg-gradient-to-b from-brand-soft to-canvas pb-12 pt-8">
        <JsonLd data={schema} />

        <div className="mx-auto max-w-4xl px-4">
          <Breadcrumbs crumbs={[{ name: 'Tools', slug: '/tools' }, { name: content.h1, slug: content.slug }]} />
          <div className="mt-6 text-center">
            <h1 className="text-balance text-4xl font-extrabold tracking-tight text-gray-900 md:text-5xl">{content.h1}</h1>
            <div
              className="mx-auto mt-4 max-w-2xl text-pretty text-lg leading-relaxed text-gray-700"
              dangerouslySetInnerHTML={{ __html: content.introContent }}
            />
          </div>
        </div>

        <AdUnit type="top" className="my-8" />

        <div className="mt-8">
          <ToolLayoutWithAds>{children}</ToolLayoutWithAds>
        </div>
      </div>

      <div className="w-full px-4 pb-16 pt-12">
        {content.directAnswer && (
          <div className="mx-auto mb-12 max-w-4xl rounded-2xl border border-brand/30 bg-brand-soft p-6">
            <p className="text-lg leading-relaxed text-brand-ink">{content.directAnswer}</p>
          </div>
        )}

        {/* SEO Content Body */}
        <article className="prose prose-gray max-w-4xl mx-auto space-y-12">
        {/* How it works */}
        {howItWorks && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">How It Works</h2>
            <p className="text-gray-700 mt-4 leading-relaxed">{howItWorks}</p>
          </section>
        )}

        {/* Step by step */}
        {stepByStep && stepByStep.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Step-by-Step Instructions</h2>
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
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Examples</h2>
            <div className="mt-4 bg-white border border-gray-200 rounded-xl overflow-x-auto">
              <table className="w-full text-left text-sm m-0">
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

        <AdUnit type="section" />

        {/* Use Cases */}
        {useCases && useCases.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Common Use Cases</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-4">
              {useCases.map((uc, idx) => (
                <div key={idx} className="bg-gray-50 p-4 rounded-xl border border-gray-100">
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
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Good to know</h2>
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
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Frequently Asked Questions</h2>
            <div className="mt-6">
              <FaqList items={content.faq} />
            </div>
          </section>
        )}

        {/* Related Tools */}
        {relatedTools && relatedTools.length > 0 && (
          <section>
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Related Tools</h2>
            <ul className="mt-4 flex flex-wrap gap-3 list-none pl-0">
              {relatedTools.map((tool, idx) => (
                <li key={idx} className="m-0">
                  <Link href={tool.url} className="inline-flex items-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-brand-deep font-semibold hover:border-brand transition-colors no-underline">
                    {tool.name}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </article>
      </div>
    </div>
  );
}
