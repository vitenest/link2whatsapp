import { Metadata } from 'next';
import { getSeoMetadata, getPageContent } from '@/lib/seo';
import { SeoPageStructure } from '@/components/seo/SeoPageStructure';
import { QrGeneratorForm } from '@/components/qr/QrGeneratorForm';

const defaultProps = {
  title: 'WhatsApp QR Code Generator: Free, With Your Logo',
  description: 'Make a free WhatsApp QR code with your logo, colors and a pre-filled message. Download PNG or print-ready SVG. It never expires and needs no signup.',
  slug: '/whatsapp-qr-code-generator'
};

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata(defaultProps);
}

export default async function WhatsAppQrCodeGeneratorPage() {
  const content = await getPageContent(defaultProps.slug, {
    h1: 'WhatsApp QR Code Generator',
    intro: 'Turn your number into a QR code that opens a WhatsApp chat. Add your logo and colors, then download it.',
    directAnswer: 'A WhatsApp QR code is a visual barcode that contains a WhatsApp click-to-chat link. When a customer scans the QR code with their smartphone camera, it automatically opens the WhatsApp app and starts a chat with your business. This bridges offline marketing and instant business communication.',
    faq: [
      {
        question: "Do WhatsApp QR codes expire?",
        answer: "No, standard WhatsApp QR codes generated here do not expire. They will work permanently as long as your phone number remains active."
      },
      {
        question: "How do I scan a WhatsApp QR code?",
        answer: "You can scan it using your smartphone's native camera app or the scanner built directly into the WhatsApp application (under Settings > QR code)."
      },
      {
        question: "Can I track how many people scan my QR code?",
        answer: "Standard QR codes cannot be tracked. If you sign in, the code uses a tracked short link instead, and your dashboard counts every scan."
      },
      {
        question: "How do I add my logo to a WhatsApp QR code?",
        answer: "Under Customize QR Style, choose your image under Your logo. It is placed in the center and the error correction is set to High so the code still scans. Test it with a phone before you print."
      },
      {
        question: "What size should I print a WhatsApp QR code?",
        answer: "At least 2 x 2 cm for something held in the hand, such as a business card. For posters, allow about 1 cm of width for every 10 cm of scanning distance."
      }
    ]
  });

  const stepByStep = [
    "Enter your full WhatsApp or WhatsApp Business number including the country code.",
    "(Optional) Add a pre-filled message that customers will send upon scanning.",
    "Customize your QR code's appearance by changing the colors or uploading your logo.",
    "Test the QR code by scanning it with your phone's camera.",
    "Download the QR code in high resolution (PNG or SVG) for print or digital use."
  ];

  const examples = [
    { term: "Standard QR Code", definition: "A black-and-white scannable image containing a standard wa.me link." },
    { term: "Branded QR Code", definition: "A QR code with custom colors and a central WhatsApp or company logo." },
    { term: "Tracked QR Code", definition: "A QR code with a short link, so your dashboard can count scans." }
  ];

  const useCases = [
    { title: "Business Cards & Flyers", description: "Print QR codes on your marketing materials so potential clients don't have to manually type your number." },
    { title: "Product Packaging", description: "Include a QR code on boxes for instant customer support, warranty registration, or feedback." },
    { title: "Restaurant Tables", description: "Allow diners to scan a code on the table to order food or request the bill directly via WhatsApp." },
    { title: "Storefront Windows", description: "Capture leads and inquiries even when your physical store is closed by displaying a QR code on your door." }
  ];

  const importantNotes = [
    "Always test your QR code with a real smartphone before printing it in bulk.",
    "Ensure there is high contrast between the QR code color and the background to maintain scannability.",
    "For print materials, download the QR code in SVG format to prevent pixelation.",
    "A printed code always opens the number it was made with, so print a new one if your number changes."
  ];

  const relatedTools = [
    { name: 'WhatsApp Link Generator', url: '/' },
    { name: 'WhatsApp Button Generator', url: '/whatsapp-button-generator' },
    { name: 'WhatsApp Campaign Tracker', url: '/whatsapp-campaign-tracker' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-canvas">
      <SeoPageStructure 
        content={content} 
        howItWorks="Our tool converts your WhatsApp number and pre-filled message into a specialized wa.me URL, then encodes that URL into a high-density 2D barcode (QR code). When scanned by any smartphone camera, the operating system recognizes the URL and seamlessly launches the WhatsApp application to initiate the chat."
        stepByStep={stepByStep}
        examples={examples}
        useCases={useCases}
        importantNotes={importantNotes}
        relatedTools={relatedTools}
      >
        <div className="max-w-5xl mx-auto">
          <QrGeneratorForm />
        </div>
      </SeoPageStructure>
    </div>
  );
}
