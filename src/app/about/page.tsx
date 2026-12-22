import { JsonLd } from '@/components/seo/JsonLd';
import { pageSchema } from '@/lib/schema';
import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { AdPlace } from '@/components/ads/AdPlace';

export const metadata = pageMetadata({
  title: 'About Link2WhatsApp: Free, Independent WhatsApp Tools',
  description: 'Link2WhatsApp makes free tools for WhatsApp links, QR codes and website chat. See who runs it, what it offers and how it relates to WhatsApp.',
  slug: '/about',
});

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-canvas pt-10 pb-16 px-4 sm:px-6 lg:px-8">
      <JsonLd data={pageSchema({ type: 'AboutPage', name: 'About Link2WhatsApp', slug: '/about' })} />
      <AdPlace name="above-tool" className="pb-10" />
      <div className="max-w-3xl mx-auto bg-white rounded-3xl border border-gray-200 p-8 md:p-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-6">About Link2WhatsApp</h1>
        
        <div className="prose prose-lg prose-green text-gray-700 prose-headings:text-gray-900 prose-p:text-gray-700 prose-strong:text-gray-900 prose-li:text-gray-700">
          <p className="lead text-xl text-gray-600 mb-8">
            Link2WhatsApp provides independent, powerful tools for businesses, marketers, and individuals to create and manage WhatsApp links and related utilities.
          </p>
          
          <div className="bg-[#FEF2F2] border border-[#FCA5A5] rounded-lg p-6 mb-8 text-center shadow-sm">
            <h2 className="text-lg font-bold text-[#991B1B] m-0 mb-2">Important Disclaimer</h2>
            <p className="text-[#B91C1C] m-0 font-medium">
              Link2WhatsApp is an independent utility platform. <strong>Link2WhatsApp is not affiliated with, sponsored by, or endorsed by WhatsApp or Meta.</strong>
            </p>
          </div>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">Our Mission</h2>
          <p>
            In today's fast-paced digital economy, reducing friction between a business and its customers is paramount. We realized that while WhatsApp is the most popular messaging app in the world, generating proper click-to-chat links, tracking their performance, and managing offline QR codes remained unnecessarily complicated for many small business owners.
          </p>
          <p>
            Our mission is to simplify this process. We provide a suite of intuitive tools—from standard link generators to custom QR codes and campaign tracking—allowing businesses to seamlessly connect their online marketing and physical presence directly to their WhatsApp inbox.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-8 mb-4">What We Build</h2>
          <ul className="space-y-4 list-disc pl-5">
            <li><strong>Generators:</strong> Easy-to-use tools for generating <code>wa.me</code> links with pre-filled messages.</li>
            <li><strong>QR Codes:</strong> High-resolution QR codes made for print and physical marketing.</li>
            <li><strong>Website Widgets:</strong> floating HTML chat buttons that businesses can embed to increase conversions.</li>
            <li><strong>Analytics:</strong> Privacy-first tracking systems to help agencies and marketers measure the ROI of their click-to-WhatsApp ad campaigns.</li>
          </ul>

          <div className="mt-12 text-center">
            <Link href="/" className="inline-block bg-brand text-white font-bold py-3 px-8 rounded-lg hover:bg-brand-hover transition-colors">
              Try our tools for free
            </Link>
          </div>
        </div>
      </div>
      <AdPlace name="section-1" className="pt-10" />
    </div>
  );
}
