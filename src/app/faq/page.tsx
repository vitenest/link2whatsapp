import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { CONTACT_URL } from '@/lib/site';
import { AdPlace } from '@/components/ads/AdPlace';
import { ContentWithRails } from '@/components/layout/ToolLayoutWithAds';
import { PageHero } from '@/components/layout/PageHero';
import { FaqList } from '@/components/seo/FaqList';

export const metadata = pageMetadata({
  title: 'WhatsApp Links and QR Codes FAQ | Link2WhatsApp',
  description: 'Short answers about WhatsApp links, QR codes, chat widgets, pricing and click tracking, including why a link may not open a chat.',
  slug: '/faq',
});

export default function FAQPage() {
  const faqs = [
    {
      question: "What is a WhatsApp Link?",
      answer: "A WhatsApp link (often using the wa.me domain) allows someone to open a chat with you on WhatsApp instantly, without needing to save your phone number to their contacts first. It's the fastest way for customers to reach you."
    },
    {
      question: "Are your tools free to use?",
      answer: "Yes! Our core link generators, QR code generators, and button generators are completely free to use. Click tracking and analytics are also free, with an account."
    },
    {
      question: "Is Link2WhatsApp officially affiliated with Meta?",
      answer: "No. Link2WhatsApp is an independent utility platform built to help businesses use WhatsApp more effectively. We are not affiliated with, sponsored by, or endorsed by WhatsApp or Meta."
    },
    {
      question: "Do I need the WhatsApp Business App to use these links?",
      answer: "No, click-to-chat links work perfectly with both standard personal WhatsApp accounts and the WhatsApp Business App. However, we highly recommend the Business App for its auto-reply features."
    },
    {
      question: "How does link tracking work?",
      answer: "When you use our Campaign Tracker, we give you a short link. When a customer clicks it, they briefly pass through our server where we log the time, device type, source and, where available, the country, before instantly redirecting them to WhatsApp."
    },
    {
      question: "What happens if I make a typo in my phone number?",
      answer: "If the phone number doesn't exist on WhatsApp, the user will see an error inside the WhatsApp app stating the number is invalid. Always test your links and QR codes before printing them or launching ads!"
    },
    {
      question: "Can I edit a QR code after it's been printed?",
      answer: "No. The number and message are part of the code, so make a new code if they change. Test every code with your phone before you print it."
    }
  ];

  return (
    <div className="min-h-screen bg-canvas pb-16">
      <PageHero crumbs={[{ name: 'FAQ', slug: '/faq' }]} title="Frequently asked questions" intro="Short answers about links, QR codes and tracking." />
      <AdPlace name="above-tool" className="px-4 pt-10" />
      <div className="px-4 pt-10">
      <ContentWithRails>
      <div className="mx-auto max-w-3xl">
        <FaqList items={faqs} />
        <AdPlace name="section-1" className="pt-10" />

        <div className="mt-12 rounded-3xl bg-brand-mist p-8 text-center">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Still have questions?</h3>
          <p className="text-gray-600 mb-4">We're here to help. Reach out to our support team.</p>
          <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className="inline-block bg-white text-brand-dark font-bold py-2.5 px-6 rounded-full border border-brand-dark hover:bg-brand-soft transition-colors">
            Contact Us
          </a>
        </div>
      </div>
      </ContentWithRails>
      </div>
    </div>
  );
}
