import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'WhatsApp Marketing & Business Guides | Link2WhatsApp',
  description: 'In-depth guides on creating WhatsApp links, QR codes, adding chat widgets to websites, and tracking marketing campaigns.',
};

const guides = [
  {
    title: 'How to Create a WhatsApp Link',
    slug: 'how-to-create-a-whatsapp-link',
    description: 'Learn the official wa.me format and how to manually construct click-to-chat links for any phone number.',
  },
  {
    title: 'How to Create a WhatsApp Link With a Message',
    slug: 'how-to-create-a-whatsapp-link-with-a-message',
    description: 'A step-by-step tutorial on URL encoding text so your customers can send pre-filled messages instantly.',
  },
  {
    title: 'How to Create a WhatsApp QR Code',
    slug: 'how-to-create-a-whatsapp-qr-code',
    description: 'Bridge the offline-to-online gap by generating high-resolution, scannable QR codes for your business.',
  },
  {
    title: 'How to Add WhatsApp to a Website',
    slug: 'how-to-add-whatsapp-to-a-website',
    description: 'The definitive guide to embedding WhatsApp on your CMS (WordPress, Shopify, Wix) using links and buttons.',
  },
  {
    title: 'How to Add a WhatsApp Chat Button',
    slug: 'how-to-add-a-whatsapp-chat-button',
    description: 'Design and embed responsive HTML/CSS WhatsApp buttons seamlessly into your website layout.',
  },
  {
    title: 'How to Add WhatsApp Live Chat to a Website',
    slug: 'how-to-add-whatsapp-live-chat-to-a-website',
    description: 'Install floating chat widgets to drastically increase your website conversion and lead generation rates.',
  },
  {
    title: 'How to Track WhatsApp Link Clicks',
    slug: 'how-to-track-whatsapp-link-clicks',
    description: 'Move beyond standard links. Learn how to track clicks, devices, and geographic data for your campaigns.',
  },
  {
    title: 'How to Track WhatsApp QR Scans',
    slug: 'how-to-track-whatsapp-qr-scans',
    description: 'Set up dynamic tracking URLs behind your QR codes to measure the ROI of your print marketing materials.',
  },
  {
    title: 'How to Create WhatsApp Links for Business',
    slug: 'how-to-create-whatsapp-links-for-business',
    description: 'Best practices for using click-to-chat links with the WhatsApp Business app and automated replies.',
  },
  {
    title: 'How to Use WhatsApp Links for Marketing',
    slug: 'how-to-use-whatsapp-links-for-marketing',
    description: 'Advanced strategies for Facebook Ads, Instagram bios, and influencer tracking using WhatsApp links.',
  }
];

export default function GuidesIndexPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-20 pb-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-extrabold text-gray-900 tracking-tight mb-4">
            WhatsApp Business Guides
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Comprehensive tutorials on using WhatsApp links, QR codes, and tracking to grow your business.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 gap-8">
          {guides.map((guide) => (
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
      </div>
    </div>
  );
}
