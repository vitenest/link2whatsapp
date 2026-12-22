import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { AdUnit } from '@/components/ads/AdUnit';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { GUIDES } from '@/lib/guides';

export const metadata = pageMetadata({
  title: 'WhatsApp Marketing & Business Guides | Link2WhatsApp',
  description: 'In-depth guides on creating WhatsApp links, QR codes, adding chat widgets to websites, and tracking marketing campaigns.',
  slug: '/guides',
});


export default function GuidesIndexPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-8 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <Breadcrumbs crumbs={[{ name: 'Guides', slug: '/guides' }]} />
        <div className="text-center mt-8 mb-10">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            WhatsApp Business Guides
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive tutorials on using WhatsApp links, QR codes, and tracking to grow your business.
          </p>
        </div>

        <AdUnit type="top" className="mb-12" />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {GUIDES.map((guide) => (
            <Link 
              key={guide.slug} 
              href={`/guides/${guide.slug}`}
              className="group bg-white rounded-2xl p-8 border border-gray-200 shadow-sm hover:shadow-xl hover:border-[#DCF8C6] transition-all duration-300"
            >
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-bold text-gray-900 group-hover:text-[#128C7E] transition-colors pr-4">
                  {guide.title}
                </h2>
                <div className="w-10 h-10 rounded-full bg-gray-50 flex items-center justify-center group-hover:bg-[#E8F8F0] transition-colors shrink-0">
                  <svg className="w-5 h-5 text-gray-400 group-hover:text-[#25D366]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" /></svg>
                </div>
              </div>
              <p className="text-gray-600 leading-relaxed">
                {guide.description}
              </p>
            </Link>
          ))}
        </div>
        <AdUnit type="bottom" className="mt-12" />
      </div>
    </div>
  );
}
