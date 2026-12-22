import { pageMetadata } from '@/lib/seo';
import { GuidePageStructure } from '@/components/guides/GuidePageStructure';

export const metadata = pageMetadata({
  title: 'How to Add WhatsApp to Your Website (Free, No Plugin)',
  description: 'Add WhatsApp chat to a website with a link, a button or a floating widget. Steps for HTML, WordPress, Shopify and Wix, without a paid plugin.',
  slug: '/guides/how-to-add-whatsapp-to-a-website',
  type: 'article',
});

export default function GuidePage() {
  return (
    <GuidePageStructure
      title="How to Add WhatsApp to a Website"
      description="The definitive guide to embedding WhatsApp on your CMS (WordPress, Shopify, Wix) to capture more leads."
      slug="/guides/how-to-add-whatsapp-to-a-website"
      publishDate="2026-09-29"
      relatedTool={{
        name: "WhatsApp Button Generator",
        url: "/whatsapp-button-generator",
        description: "Generate the exact HTML code you need to paste into your website builder."
      }}
    >
      <h2>Why Add WhatsApp to Your Website?</h2>
      <p>
        Standard contact forms are slow. Emails get lost in spam. Phone calls require immediate availability. WhatsApp hits the sweet spot: it is asynchronous, wildly popular, and provides a direct, personal line to the customer that you retain even after they leave your website.
      </p>

      <h2>Method 1: The Simple Hyperlink</h2>
      <p>
        The easiest way to add WhatsApp to your site is to create a standard <code>wa.me</code> link and attach it to text or an image.
      </p>
      <pre><code>&lt;a href="https://wa.me/1234567890"&gt;Chat with us on WhatsApp&lt;/a&gt;</code></pre>
      <p>
        <strong>Best for:</strong> Blog posts, simple text-heavy pages, or 'Contact Us' directories.
      </p>

      <h2>Method 2: The Inline HTML Button</h2>
      <p>
        To make the call-to-action stand out, you can style the link to look like a button using CSS. If you don't know how to code, you can use our <a href="/whatsapp-button-generator">Button Generator</a> to output the exact HTML.
      </p>
      <p>
        <strong>How to install:</strong>
      </p>
      <ol>
        <li>Generate the code block.</li>
        <li>In your CMS (WordPress, Shopify, Squarespace), add an "HTML" or "Custom Code" block to your page.</li>
        <li>Paste the code.</li>
      </ol>
      <p>
        <strong>Best for:</strong> Product pages (e.g., "Ask a question about this item") or Pricing pages.
      </p>

      <h2>Method 3: The Floating Chat Widget</h2>
      <p>
        A floating widget remains fixed to the bottom right corner of the screen as the user scrolls. It is highly visible and constantly reminds the user that help is just a click away.
      </p>
      <p>
        <strong>How to install:</strong>
      </p>
      <ul>
        <li><strong>WordPress:</strong> You can paste the HTML code into a "Custom HTML" widget in your footer, or use a plugin like 'Insert Headers and Footers' to place the code right before the closing <code>&lt;/body&gt;</code> tag.</li>
        <li><strong>Shopify:</strong> Edit your theme code and paste the generated widget HTML into <code>theme.liquid</code> just above the <code>&lt;/body&gt;</code> tag.</li>
      </ul>
      <p>
        <strong>Best for:</strong> Maximizing overall lead generation across the entire website.
      </p>

      <h2>Desktop vs. Mobile Behavior</h2>
      <p>
        It is important to understand what happens when a user clicks these links:
      </p>
      <ul>
        <li><strong>On Mobile:</strong> The website will immediately redirect to the native WhatsApp app installed on their phone.</li>
        <li><strong>On Desktop:</strong> The website will redirect to a WhatsApp web page, asking the user to either open WhatsApp Web in the browser or launch the desktop application.</li>
      </ul>
    </GuidePageStructure>
  );
}
