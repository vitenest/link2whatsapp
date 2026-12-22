import { pageMetadata } from '@/lib/seo';
import { GuidePageStructure } from '@/components/guides/GuidePageStructure';

export const metadata = pageMetadata({
  title: 'How to Make a WhatsApp Link With a Pre-Filled Message',
  description: 'Add ready-typed text to a WhatsApp link. See the ?text= format, how to write spaces, line breaks and emoji, and copy working examples.',
  slug: '/guides/how-to-create-a-whatsapp-link-with-a-message',
  type: 'article',
});

export default function GuidePage() {
  return (
    <GuidePageStructure
      title="How to Create a WhatsApp Link With a Pre-filled Message"
      description="Increase response rates by pre-filling the exact message you want your customers to send."
      slug="/guides/how-to-create-a-whatsapp-link-with-a-message"
      publishDate="2026-09-29"
      relatedTool={{
        name: "WhatsApp Message Generator",
        url: "/whatsapp-message-generator",
        description: "Write your message normally and let our tool handle all the complex URL encoding automatically."
      }}
    >
      <h2>What is a Pre-filled Message?</h2>
      <p>
        A pre-filled message is text that automatically appears in the user's text input field when they click your WhatsApp link. They don't have to type anything; they just hit 'Send'.
      </p>
      <p>
        This is an incredibly powerful tool for lead generation because it removes the cognitive load of "what do I say?" from the customer.
      </p>

      <h2>The Anatomy of the URL</h2>
      <p>
        To add a message to a standard WhatsApp link, you must append a URL parameter called <code>text</code>.
      </p>
      <pre><code>https://wa.me/15551234567?text=I'm%20interested%20in%20your%20services</code></pre>

      <h2>The Challenge: URL Encoding</h2>
      <p>
        You cannot put standard spaces or special characters (like commas or question marks) directly into a URL, because browsers will break the link. Instead, the text must be <strong>URL-encoded</strong>.
      </p>
      
      <ul>
        <li>A space becomes <code>%20</code></li>
        <li>A comma becomes <code>%2C</code></li>
        <li>A question mark becomes <code>%3F</code></li>
        <li>A line break becomes <code>%0A</code></li>
      </ul>

      <h3>Manual Example</h3>
      <p>If you want the message to be: <em>"Hi, I want a quote!"</em></p>
      <p>The encoded URL becomes:</p>
      <pre><code>https://wa.me/15551234567?text=Hi%2C%20I%20want%20a%20quote%21</code></pre>

      <h2>Why Manual Encoding is a Bad Idea</h2>
      <p>
        If you are writing a multi-line message with emojis for a customer support template, manually figuring out the correct <code>%</code> codes is tedious and highly prone to typos. A single mistake can break the entire link.
      </p>
      <p>
        We highly recommend using a visual tool like our <a href="/whatsapp-message-generator">Message Generator</a>. You just type the message as you normally would (including spaces, line breaks, and emojis), and the tool generates the perfectly encoded <code>wa.me</code> URL instantly.
      </p>

      <h2>Best Practices for Pre-filled Messages</h2>
      <ol>
        <li><strong>Keep it short:</strong> Don't write a novel. Write exactly what a human would naturally say to initiate a conversation.</li>
        <li><strong>Use identifiers:</strong> If you have multiple ads running, use different messages to identify the source. (e.g., <em>"Hi, I saw your ad on Facebook and want to know more."</em> vs <em>"Hi, I'm coming from Instagram."</em>)</li>
      </ol>
    </GuidePageStructure>
  );
}
