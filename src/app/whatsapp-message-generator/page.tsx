import { Metadata } from 'next';
import { getSeoMetadata, getPageContent } from '@/lib/seo';
import { SeoPageStructure } from '@/components/seo/SeoPageStructure';
import { MessageLibrary } from '@/components/message/MessageLibrary';
import { MessageGeneratorForm } from '@/components/message/MessageGeneratorForm';

const defaultProps = {
  title: 'WhatsApp Business Message Templates: Copy Free Examples',
  description: 'Copy free WhatsApp Business message templates: greeting, away, reminder, order, payment and review messages in English and Spanish. Edit and share as a link.',
  slug: '/whatsapp-message-generator'
};

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata(defaultProps);
}

export default async function WhatsAppMessageGeneratorPage() {
  const content = await getPageContent(defaultProps.slug, {
    h1: 'WhatsApp Business message templates',
    intro: 'Pick a message, add your details, then copy it or turn it into a WhatsApp link.',
    directAnswer: 'A good WhatsApp Business message says who you are, why you are writing and what to do next, in two or three short sentences. The templates here cover greetings, away messages, reminders, orders, payments, reviews and sales. Copy one, replace the words in brackets and send it.',
    faq: [
      {
        question: "What is a good WhatsApp Business greeting message?",
        answer: "Thank the customer, say when you will reply and ask for what you need. For example: Hi there! Thanks for your message. What can we help you with today?"
      },
      {
        question: "How do I set a greeting or away message in WhatsApp Business?",
        answer: "Open the WhatsApp Business app, go to Business tools and choose Greeting message or Away message. Turn it on, paste your text and save. For the away message, also choose when it is sent."
      },
      {
        question: "Can I use formatting in WhatsApp messages?",
        answer: "Yes. WhatsApp supports basic formatting. You can use asterisks for *bold*, underscores for _italics_, and tildes for ~strikethrough~."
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
    "Pick one of the suggested messages.",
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
    { name: 'WhatsApp Link Generator', url: '/' },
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
        extra={<MessageLibrary />}
      >
        <div className="max-w-5xl mx-auto w-full">
          <MessageGeneratorForm initialCategory="General" />
        </div>
      </SeoPageStructure>
    </div>
  );
}
