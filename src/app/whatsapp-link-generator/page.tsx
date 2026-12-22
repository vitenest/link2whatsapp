import { Metadata } from 'next';
import { getSeoMetadata, getPageContent } from '@/lib/seo';
import { SeoPageStructure } from '@/components/seo/SeoPageStructure';
import { LinkGenerator } from '@/components/home/LinkGenerator';
import { AdUnit } from '@/components/ads/AdUnit';

const defaultProps = {
  title: 'WhatsApp Link Generator | Create Click-to-Chat Links Free',
  description: 'Create a direct WhatsApp chat link with a phone number and optional pre-filled message. Generate wa.me links instantly to improve business communication and customer support.',
  slug: '/whatsapp-link-generator'
};

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata(defaultProps);
}

export default async function WhatsAppLinkGeneratorPage() {
  const content = await getPageContent(defaultProps.slug, {
    h1: 'WhatsApp Link Generator',
    intro: 'Create a direct WhatsApp link (wa.me) with a phone number and optional pre-filled message.',
    directAnswer: 'A WhatsApp link (wa.me link) is a URL that opens a WhatsApp chat directly with a specific phone number. This click-to-chat feature lets customers contact you instantly without saving your number. It is widely used in business communication to increase conversion rates across websites, social media, and campaign tracking.',
    faq: [
      {
        question: "What is a WhatsApp link?",
        answer: "A WhatsApp link (wa.me) allows someone to start a chat with you instantly without needing to save your phone number. It is an official click-to-chat feature provided by WhatsApp."
      },
      {
        question: "Are WhatsApp links free to use?",
        answer: "Yes, generating and using standard WhatsApp links is completely free for personal and business communication."
      },
      {
        question: "Can I use this for a WhatsApp Business account?",
        answer: "Yes, these links work perfectly with both standard WhatsApp and WhatsApp Business accounts."
      },
      {
        question: "How do I track my WhatsApp campaigns?",
        answer: "By creating an account on our platform, you can convert standard links into trackable short links. This provides analytics on clicks, helping with campaign tracking and performance measurement."
      }
    ]
  });

  const stepByStep = [
    "Select your country code from the dropdown menu.",
    "Enter your WhatsApp or WhatsApp Business phone number without any formatting (no spaces, dashes, or brackets).",
    "(Optional) Type a pre-filled message. This is the message your customers will send to you when they click the link.",
    "Click 'Generate WhatsApp Link' to create your click-to-chat URL.",
    "Copy the link or generate a WhatsApp QR code to share with your audience."
  ];

  const examples = [
    { term: "Standard Chat Link", definition: "https://wa.me/1234567890" },
    { term: "Link with Pre-filled Message", definition: "https://wa.me/1234567890?text=Hello%20I%20need%20support" },
    { term: "Trackable Campaign Link", definition: "https://link2whatsapp.com/go/xyz789" }
  ];

  const useCases = [
    { title: "Social Media Bios", description: "Add a click-to-chat link in your Instagram, TikTok, or Twitter bio to let followers contact your business directly." },
    { title: "Digital Advertising", description: "Use WhatsApp links as the destination for Facebook and Google Ads to drive direct lead generation and track campaign performance." },
    { title: "Customer Support", description: "Embed links in your email signatures and support pages to provide immediate business communication channels for clients." },
    { title: "Offline Marketing", description: "Convert your link into a WhatsApp QR code and print it on business cards, flyers, and product packaging." }
  ];

  const importantNotes = [
    "Always include the correct country code; otherwise, the link will not work.",
    "Do not include leading zeros before the phone number after the country code.",
    "Pre-filled messages must be URL-encoded (e.g., spaces converted to %20). Our tool handles this automatically.",
    "For advanced campaign tracking and click analytics, consider registering for a free account."
  ];

  const relatedTools = [
    { name: 'WhatsApp QR Code Generator', url: '/whatsapp-qr-code-generator' },
    { name: 'WhatsApp Button Generator', url: '/whatsapp-button-generator' },
    { name: 'WhatsApp Campaign Tracker', url: '/whatsapp-campaign-tracker' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-gray-50">
      <SeoPageStructure 
        content={content} 
        howItWorks="Our tool takes your phone number and optional message, then constructs the official wa.me URL format required by WhatsApp's API. It automatically formats the number by removing invalid characters and URL-encodes your pre-filled message, ensuring the link works seamlessly across all devices and platforms for effective business communication."
        stepByStep={stepByStep}
        examples={examples}
        useCases={useCases}
        importantNotes={importantNotes}
        relatedTools={relatedTools}
      >
        <LinkGenerator resultAd={<AdUnit type="result" />} />
      </SeoPageStructure>
    </div>
  );
}
