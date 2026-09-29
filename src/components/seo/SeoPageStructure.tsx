import React from 'react';
import { ToolLayoutWithAds } from '@/components/layout/ToolLayoutWithAds';
import { AdUnit } from '@/components/ads/AdUnit';

interface FaqItem {
  question: string;
  answer: string;
}

interface SeoPageStructureProps {
  content: {
    h1: string;
    pageTitle: string;
    introContent: string;
    directAnswer?: string;
    faq: FaqItem[] | null;
    schema: any | null;
  };
  children: React.ReactNode; // The actual interactive tool component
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
  // If no custom schema provided from DB, fallback to a standard SoftwareApplication schema for tools
  const defaultSchema = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    "name": content.pageTitle,
    "description": content.introContent.replace(/<[^>]*>?/gm, ''), // strip HTML
    "applicationCategory": "Utility",
    "operatingSystem": "All"
  };

  const schema = content.schema || defaultSchema;

  return (
    <div className="flex flex-col w-full bg-[#F7FAF8] min-h-screen">
      <div className="py-12 px-4 sm:px-6 w-full">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
        
        {/* Header Section */}
        <div className="text-center mb-8">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            {content.h1}
          </h1>
          <div 
            className="text-lg text-gray-600 max-w-2xl mx-auto leading-relaxed seo-intro-content"
            dangerouslySetInnerHTML={{ __html: content.introContent }}
          />
        </div>

        {/* Direct Answer optimized for AI/Snippets */}
        {content.directAnswer && (
          <div className="bg-blue-50 border border-blue-100 rounded-xl p-5 mb-10 max-w-3xl mx-auto">
            <p className="text-blue-900 font-medium text-lg m-0 leading-relaxed">
              {content.directAnswer}
            </p>
          </div>
        )}

        {/* Top Banner Ad before Tool */}
        <div className="mt-12 mb-8 flex justify-center w-full">
          <AdUnit type="top" />
        </div>

        {/* The Tool Itself with Side & Bottom Ads */}
        <div className="mb-16 w-full">
          <ToolLayoutWithAds>
            {children}
          </ToolLayoutWithAds>
        </div>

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
            <div className="mt-4 bg-white border border-gray-200 rounded-xl overflow-hidden">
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
            <h2 className="text-2xl font-bold text-gray-900 border-b pb-2">Important Notes & Privacy</h2>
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
            <div className="mt-6 space-y-6">
              {content.faq.map((item, idx) => (
                <div key={idx}>
                  <h3 className="text-lg font-semibold text-gray-900 mb-2">{item.question}</h3>
                  <p className="text-gray-700 m-0">{item.answer}</p>
                </div>
              ))}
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
                  <a href={tool.url} className="inline-flex items-center px-4 py-2 bg-white border border-gray-200 rounded-lg text-[#25D366] font-medium hover:bg-green-50 transition-colors no-underline">
                    {tool.name}
                  </a>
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
