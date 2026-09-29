import { Metadata } from 'next';
import { getSeoMetadata, getPageContent } from '@/lib/seo';
import { SeoPageStructure } from '@/components/seo/SeoPageStructure';
import { MessageGeneratorForm } from '@/components/message/MessageGeneratorForm';

const defaultProps = {
  title: 'WhatsApp Message Generator | Free Templates & Scripts',
  description: 'Generate professional, ready-to-use WhatsApp messages for your business. Customize templates and instantly create a click-to-chat WhatsApp link.',
  slug: '/whatsapp-message-generator'
};

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata(defaultProps);
}

export default async function WhatsAppMessageGeneratorPage() {
  const content = await getPageContent(defaultProps.slug, {
    h1: 'WhatsApp Message Generator',
    intro: 'Generate professional, ready-to-use WhatsApp messages for sales, support, and marketing. Customize templates to fit your business communication perfectly.',
    directAnswer: 'A WhatsApp message generator is a tool providing fill-in-the-blank message templates for business scenarios like sales, customer support, and appointment reminders. Once customized, the tool automatically converts your text into a properly formatted WhatsApp click-to-chat link that can be shared instantly.',
    faq: [
      {
        question: "Can I use formatting in WhatsApp messages?",
        answer: "Yes. WhatsApp supports basic formatting. You can use asterisks for *bold*, underscores for _italics_, and tildes for ~strikethrough~. Our generator supports these natively."
      },
      {
        question: "Do these templates work on WhatsApp Business?",
        answer: "Absolutely. The templates and the resulting click-to-chat links work identically on both standard WhatsApp and WhatsApp Business accounts."
      },
      {
        question: "Why should I use pre-written templates?",
        answer: "Using templates ensures your entire team maintains a consistent, professional brand voice, speeds up response times, and reduces typing errors in fast-paced customer support environments."
      }
    ]
  });

  const stepByStep = [
    "Select the category that matches your goal (e.g., Sales, Support, General).",
    "Browse the curated list of proven message templates.",
    "Fill in the optional blanks like customer name, product, or custom offer.",
    "Review your customized message in the preview window.",
    "Click 'Create WhatsApp Link' to automatically convert your message into an actionable URL."
  ];

  const examples = [
    { term: "Customer Support Response", definition: "Hi [Name], we have received your support ticket regarding [Issue]. A specialist will review this shortly." },
    { term: "Sales Follow-up Message", definition: "Hi [Name], are you still interested in [Product]? Let me know if you have any questions!" },
    { term: "Appointment Reminder", definition: "Hello [Name], this is a reminder for your upcoming appointment on [Date] at [Time]." }
  ];

  const useCases = [
    { title: "Customer Support Teams", description: "Standardize your support responses for frequently asked questions, issue resolutions, or return policies to save time." },
    { title: "Sales Representatives", description: "Use polite, non-pushy follow-up templates to engage leads without sounding overly aggressive." },
    { title: "Local Service Businesses", description: "Generate quick reminder messages to reduce no-show rates for salons, clinics, and home services." }
  ];

  const importantNotes = [
    "Customizing the placeholders (like names and specific products) is crucial to avoid sounding robotic to your customers.",
    "Always ensure your links include the correct country code so the message routes to the right phone number.",
    "For bulk messaging or automated campaigns, consider integrating with an official WhatsApp API provider instead of using manual links."
  ];

  const relatedTools = [
    { name: 'WhatsApp Link Generator', url: '/whatsapp-link-generator' },
    { name: 'WhatsApp Button Generator', url: '/whatsapp-button-generator' },
    { name: 'WhatsApp Campaign Tracker', url: '/whatsapp-campaign-tracker' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <SeoPageStructure 
        content={content} 
        howItWorks="Our message generator uses a categorized database of meticulously tested conversational templates. When you select and modify a template, the tool automatically handles the complex URL encoding required to format the text into a working, error-free WhatsApp API link."
        stepByStep={stepByStep}
        examples={examples}
        useCases={useCases}
        importantNotes={importantNotes}
        relatedTools={relatedTools}
      >
        <div className="max-w-4xl mx-auto w-full">
          <MessageGeneratorForm initialCategory="General" />
        </div>
      </SeoPageStructure>
    </div>
  );
}
