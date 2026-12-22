import { Metadata } from 'next';
import { getSeoMetadata, getPageContent } from '@/lib/seo';
import { SeoPageStructure } from '@/components/seo/SeoPageStructure';
import { WidgetGeneratorForm } from '@/components/widget/WidgetGeneratorForm';

const defaultProps = {
  title: 'Free WhatsApp Chat Widget for Websites (Copy Code)',
  description: 'Add a free WhatsApp chat widget to your website. Set the greeting, text and position, then copy the code for HTML, WordPress, Shopify or React.',
  slug: '/whatsapp-live-chat-widget'
};

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata(defaultProps);
}

export default async function WhatsAppLiveChatWidgetPage() {
  const content = await getPageContent(defaultProps.slug, {
    h1: 'WhatsApp chat widget for your website',
    intro: 'Add a floating WhatsApp chat button to your website. Visitors can click the button to instantly message your business on WhatsApp.',
    directAnswer: 'A WhatsApp live chat widget is a small floating button that appears on your website (usually in the bottom right corner). When a visitor clicks it, WhatsApp opens with a chat to your number, and their message arrives in the WhatsApp app you already use. You need no live chat software and no monthly plan.',
    faq: [
      {
        question: "Is the WhatsApp chat widget free?",
        answer: "Yes, generating and installing the basic WhatsApp chat widget is completely free. It relies on standard WhatsApp web integration."
      },
      {
        question: "Do I need coding skills to install it?",
        answer: "No, you just need to copy the generated HTML snippet and paste it before the closing </body> tag of your website. It works on WordPress, Shopify, Wix, and custom HTML sites."
      },
      {
        question: "Can I customize the widget's appearance?",
        answer: "Yes, you can customize the position (left or right), the button style (icon only or icon with text), and the pre-filled message."
      }
    ]
  });

  const stepByStep = [
    "Enter your full WhatsApp or WhatsApp Business number including the country code.",
    "(Optional) Add a pre-filled message that customers will send upon clicking.",
    "Customize the widget's appearance, position, and greeting text.",
    "Press Generate Code, then copy the code for your platform.",
    "Paste the code into your website's footer or before the closing </body> tag."
  ];

  const examples = [
    { term: "Floating Icon", definition: "A small circular WhatsApp logo that floats in the corner of your website." },
    { term: "Icon + Text", definition: "A larger button that includes the WhatsApp logo and a call-to-action text like 'Chat with us'." },
    { term: "Greeting Bubble", definition: "A tooltip-like bubble that appears above the button to encourage visitors to start a chat." }
  ];

  const useCases = [
    { title: "Customer Support", description: "Allow customers to ask questions or report issues directly from your website." },
    { title: "Sales Inquiries", description: "Capture leads and answer product questions in real-time to increase conversions." },
    { title: "Appointment Booking", description: "Let clients easily schedule appointments or reservations through WhatsApp." },
    { title: "Feedback Collection", description: "Provide an easy way for customers to share their feedback or reviews." }
  ];

  const importantNotes = [
    "The widget works on both desktop and mobile devices. On mobile, it will open the WhatsApp app directly.",
    "Ensure your WhatsApp number is correct and includes the country code without any '+' or leading zeros.",
    "The pre-filled message can save customers time and help you identify where the inquiry came from.",
    "You can generate multiple widgets with different pre-filled messages for different pages of your site."
  ];

  const relatedTools = [
    { name: 'WhatsApp Link Generator', url: '/' },
    { name: 'WhatsApp Button Generator', url: '/whatsapp-button-generator' },
    { name: 'WhatsApp QR Code Generator', url: '/whatsapp-qr-code-generator' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-canvas">
      <SeoPageStructure 
        content={content} 
        howItWorks="Our tool generates a customizable HTML, CSS, and JavaScript snippet that you can embed on your website. This snippet creates a floating button that, when clicked, redirects the user to a wa.me URL with your phone number and pre-filled message. On desktop, it opens WhatsApp Web, and on mobile, it opens the WhatsApp app."
        stepByStep={stepByStep}
        examples={examples}
        useCases={useCases}
        importantNotes={importantNotes}
        relatedTools={relatedTools}
      >
        <div className="w-full">
          <WidgetGeneratorForm />
        </div>
      </SeoPageStructure>
    </div>
  );
}
