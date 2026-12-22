import { Metadata } from 'next';
import { getSeoMetadata, getPageContent } from '@/lib/seo';
import { SeoPageStructure } from '@/components/seo/SeoPageStructure';
import { LinkGenerator } from '@/components/home/LinkGenerator';

const defaultProps = {
  title: 'wa.me Link Generator: Create a Click to Chat Link',
  description: 'Create a wa.me click to chat link with your number and message already filled in. See the exact format, examples and fixes for links that don\'t work.',
  slug: '/whatsapp-link-generator'
};

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata(defaultProps);
}

export default async function WhatsAppLinkGeneratorPage() {
  const content = await getPageContent(defaultProps.slug, {
    h1: 'wa.me link generator',
    intro: 'Turn a phone number into a click to chat link, with the message already typed.',
    directAnswer: 'A wa.me link is WhatsApp\'s official click to chat address. It is https://wa.me/ followed by the full phone number in digits, with no plus sign, spaces or leading zero. Adding ?text= and a message fills in the text for the sender. Anyone who opens it starts a chat with you without saving your number.',
    faq: [
      {
        question: "What is wa.me?",
        answer: "wa.me is WhatsApp's own short domain for click to chat links. Opening a wa.me address takes you to a chat with the number in it."
      },
      {
        question: "What is the difference between wa.me and api.whatsapp.com?",
        answer: "Both open the same chat. https://wa.me/447911123456 is the short form of https://api.whatsapp.com/send?phone=447911123456. The short form is easier to share and print."
      },
      {
        question: "Why is my WhatsApp link not working?",
        answer: "Usually the number is written wrongly. Use the country code, then the number without its leading zero, with digits only. Also check that the number has an active WhatsApp account."
      },
      {
        question: "Can I make a link to a WhatsApp group?",
        answer: "Not with a phone number. Group links are made inside WhatsApp: open the group info and choose Invite via link. They start with chat.whatsapp.com."
      },
      {
        question: "Can I put a WhatsApp link in my Instagram bio?",
        answer: "Yes. Copy your link, open Instagram, choose Edit profile, then Links, and add it as an external link. It also works in TikTok, Facebook, X and LinkedIn profiles where links are allowed."
      },
      {
        question: "Does a wa.me link work with WhatsApp Business?",
        answer: "Yes. The format is the same for WhatsApp and WhatsApp Business numbers."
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
    { term: "Chat link", definition: "https://wa.me/447911123456" },
    { term: "With a message", definition: "https://wa.me/447911123456?text=Hello%20I%20need%20support" },
    { term: "Message with two lines", definition: "https://wa.me/447911123456?text=Name%3A%0AOrder%20number%3A" },
    { term: "Message only, sender picks the contact", definition: "https://wa.me/?text=Look%20at%20this" },
    { term: "Long form", definition: "https://api.whatsapp.com/send?phone=447911123456" },
    { term: "Tracked short link", definition: "https://link2whatsapp.com/go/xyz789" }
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
    <div className="flex flex-col min-h-screen">
      <SeoPageStructure 
        content={content} 
        howItWorks="The generator joins your country code and number, removes anything that is not a digit, and drops the leading zero that wa.me does not accept. Your message is then encoded, so spaces, line breaks and emoji arrive exactly as you typed them. The result is a normal WhatsApp link that does not depend on this website."
        stepByStep={stepByStep}
        examples={examples}
        useCases={useCases}
        importantNotes={importantNotes}
        relatedTools={relatedTools}
      >
        <LinkGenerator />
      </SeoPageStructure>
    </div>
  );
}
