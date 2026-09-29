import { Metadata } from 'next';
import { getSeoMetadata } from '@/lib/seo';
import { IndustryPageStructure } from '@/components/industry/IndustryPageStructure';

const defaultProps = {
  title: 'WhatsApp for Ecommerce | Boost Sales & Reduce Cart Abandonment',
  description: 'Learn how to use WhatsApp click-to-chat links and QR codes to increase ecommerce conversions, recover abandoned carts, and provide instant support.',
  slug: '/whatsapp-for-ecommerce'
};

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata(defaultProps);
}

export default function EcommerceIndustryPage() {
  const content = {
    title: 'WhatsApp for Ecommerce & Retail',
    subtitle: 'Convert casual browsers into buyers and provide immediate post-purchase support.',
    explanation: 'Ecommerce businesses lose millions to cart abandonment and unanswered pre-sale questions. Integrating WhatsApp click-to-chat directly on your product pages and checkout flow provides a frictionless channel for customers to ask questions, verify sizing, and resolve payment issues in real-time.',
    useCases: [
      { title: "Abandoned Cart Recovery", description: "Send automated or manual WhatsApp messages to users who left items in their cart, offering a small discount to complete the purchase." },
      { title: "Pre-Sale Product Inquiries", description: "Add a 'Chat for Size Guide' button on product pages so customers can ask specific questions rather than guessing and returning the item." },
      { title: "Order Tracking Updates", description: "Use WhatsApp to send shipping confirmations and delivery updates directly to the customer's phone." },
      { title: "Post-Purchase Support", description: "Allow customers to initiate returns or report damaged goods instantly via WhatsApp, improving retention." }
    ],
    messageTemplates: [
      { name: "Product Question", template: "Hi, I am looking at [Product Name] and wanted to ask about the sizing. Can you help?" },
      { name: "Abandoned Cart Offer", template: "Hi [Name], we noticed you left [Product] in your cart. Here is a 10% discount code to complete your order: SAVE10" },
      { name: "Order Status", template: "Hi, could you please provide an update on my order #[OrderNumber]?" }
    ],
    qrUseCases: [
      { title: "Product Packaging", description: "Include a QR code on the box or insert that links directly to a setup video or warranty registration chat." },
      { title: "Physical Store Receipts", description: "Bridge your physical retail store to your online presence by putting a 'Scan to Reorder' QR code on paper receipts." }
    ],
    trackingExamples: [
      { scenario: "Influencer Marketing Links", benefit: "Give unique WhatsApp tracking links to different Instagram influencers to see exactly which affiliate drives the most direct chat inquiries." },
      { scenario: "Facebook Dynamic Ads", benefit: "Use trackable wa.me links in Facebook ads to measure the cost-per-lead (CPL) for WhatsApp conversations." }
    ],
    faq: [
      { question: "Can I integrate WhatsApp with Shopify or WooCommerce?", answer: "Yes, you can easily embed our generated WhatsApp buttons into any ecommerce CMS, or use the API for deeper integrations like automated order updates." },
      { question: "Is WhatsApp better than email for cart recovery?", answer: "WhatsApp generally boasts an open rate of over 90%, significantly higher than standard email, leading to much higher cart recovery rates." }
    ],
    relatedTools: [
      { name: 'WhatsApp Button Generator', url: '/whatsapp-button-generator' },
      { name: 'WhatsApp Campaign Tracker', url: '/whatsapp-campaign-tracker' }
    ],
    schema: {
      "@context": "https://schema.org",
      "@type": "WebPage",
      "name": "WhatsApp for Ecommerce",
      "description": "How ecommerce brands can use WhatsApp links to increase sales."
    }
  };

  return (
    <IndustryPageStructure content={content}>
       {/* Note: I'll use a generic placeholder or dynamic import if the component path differs. I will import the one from whatsapp-link-generator */}
       <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-200">
         <h3 className="text-xl font-bold mb-4 text-center text-gray-900">Create an Ecommerce Chat Link</h3>
         <div className="text-center text-gray-600 mb-6">Create a link for your store's support number.</div>
         <a href="/whatsapp-link-generator" className="block w-full bg-[#25D366] text-white text-center py-3 rounded-lg font-bold hover:bg-[#128C7E] transition">Open Link Generator</a>
       </div>
    </IndustryPageStructure>
  );
}
