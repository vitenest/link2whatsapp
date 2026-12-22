export const SITE_URL = 'https://link2whatsapp.com';
export const SITE_NAME = 'Link2WhatsApp';
/** Support, abuse reports and forgotten passwords all go to the ViteNest contact page. */
export const CONTACT_URL = 'https://vitenest.com/contact';
export const OG_IMAGE = '/opengraph-image';

export interface ToolInfo {
  name: string;
  slug: string;
  description: string;
  cta: string;
}

/** One list used by the home page, tools page, footer, sitemap, llms.txt and WebMCP. */
export const TOOLS: ToolInfo[] = [
  {
    name: 'wa.me Link Generator',
    slug: '/whatsapp-link-generator',
    description: 'Create a wa.me click-to-chat link with an optional pre-filled message.',
    cta: 'Create a link',
  },
  {
    name: 'WhatsApp QR Code Generator',
    slug: '/whatsapp-qr-code-generator',
    description: 'Make a WhatsApp QR code with your logo and colors. Download PNG or SVG.',
    cta: 'Make a QR code',
  },
  {
    name: 'WhatsApp Chat Widget',
    slug: '/whatsapp-live-chat-widget',
    description: 'Add a floating WhatsApp chat widget with a greeting bubble to any website.',
    cta: 'Build a widget',
  },
  {
    name: 'WhatsApp Button Generator',
    slug: '/whatsapp-button-generator',
    description: 'Design an inline or floating WhatsApp button and copy the HTML.',
    cta: 'Design a button',
  },
  {
    name: 'WhatsApp Message Templates',
    slug: '/whatsapp-message-generator',
    description: 'Copy ready-made greeting, away, sales and support messages, or turn one into a link.',
    cta: 'Write a message',
  },
  {
    name: 'Message Without Saving Number',
    slug: '/whatsapp-without-saving-number',
    description: 'Open a WhatsApp chat with any number without adding it to your contacts.',
    cta: 'Open a chat',
  },
  {
    name: 'WhatsApp Link Tracker',
    slug: '/whatsapp-campaign-tracker',
    description: 'See clicks, devices and traffic sources for your WhatsApp links in a free dashboard.',
    cta: 'Track your links',
  },
];

export const INDUSTRIES = [
  { name: 'Ecommerce', slug: '/whatsapp-for-ecommerce', description: 'Answer pre-sale questions and follow up on orders.' },
  { name: 'Restaurants', slug: '/whatsapp-for-restaurants', description: 'Take orders and reservations from a table QR code.' },
  { name: 'Real estate', slug: '/whatsapp-for-real-estate', description: 'Turn yard signs and listings into viewing requests.' },
  { name: 'Agencies', slug: '/whatsapp-for-agencies', description: 'Compare which client campaigns bring in chats.' },
  { name: 'Local businesses', slug: '/whatsapp-for-local-businesses', description: 'Give customers a quick way to ask and book.' },
  { name: 'Service businesses', slug: '/whatsapp-for-service-businesses', description: 'Collect quote requests with the details you need.' },
];
