import React from 'react';
import Link from 'next/link';

interface GuidePageStructureProps {
  title: string;
  description: string;
  publishDate?: string;
  author?: string;
  schema?: any;
  children: React.ReactNode;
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
  schema,
  children,
  relatedTool
}: GuidePageStructureProps) {
  
  const defaultSchema = {
    "@context": "https://schema.org",
    "@type": "Article",
    "headline": title,
    "description": description,
    "author": {
      "@type": "Organization",
      "name": author
    },
    ...(publishDate && { "datePublished": publishDate })
  };

  const finalSchema = schema || defaultSchema;

  return (
    <div className="min-h-screen bg-white">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(finalSchema) }}
      />
      
      {/* Article Header */}
      <header className="bg-[#F7FAF8] pt-24 pb-16 px-4 sm:px-6 lg:px-8 border-b border-gray-200">
        <div className="max-w-3xl mx-auto">
          <Link href="/guides" className="inline-flex items-center text-[#128C7E] font-medium hover:underline mb-8">
            <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
            Back to Guides
          </Link>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-6">
            {description}
          </p>
          <div className="flex items-center text-sm text-gray-500 space-x-4">
            <div className="flex items-center">
              <div className="w-8 h-8 rounded-full bg-[#E8F8F0] text-[#128C7E] flex items-center justify-center font-bold mr-3">
                L2
              </div>
              <span>By {author}</span>
            </div>
            {publishDate && (
              <>
                <span>&bull;</span>
                <time dateTime={publishDate}>{publishDate}</time>
              </>
            )}
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Article Body */}
          <article className="lg:col-span-8 prose prose-lg prose-green max-w-none prose-headings:text-gray-900 prose-a:text-[#128C7E]">
            {children}
          </article>
          
          {/* Sidebar / CTA */}
          <aside className="lg:col-span-4">
            <div className="sticky top-24 bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <div className="w-12 h-12 bg-[#E8F8F0] rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[#25D366]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Ready to do this?</h3>
              <p className="text-gray-600 mb-6 text-sm">
                {relatedTool.description}
              </p>
              <Link 
                href={relatedTool.url}
                className="block w-full bg-[#25D366] text-white text-center px-4 py-3 rounded-lg font-bold hover:bg-[#128C7E] transition-colors"
              >
                Use {relatedTool.name}
              </Link>
            </div>
          </aside>

        </div>
      </main>
    </div>
  );
}
