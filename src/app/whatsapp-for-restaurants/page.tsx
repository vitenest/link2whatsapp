import { Metadata } from 'next';
import { getSeoMetadata } from '@/lib/seo';
import { IndustryPageStructure } from '@/components/industry/IndustryPageStructure';

const defaultProps = {
  title: 'WhatsApp for Restaurants | Take Orders & Reservations',
  description: 'Discover how restaurants, cafes, and food delivery services use WhatsApp QR codes and links to take direct orders and manage table reservations without third-party fees.',
  slug: '/whatsapp-for-restaurants'
};

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata(defaultProps);
}

export default function RestaurantsIndustryPage() {
  const content = {
    title: 'WhatsApp for Restaurants & Food Delivery',
    subtitle: 'Bypass expensive delivery app commissions and take direct orders via WhatsApp.',
    explanation: 'Third-party delivery apps take massive commissions from restaurant profits. By utilizing WhatsApp QR codes on tables and click-to-chat links in your social media bios, restaurants can establish a direct line to customers for food ordering, reservations, and customer feedback.',
    useCases: [
      { title: "Direct Takeaway Orders", description: "Allow customers to send their order directly to your kitchen's WhatsApp number, bypassing platforms like UberEats or Deliveroo." },
      { title: "Table Reservations", description: "Use a WhatsApp link in your Instagram bio so patrons can instantly check availability and book a table for the evening." },
      { title: "Digital Menus", description: "Set up an auto-reply that sends a PDF menu or a link to your digital menu whenever a customer initiates a chat." },
      { title: "Customer Feedback", description: "Follow up after a meal to ask for a review or address any complaints privately before they end up on public review sites." }
    ],
    messageTemplates: [
      { name: "Takeaway Order", template: "Hi, I would like to place an order for pickup at [Time]. My order is: [Items]." },
      { name: "Table Reservation", template: "Hello, I'd like to book a table for [Number] people on [Date] at [Time]." },
      { name: "Menu Request", template: "Hi! Could you please send me your current menu?" }
    ],
    qrUseCases: [
      { title: "Tabletop QR Codes", description: "Place a QR code on every table. When scanned, it opens a chat with 'Table 5 needs assistance' or allows them to order." },
      { title: "Window Stickers", description: "Put a QR code on your restaurant's front door so people walking by after hours can scan it to view your menu or book for tomorrow." }
    ],
    trackingExamples: [
      { scenario: "Flyer Drops", benefit: "Print unique tracking QR codes on flyers distributed to different neighborhoods to see which area yields the highest scan-to-order rate." },
      { scenario: "Instagram vs TikTok", benefit: "Track which social media platform drives more direct reservation inquiries to your WhatsApp." }
    ],
    faq: [
      { question: "Can I accept payments through WhatsApp?", answer: "In some countries, native WhatsApp payments are available. Otherwise, you can easily send a payment link (like Stripe or Square) directly in the chat once the order is confirmed." },
      { question: "How do I handle multiple orders during rush hour?", answer: "For high-volume restaurants, you should use the WhatsApp Business API combined with a shared team inbox so multiple staff members can respond to orders simultaneously." }
    ],
    relatedTools: [
      { name: 'WhatsApp QR Code Generator', url: '/whatsapp-qr-code-generator' },
      { name: 'WhatsApp Message Generator', url: '/whatsapp-message-generator' }
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "WhatsApp for Restaurants",
      "description": "How restaurants can use WhatsApp for direct ordering and reservations."
    }
  };

  return (
    <IndustryPageStructure content={content}>
       <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
         <h3 className="text-xl font-bold mb-4 text-center text-gray-900">Create a Restaurant Reservation Link</h3>
         <div className="text-center text-gray-600 mb-6">Generate a link with a pre-filled reservation template.</div>
         <a href="/whatsapp-link-generator?text=Hello%2C%20I%27d%20like%20to%20book%20a%20table%20for..." className="block w-full bg-[#25D366] text-white text-center py-3 rounded-lg font-bold hover:bg-[#128C7E] transition">Open Link Generator</a>
       </div>
    </IndustryPageStructure>
  );
}
