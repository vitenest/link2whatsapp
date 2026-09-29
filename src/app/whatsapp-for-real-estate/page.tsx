import { Metadata } from 'next';
import { getSeoMetadata } from '@/lib/seo';
import { IndustryPageStructure } from '@/components/industry/IndustryPageStructure';

const defaultProps = {
  title: 'WhatsApp for Real Estate | Lead Generation & Property Viewings',
  description: 'Learn how real estate agents use WhatsApp links and QR codes to generate property leads, schedule viewings, and close deals faster.',
  slug: '/whatsapp-for-real-estate'
};

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata(defaultProps);
}

export default function RealEstateIndustryPage() {
  const content = {
    title: 'WhatsApp for Real Estate Agents',
    subtitle: 'Generate high-quality property leads and schedule viewings instantly.',
    explanation: "Real estate moves fast, and email is often too slow. By using WhatsApp links on property listings and QR codes on physical 'For Sale' signs, agents can capture leads at the exact moment a buyer is interested, ensuring higher response rates and faster deal closures.",
    useCases: [
      { title: "Property Viewing Requests", description: "Place a WhatsApp button on your website's property listings so buyers can schedule a walkthrough with one click." },
      { title: "Brochure Delivery", description: "Allow prospects to message you to instantly receive a PDF brochure or virtual tour link for a specific property." },
      { title: "Status Updates", description: "Keep sellers updated on the status of their listing or feedback from recent viewings in a private, direct chat." },
      { title: "Lead Qualification", description: "Use automated or template responses to quickly ask buyers about their budget and preferred neighborhoods before a call." }
    ],
    messageTemplates: [
      { name: "Viewing Request", template: "Hi, I am interested in the property at [Address]. Is it available for a viewing this week?" },
      { name: "Brochure Request", template: "Hello, could you please send me the floor plans and brochure for the [Neighborhood] listing?" },
      { name: "Agent Follow-up", template: "Hi [Name], thanks for viewing [Address] today. Let me know if you have any questions or would like to make an offer!" }
    ],
    qrUseCases: [
      { title: "Yard Signs", description: "Place a large QR code on 'For Sale' signs. Drive-by prospects can scan it to instantly text you about the price without getting out of their car." },
      { title: "Open House Flyers", description: "Add a QR code to print materials so attendees can easily save your contact info and ask follow-up questions." }
    ],
    trackingExamples: [
      { scenario: "Sign Rider Analytics", benefit: "Use a different tracking QR code for every property sign to see exactly which neighborhood generates the most foot/car traffic scans." },
      { scenario: "Property Portals", benefit: "Use specific tracking links on Zillow vs Realtor.com to see which platform provides the most qualified direct leads." }
    ],
    faq: [
      { question: "Should I use my personal number for real estate?", answer: "It is highly recommended to use the WhatsApp Business app with a dedicated business number to keep personal and client communications separate, and to utilize features like auto-replies." },
      { question: "How do I manage leads from multiple properties?", answer: "You can pre-fill the WhatsApp message with the property address (e.g., 'I am interested in 123 Main St'). This way, you immediately know which property the lead is asking about when they message you." }
    ],
    relatedTools: [
      { name: 'WhatsApp QR Code Generator', url: '/whatsapp-qr-code-generator' },
      { name: 'WhatsApp Button Generator', url: '/whatsapp-button-generator' }
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "WhatsApp for Real Estate",
      "description": "How real estate agents can use WhatsApp links and QR codes to generate leads."
    }
  };

  return (
    <IndustryPageStructure content={content}>
       <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
         <h3 className="text-xl font-bold mb-4 text-center text-gray-900">Create a Property Lead Link</h3>
         <div className="text-center text-gray-600 mb-6">Generate a link with a pre-filled property address template.</div>
         <a href="/whatsapp-link-generator?text=Hi%2C%20I%20am%20interested%20in%20your%20property%20listing%20at..." className="block w-full bg-[#25D366] text-white text-center py-3 rounded-lg font-bold hover:bg-[#128C7E] transition">Open Link Generator</a>
       </div>
    </IndustryPageStructure>
  );
}
