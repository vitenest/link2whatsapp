import { Metadata } from 'next';
import { getSeoMetadata, getPageContent } from '@/lib/seo';
import { SeoPageStructure } from '@/components/seo/SeoPageStructure';
import { ButtonGeneratorForm } from '@/components/button/ButtonGeneratorForm';

const defaultProps = {
  title: 'WhatsApp Button Generator: Free HTML Button Code',
  description: 'Design a WhatsApp button for your website and copy the HTML. Inline or floating, in your size and style. Works on WordPress, Shopify and Wix.',
  slug: '/whatsapp-button-generator'
};

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata(defaultProps);
}

export default async function WhatsAppButtonGeneratorPage() {
  const content = await getPageContent(defaultProps.slug, {
    h1: 'WhatsApp Button Generator',
    intro: 'Design a click to chat button for your website and copy the HTML. No coding needed.',
    directAnswer: 'A WhatsApp button is a styled HTML/CSS element placed on a website that contains a WhatsApp click-to-chat link. When users click the button, it instantly opens a WhatsApp chat with your business. This tool generates the exact code needed to embed a professional, responsive WhatsApp button into any platform like WordPress, Shopify, or custom HTML sites.',
    faq: [
      {
        question: "Do I need coding experience to add this button?",
        answer: "No. The generator creates a self-contained block of HTML and CSS. You simply copy and paste the code into your website builder or CMS."
      },
      {
        question: "Will the button work on mobile devices?",
        answer: "Yes, the generated buttons are fully responsive. On mobile, clicking the button will directly open the WhatsApp app. On desktop, it opens WhatsApp Web or the desktop application."
      },
      {
        question: "Can I use this for a floating chat widget?",
        answer: "Our tool can generate inline buttons (to place inside content) or floating buttons (which stay in the corner of the screen as the user scrolls)."
      }
    ]
  });

  const stepByStep = [
    "Enter the WhatsApp or WhatsApp Business phone number you want customers to contact.",
    "Customize the button text (e.g., 'Chat with us', 'Get Support').",
    "Select the button style, size and shape.",
    "Choose whether the button should be inline (static) or floating (fixed to the screen corner).",
    "Copy the code and paste it into your website's editor."
  ];

  const examples = [
    { term: "Inline Button", definition: "A standard button placed within the flow of your website text, often used near pricing or product descriptions." },
    { term: "Floating Widget", definition: "A button fixed to the bottom right corner of the screen that remains visible as the user scrolls." },
    { term: "Link with Message", definition: "A button that automatically pre-fills a specific message like 'I am interested in your services' when clicked." }
  ];

  const useCases = [
    { title: "E-commerce Stores", description: "Add a 'Chat for Size Guide' or 'Ask about this product' button to product pages to reduce cart abandonment." },
    { title: "Service Businesses", description: "Implement a floating WhatsApp widget so visitors can instantly request a quote or book an appointment." },
    { title: "Landing Pages", description: "Use highly visible WhatsApp buttons as the primary Call To Action (CTA) for lead generation campaigns." },
    { title: "Email Campaigns", description: "Use the HTML link style in a newsletter so readers can reply on WhatsApp. Send yourself a test first, because email apps differ." }
  ];

  const importantNotes = [
    "Ensure the phone number includes the correct country code without any special characters.",
    "When pasting the code into a CMS (like WordPress), make sure you are in the 'Custom HTML' or 'Text' editor mode, not the visual editor.",
    "Floating buttons may require placement in the footer or body-end section of your website to work correctly across all pages."
  ];

  const relatedTools = [
    { name: 'WhatsApp Link Generator', url: '/' },
    { name: 'WhatsApp QR Code Generator', url: '/whatsapp-qr-code-generator' },
    { name: 'WhatsApp Campaign Tracker', url: '/whatsapp-campaign-tracker' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-canvas">
      <SeoPageStructure 
        content={content} 
        howItWorks="The generator combines your phone number and pre-filled message to create an official wa.me link. It then wraps this link in customized, inline-styled HTML. This ensures that the button looks professional and functions perfectly on any website platform, completely independent of your site's existing CSS framework."
        stepByStep={stepByStep}
        examples={examples}
        useCases={useCases}
        importantNotes={importantNotes}
        relatedTools={relatedTools}
      >
        <div className="max-w-5xl mx-auto">
          <ButtonGeneratorForm initialMode="inline" />
        </div>
      </SeoPageStructure>
    </div>
  );
}
