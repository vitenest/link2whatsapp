import { Metadata } from 'next';
import { getSeoMetadata } from '@/lib/seo';
import { IndustryPageStructure } from '@/components/industry/IndustryPageStructure';

const defaultProps = {
  title: 'WhatsApp for Service Businesses | Quotes & Client Management',
  description: 'How plumbers, electricians, cleaners, and other service businesses use WhatsApp links to generate quotes, schedule jobs, and communicate with clients on the go.',
  slug: '/whatsapp-for-service-businesses'
};

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata(defaultProps);
}

export default function ServiceBusinessIndustryPage() {
  const content = {
    title: 'WhatsApp for Service Businesses',
    subtitle: 'Generate instant quotes and manage client jobs while on the road.',
    explanation: 'For plumbers, electricians, landscapers, and cleaners, time is money. Answering phone calls while on a job is difficult. WhatsApp click-to-chat links allow customers to send photos of their problems, request quotes, and schedule visits asynchronously, allowing you to manage your business efficiently from your phone.',
    useCases: [
      { title: "Instant Photo Quotes", description: "Allow clients to send photos of a broken pipe or electrical issue via WhatsApp so you can provide an accurate quote before arriving." },
      { title: "Scheduling & Dispatch", description: "Confirm appointment times and send automated 'I'm on my way' messages directly to the client's phone." },
      { title: "Invoice Delivery", description: "Send PDF invoices and payment links directly through WhatsApp once the job is completed." },
      { title: "Follow-up & Reviews", description: "Send a quick message 24 hours after the job to ensure everything is working and ask for a Google review." }
    ],
    messageTemplates: [
      { name: "Quote Request", template: "Hi, I need a quote for [Type of Service]. Can I send you some photos of the issue?" },
      { name: "Emergency Callout", template: "URGENT: I need emergency assistance at [Address]. How soon can someone arrive?" },
      { name: "Review Request (Post-Job)", template: "Hi [Name], thanks for choosing us! If you were happy with the service, we'd appreciate a quick review here: [Link]" }
    ],
    qrUseCases: [
      { title: "Service Vehicles", description: "Place a massive QR code on the side of your work van. Neighbors can scan it to request a quote while you're parked at a job." },
      { title: "Fridge Magnets / Stickers", description: "Leave a branded QR code sticker on the boiler or electrical panel you just fixed, so they know exactly who to contact next time." }
    ],
    trackingExamples: [
      { scenario: "Vehicle Wrapping ROI", benefit: "Use a specific QR code for your van wraps to measure exactly how many leads your vehicle generates per month." },
      { scenario: "Flyer Drops", benefit: "Track the conversion rate of neighborhood flyer drops by assigning a unique short link to that specific print run." }
    ],
    faq: [
      { question: "How can customers send me photos for a quote?", answer: "Once they click your WhatsApp link and start the chat, they can use WhatsApp's native camera or attachment feature to send high-res photos or videos of the issue." },
      { question: "Can I setup automatic replies if I am on a job?", answer: "Yes, using the WhatsApp Business app, you can set an auto-reply that says 'I am currently on a job but will review your message and reply within 1 hour.'" }
    ],
    relatedTools: [
      { name: 'WhatsApp QR Code Generator', url: '/whatsapp-qr-code-generator' },
      { name: 'WhatsApp Link Generator', url: '/whatsapp-link-generator' }
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "WhatsApp for Service Businesses",
      "description": "How service businesses like plumbers and electricians use WhatsApp for quotes and scheduling."
    }
  };

  return (
    <IndustryPageStructure content={content}>
       <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
         <h3 className="text-xl font-bold mb-4 text-center text-gray-900">Create a Service Quote Link</h3>
         <div className="text-center text-gray-600 mb-6">Generate a link so customers can request a quote instantly.</div>
         <a href="/whatsapp-link-generator?text=Hi%2C%20I%20need%20a%20quote%20for..." className="block w-full bg-[#25D366] text-white text-center py-3 rounded-lg font-bold hover:bg-[#128C7E] transition">Open Link Generator</a>
       </div>
    </IndustryPageStructure>
  );
}
