import { Metadata } from 'next';
import { getSeoMetadata } from '@/lib/seo';
import { IndustryPageStructure } from '@/components/industry/IndustryPageStructure';

const defaultProps = {
  title: 'WhatsApp for Agencies & Marketers | Track Ad Conversions',
  description: 'How digital marketing agencies use WhatsApp tracking links to prove ROI, generate B2B leads, and manage client communications efficiently.',
  slug: '/whatsapp-for-agencies'
};

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata(defaultProps);
}

export default function AgenciesIndustryPage() {
  const content = {
    title: 'WhatsApp for Digital Agencies & Marketers',
    subtitle: 'Track Click-to-WhatsApp ad campaigns and prove exact ROI to your clients.',
    explanation: 'Agencies running Click-to-WhatsApp ads often struggle to prove ROI because standard wa.me links are a black box. By utilizing tracked campaign links, agencies can capture granular analytics (clicks, devices, geo-location) before the user enters WhatsApp, proving the exact value generated for the client.',
    useCases: [
      { title: "Facebook & Google Ad Tracking", description: "Replace standard destination URLs with tracking links to monitor the Click-Through Rate (CTR) of WhatsApp ad campaigns accurately." },
      { title: "B2B Client Onboarding", description: "Create a dedicated onboarding WhatsApp link for new agency clients to submit their initial requirements." },
      { title: "A/B Testing Creatives", description: "Use multiple tracking links attached to different ad creatives to see which copy drives the most WhatsApp conversations." },
      { title: "Client Reporting", description: "Export the click and scan analytics from your dashboard to include in your monthly client performance reports." }
    ],
    messageTemplates: [
      { name: "Ad Lead Inquiry", template: "Hi, I saw your ad on Facebook and I am interested in getting a quote for [Service]." },
      { name: "Consultation Booking", template: "Hello, I would like to schedule a free 15-minute marketing consultation." },
      { name: "B2B Support", template: "Hi [Account Manager], could we get an update on the upcoming campaign launch?" }
    ],
    qrUseCases: [
      { title: "Networking Events", description: "Put a QR code on your agency's business cards or conference booth to generate inbound leads immediately." },
      { title: "Physical Portfolios", description: "If you do print design, include a QR code on your physical portfolio that prospects can scan to request a quote." }
    ],
    trackingExamples: [
      { scenario: "Multi-Channel Attribution", benefit: "Create separate links for LinkedIn, Facebook, and Email newsletters to determine which channel produces the cheapest Cost Per Lead (CPL)." },
      { scenario: "Client Handover", benefit: "Track exactly how many leads your agency generated for a client's specific campaign, providing concrete numbers for billing." }
    ],
    faq: [
      { question: "Can I use custom domains for tracking links?", answer: "Yes, advanced tracking platforms often allow you to map a custom domain (e.g., chat.youragency.com) so the links match your agency branding." },
      { question: "Does the tracking pixel interfere with Meta's ad pixel?", answer: "No. The Meta pixel tracks the ad click on Facebook's end. Our tracker logs the click on our server before redirecting to WhatsApp. They work perfectly in tandem." }
    ],
    relatedTools: [
      { name: 'WhatsApp Campaign Tracker', url: '/whatsapp-campaign-tracker' },
      { name: 'WhatsApp Link Generator', url: '/whatsapp-link-generator' }
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "WhatsApp for Agencies",
      "description": "How digital marketing agencies use WhatsApp links to track conversions and prove ROI."
    }
  };

  return (
    <IndustryPageStructure content={content}>
       <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
         <h3 className="text-xl font-bold mb-4 text-center text-gray-900">Start Tracking Ad Campaigns</h3>
         <div className="text-center text-gray-600 mb-6">Create a trackable short link to use in your Facebook or Google Ads.</div>
         <a href="/whatsapp-campaign-tracker" className="block w-full bg-[#25D366] text-white text-center py-3 rounded-lg font-bold hover:bg-[#128C7E] transition">Go to Campaign Tracker</a>
       </div>
    </IndustryPageStructure>
  );
}
