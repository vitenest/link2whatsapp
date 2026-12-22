import { pageMetadata } from '@/lib/seo';
import Link from 'next/link';
import { AdUnit } from '@/components/ads/AdUnit';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';
import { FaqList } from '@/components/seo/FaqList';

export const metadata = pageMetadata({
  title: 'Frequently Asked Questions (FAQ) | Link2WhatsApp',
  description: 'Answers to the most common questions about using WhatsApp links, QR codes, and tracking features.',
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
      answer: "When you use our Campaign Tracker, we give you a short link. When a customer clicks it, they briefly pass through our server where we log their geographic location, device type, and the time, before instantly redirecting them to WhatsApp."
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
    <div className="min-h-screen bg-gray-50 pt-8 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="mx-auto mb-6 max-w-3xl">
        <Breadcrumbs crumbs={[{ name: 'FAQ', slug: '/faq' }]} />
      </div>
      <AdUnit type="top" className="mb-8" />
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">Frequently Asked Questions</h1>
        
        <FaqList items={faqs} />

        <div className="mt-12 p-6 bg-[#F7FAF8] rounded-xl text-center border border-gray-200">
          <h3 className="text-lg font-bold text-gray-900 mb-2">Still have questions?</h3>
          <p className="text-gray-600 mb-4">We're here to help. Reach out to our support team.</p>
          <Link href="/contact" className="inline-block bg-white text-[#128C7E] font-bold py-2 px-6 rounded-lg border border-[#128C7E] hover:bg-[#E8F8F0] transition-colors">
            Contact Us
          </Link>
        </div>
      </div>
    </div>
  );
}
