import { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Frequently Asked Questions (FAQ) | Link2WhatsApp',
  description: 'Answers to the most common questions about using WhatsApp links, QR codes, and tracking features.',
};

export default function FAQPage() {
  const faqs = [
    {
      q: "What is a WhatsApp Link?",
      a: "A WhatsApp link (often using the wa.me domain) allows someone to open a chat with you on WhatsApp instantly, without needing to save your phone number to their contacts first. It's the fastest way for customers to reach you."
    },
    {
      q: "Are your tools free to use?",
      a: "Yes! Our core link generators, QR code generators, and button generators are completely free to use. We offer premium features for users who need advanced campaign tracking and analytics."
    },
    {
      q: "Is Link2WhatsApp officially affiliated with Meta?",
      a: "No. Link2WhatsApp is an independent utility platform built to help businesses use WhatsApp more effectively. We are not affiliated with, sponsored by, or endorsed by WhatsApp or Meta."
    },
    {
      q: "Do I need the WhatsApp Business App to use these links?",
      a: "No, click-to-chat links work perfectly with both standard personal WhatsApp accounts and the WhatsApp Business App. However, we highly recommend the Business App for its auto-reply features."
    },
    {
      q: "How does link tracking work?",
      a: "When you use our Campaign Tracker, we give you a short link. When a customer clicks it, they briefly pass through our server where we log their geographic location, device type, and the time, before instantly redirecting them to WhatsApp."
    },
    {
      q: "What happens if I make a typo in my phone number?",
      a: "If the phone number doesn't exist on WhatsApp, the user will see an error inside the WhatsApp app stating the number is invalid. Always test your links and QR codes before printing them or launching ads!"
    },
    {
      q: "Can I edit a QR code after it's been printed?",
      a: "If you used a standard static QR code, no. However, if you created an account and used our Dynamic QR Code tracking feature, you can log into your dashboard and change the destination phone number at any time without having to reprint the code."
    }
  ];

  return (
    <div className="min-h-screen bg-gray-50 pt-24 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-8 text-center">Frequently Asked Questions</h1>
        
        <div className="space-y-8">
          {faqs.map((faq, index) => (
            <div key={index} className="border-b border-gray-100 pb-6 last:border-0 last:pb-0">
              <h3 className="text-xl font-bold text-gray-900 mb-3">{faq.q}</h3>
              <p className="text-gray-600 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>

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
