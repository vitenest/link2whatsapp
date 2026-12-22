import type { ReactNode } from 'react';
import Link from 'next/link';
import { AdUnit } from '@/components/ads/AdUnit';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { JsonLd } from '@/components/seo/JsonLd';
import { GUIDES } from '@/lib/guides';
import { articleSchema } from '@/lib/schema';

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
      <JsonLd data={articleSchema({ title, description, slug, publishDate })} />
      
      {/* Article Header */}
      <header className="bg-[#F7FAF8] pt-8 pb-10 px-4 sm:px-6 lg:px-8 border-b border-gray-200">
        <div className="max-w-3xl mx-auto">
          <div className="mb-8">
            <Breadcrumbs crumbs={[{ name: 'Guides', slug: '/guides' }, { name: title, slug }]} />
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-6 leading-tight">
            {title}
          </h1>
          <p className="text-xl text-gray-600 leading-relaxed mb-6">
            {description}
          </p>
          <div className="flex items-center text-sm text-gray-600 space-x-4">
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

      <AdUnit type="top" className="pt-10" />

      {/* Main Content Area */}
      <div className="py-10 px-4 sm:px-6 lg:px-8">
        <div className="max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Article Body */}
          <article className="min-w-0 prose-table:block prose-table:overflow-x-auto prose-code:break-words lg:col-span-8 prose prose-lg prose-green max-w-none prose-headings:text-gray-900 prose-a:text-[#128C7E]">
            {children}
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
            <div className="bg-white border border-gray-200 rounded-2xl p-6 shadow-sm">
              <div className="w-12 h-12 bg-[#E8F8F0] rounded-xl flex items-center justify-center mb-4">
                <svg className="w-6 h-6 text-[#25D366]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" /></svg>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">Do it now</h3>
              <p className="text-gray-600 mb-6 text-sm">
                {relatedTool.description}
              </p>
              <Link 
                href={relatedTool.url}
                className="block w-full bg-brand text-brand-ink text-center px-4 py-3 rounded-lg font-bold hover:bg-brand-deep hover:text-white transition-colors"
              >
                Use {relatedTool.name}
              </Link>
            </div>
            <div className="hidden xl:block">
              <AdUnit type="right" />
            </div>
            </div>
          </aside>

        </div>
      </div>
      <AdUnit type="bottom" className="pb-16" />
    </div>
  );
}
