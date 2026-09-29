import { Metadata } from 'next';
import { getSeoMetadata } from '@/lib/seo';
import { IndustryPageStructure } from '@/components/industry/IndustryPageStructure';

const defaultProps = {
  title: 'WhatsApp for Local Businesses | Customer Support & Sales',
  description: 'Discover how local retail shops, salons, and clinics use WhatsApp links to handle customer inquiries, take bookings, and build local loyalty.',
  slug: '/whatsapp-for-local-businesses'
};

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata(defaultProps);
}

export default function LocalBusinessIndustryPage() {
  const content = {
    title: 'WhatsApp for Local Businesses',
    subtitle: 'Manage local customer inquiries, appointments, and support from one app.',
    explanation: 'Local businesses—like salons, clinics, retail shops, and gyms—thrive on personal relationships. WhatsApp provides an intimate, direct channel for local customers to ask about opening hours, check product stock, or book appointments without calling during busy periods.',
    useCases: [
      { title: "Appointment Booking", description: "Allow clients to book haircuts, dental checkups, or personal training sessions directly via a WhatsApp chat." },
      { title: "Stock Checks", description: "Let local shoppers ask if a specific item is in stock before they drive down to your retail store." },
      { title: "Google Business Profile", description: "Add your WhatsApp link to your Google My Business profile so users searching on Maps can message you instantly." },
      { title: "Customer Loyalty", description: "Send special discount codes or event invitations to your local customer broadcast lists." }
    ],
    messageTemplates: [
      { name: "Appointment Request", template: "Hi, I would like to book an appointment for [Service] on [Date/Time]." },
      { name: "Stock Inquiry", template: "Hello, do you currently have [Product Name] in stock at your store?" },
      { name: "Opening Hours", template: "Hi, what are your opening hours for this weekend?" }
    ],
    qrUseCases: [
      { title: "Storefront Window", description: "Display a QR code on your shop door saying 'Message us anytime' so customers can reach you even when the shop is closed." },
      { title: "Checkout Counter", description: "Place a QR code at the till so customers can easily save your number for future support or bookings." }
    ],
    trackingExamples: [
      { scenario: "Local Print Ads", benefit: "Track exactly how many leads were generated from a local newspaper or magazine ad by using a custom short link." },
      { scenario: "Google Maps vs Website", benefit: "Use different links for your Google Business Profile and your Website to see which drives more local traffic to your inbox." }
    ],
    faq: [
      { question: "Is WhatsApp better than phone calls for my shop?", answer: "Yes, asynchronous messaging allows you to handle multiple customer inquiries simultaneously, whereas a phone call ties up a staff member completely." },
      { question: "How do I set business hours on WhatsApp?", answer: "Using the free WhatsApp Business app, you can set your operating hours and configure an automated 'Away Message' that triggers when customers message you outside of those times." }
    ],
    relatedTools: [
      { name: 'WhatsApp Button Generator', url: '/whatsapp-button-generator' },
      { name: 'WhatsApp Link Generator', url: '/whatsapp-link-generator' }
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "WhatsApp for Local Businesses",
      "description": "How local shops, salons, and clinics can use WhatsApp for customer support and bookings."
    }
  };

  return (
    <IndustryPageStructure content={content}>
       <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
         <h3 className="text-xl font-bold mb-4 text-center text-gray-900">Create a Local Business Link</h3>
         <div className="text-center text-gray-600 mb-6">Generate a link for your Google My Business profile or website.</div>
         <a href="/whatsapp-link-generator" className="block w-full bg-[#25D366] text-white text-center py-3 rounded-lg font-bold hover:bg-[#128C7E] transition">Open Link Generator</a>
       </div>
    </IndustryPageStructure>
  );
}
