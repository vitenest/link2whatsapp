import { pageMetadata } from '@/lib/seo';
import { GuidePageStructure } from '@/components/guides/GuidePageStructure';

export const metadata = pageMetadata({
  title: 'WhatsApp Business Link: How to Create and Use One',
  description: 'Create a WhatsApp Business link and set up the greeting, away message, catalog and profile behind it, so customers get a quick and useful reply.',
  slug: '/guides/how-to-create-whatsapp-links-for-business',
  type: 'article',
});

export default function GuidePage() {
  return (
    <GuidePageStructure
      title="How to Create WhatsApp Links for Business"
      description="Optimize your click-to-chat links to work seamlessly with the automation features of the WhatsApp Business App."
      slug="/guides/how-to-create-whatsapp-links-for-business"
      publishDate="2026-09-29"
      relatedTool={{
        name: "WhatsApp Message Generator",
        url: "/whatsapp-message-generator",
        description: "Create pre-filled messages that trigger your WhatsApp Business auto-replies."
      }}
    >
      <h2>Personal WhatsApp vs. WhatsApp Business</h2>
      <p>
        While click-to-chat links (<code>wa.me</code>) work exactly the same way for both regular WhatsApp and WhatsApp Business, using them for a business account lets you add automatic greetings and away messages.
      </p>
      <p>
        If you are generating links for a marketing campaign, you should always route them to a dedicated WhatsApp Business number.
      </p>

      <h2>Automatic Greetings and Pre-filled Messages</h2>
      <p>
        The true power of a WhatsApp link for business is combining a <strong>pre-filled message</strong> with an <strong>automated reply</strong>.
      </p>
      <p>
        When you use a <a href="/whatsapp-message-generator">Message Generator</a>, you dictate the exact first message the user sends. For example: <em>"Hi, I want the Summer Discount."</em>
      </p>
      <p>
        In the WhatsApp Business app, turn on <strong>Business tools &gt; Greeting message</strong>. New customers then get an automatic reply as soon as they press send. For answers to specific questions, save <strong>Quick replies</strong> and send them with a shortcut. Replies that react to an exact phrase need the WhatsApp Business Platform (API) and a chatbot.
      </p>

      <h2>Setting Up Business Hours</h2>
      <p>
        If you put a WhatsApp link on your website, people will click it at 2:00 AM. 
      </p>
      <p>
        If you are using a standard WhatsApp account, the customer gets no reply until you wake up.
      </p>
      <p>
        In the WhatsApp Business app, go to <strong>Settings &gt; Business Tools &gt; Away Message</strong>. Turn it on, and set it to activate outside of your designated business hours. When someone clicks your link at night, they immediately receive: <em>"Thanks for reaching out! We are currently closed, but will reply to your message first thing at 9 AM."</em>
      </p>

      <h2>Catalog Integration</h2>
      <p>
        Did you know you can link directly to specific products in your WhatsApp Business Catalog?
      </p>
      <p>
        If you have set up a catalog in the Business app, you can share links to specific items. The format looks slightly different (often utilizing the <code>wa.me/c/</code> structure), but it provides a seamless shopping experience entirely within the chat interface.
      </p>
      
      <h2>Trust and Verification</h2>
      <p>
        When users click a random link on the internet, they want to know it's safe. When they click a link that opens a WhatsApp Business profile, they see a business name (instead of just a phone number) and a category (e.g., "Retail"). This instantly builds trust and increases the likelihood they will follow through with the conversation.
      </p>
    </GuidePageStructure>
  );
}
