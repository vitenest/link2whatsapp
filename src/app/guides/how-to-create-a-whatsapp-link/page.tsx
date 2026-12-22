import { pageMetadata } from '@/lib/seo';
import { GuidePageStructure } from '@/components/guides/GuidePageStructure';

export const metadata = pageMetadata({
  title: 'How to Create a WhatsApp Link | Step-by-Step Guide',
  description: 'Learn the official wa.me format and how to manually construct click-to-chat links for any phone number to improve customer communication.',
  slug: '/guides/how-to-create-a-whatsapp-link',
  type: 'article',
});

export default function GuidePage() {
  return (
    <GuidePageStructure
      title="How to Create a WhatsApp Link (Click-to-Chat)"
      description="A complete guide to understanding, formatting, and generating WhatsApp wa.me links for your business."
      slug="/guides/how-to-create-a-whatsapp-link"
      publishDate="2026-09-29"
      relatedTool={{
        name: "WhatsApp Link Generator",
        url: "/whatsapp-link-generator",
        description: "Skip the manual formatting. Use our free tool to generate your link instantly."
      }}
    >
      <h2>What is a WhatsApp Link?</h2>
      <p>
        A WhatsApp link, commonly referred to as a "click-to-chat" link, is a specialized URL that allows someone to open a chat with you on WhatsApp without needing to save your phone number to their contacts first. 
      </p>
      <p>
        These links use the official <code>wa.me</code> domain provided by WhatsApp. They work seamlessly across Android, iOS, WhatsApp Web, and the desktop application.
      </p>

      <h2>The Official Format</h2>
      <p>
        The standard structure for a WhatsApp link is incredibly simple:
      </p>
      <pre><code>https://wa.me/&lt;number&gt;</code></pre>
      
      <h3>Rules for formatting the number:</h3>
      <ul>
        <li><strong>Must include the country code:</strong> E.g., for the US (1) or UK (44).</li>
        <li><strong>Omit all leading zeros:</strong> If your number is 07911 123456 in the UK (44), the correct format is 447911123456.</li>
        <li><strong>No special characters:</strong> Do not include brackets <code>()</code>, dashes <code>-</code>, plus signs <code>+</code>, or spaces.</li>
      </ul>

      <h3>Examples of Correct vs. Incorrect Formatting</h3>
      <table>
        <thead>
          <tr>
            <th>Format</th>
            <th>Link</th>
            <th>Why?</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>✅ Correct</td>
            <td><code>https://wa.me/15551234567</code></td>
            <td>Country code included, no symbols.</td>
          </tr>
          <tr>
            <td>❌ Incorrect</td>
            <td><code>https://wa.me/+15551234567</code></td>
            <td>Contains a plus symbol (+).</td>
          </tr>
          <tr>
            <td>❌ Incorrect</td>
            <td><code>https://wa.me/0015551234567</code></td>
            <td>Contains leading zeros (00).</td>
          </tr>
        </tbody>
      </table>

      <h2>Why use click-to-chat links?</h2>
      <p>
        In modern business, removing friction is key to high conversion rates. If a potential customer has to manually type your number, save it as a contact, wait for their phone to sync, and then open WhatsApp to find you—you will lose a massive percentage of leads.
      </p>
      <p>
        By placing a <code>wa.me</code> link on your Instagram bio, Facebook page, or website, the user is transported directly into a conversation with you in a single tap.
      </p>

      <h2>The Easier Way: Using a Generator</h2>
      <p>
        While constructing the link manually is easy enough for just a phone number, it becomes prone to errors when you try to add spaces or pre-filled messages. This is why most businesses prefer using a <a href="/whatsapp-link-generator">WhatsApp Link Generator</a>.
      </p>
    </GuidePageStructure>
  );
}
