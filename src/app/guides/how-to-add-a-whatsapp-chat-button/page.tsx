import { pageMetadata } from '@/lib/seo';
import { GuidePageStructure } from '@/components/guides/GuidePageStructure';

export const metadata = pageMetadata({
  title: 'How to Add a WhatsApp Button to a Website (HTML Code)',
  description: 'Copy the HTML for a WhatsApp chat button, inline or floating, and paste it into your site. Includes placement tips and button text that is clear.',
  slug: '/guides/how-to-add-a-whatsapp-chat-button',
  type: 'article',
});

export default function GuidePage() {
  return (
    <GuidePageStructure
      title="How to Add a WhatsApp Chat Button"
      description="Create beautiful, responsive inline buttons to place exactly where your customers need them most."
      slug="/guides/how-to-add-a-whatsapp-chat-button"
      publishDate="2026-09-29"
      relatedTool={{
        name: "WhatsApp Button Generator",
        url: "/whatsapp-button-generator",
        description: "Design your button visually and instantly copy the required HTML/CSS."
      }}
    >
      <h2>The Power of the Call To Action (CTA)</h2>
      <p>
        An inline WhatsApp button is a Call To Action that sits within the natural flow of your website content. Unlike a floating widget that sits on top of the content, an inline button is read sequentially as part of the page.
      </p>
      <p>
        This makes it highly contextual. When a user reads a compelling product description, the very next thing they should see is a button offering immediate assistance or a path to purchase.
      </p>

      <h2>Designing the Button</h2>
      <p>
        When designing your button, consider these three elements:
      </p>
      <ul>
        <li><strong>Brand Color vs. WhatsApp Green:</strong> Using the iconic WhatsApp green (#25D366) immediately signals to the user what the button does. However, if that clashes horribly with your site, it is acceptable to use your brand colors, provided you include the WhatsApp logo.</li>
        <li><strong>Clear Microcopy:</strong> "Chat on WhatsApp" is much better than just "Contact". Set clear expectations of where the link will take them.</li>
        <li><strong>Pre-filled Context:</strong> If the button is under a "Premium Plan" pricing tier, use a <a href="/whatsapp-link-generator">link generator</a> to pre-fill the message with <em>"I'm interested in the Premium Plan."</em></li>
      </ul>

      <h2>The Code Structure</h2>
      <p>
        If you are writing the code manually, the best approach is to use an anchor tag styled with CSS classes. Here is a basic example of the code our generator outputs:
      </p>
      <pre><code>
&lt;a href="https://wa.me/1234567890" style="display: inline-flex; align-items: center; background-color: #25D366; color: white; padding: 12px 24px; border-radius: 8px; text-decoration: none; font-weight: bold; font-family: sans-serif;"&gt;
  &lt;svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor" style="margin-right: 8px;"&gt;
    &lt;!-- WhatsApp SVG path here --&gt;
  &lt;/svg&gt;
  Chat with us
&lt;/a&gt;
      </code></pre>
      <p>
        Notice that all the CSS is inline (using the <code>style=""</code> attribute). This is intentional. It ensures that the button looks exactly as intended, regardless of the CSS frameworks or themes your website uses. It prevents theme conflicts.
      </p>

      <h2>Where to Place Inline Buttons</h2>
      <ul>
        <li><strong>Pricing Tables:</strong> Right beneath the price of your highest tier (e.g., "Contact Sales").</li>
        <li><strong>Product Pages (Ecommerce):</strong> Near the "Add to Cart" button to capture hesitant buyers who have specific questions.</li>
        <li><strong>Author Bios / Contact Pages:</strong> As a direct alternative to email.</li>
      </ul>
    </GuidePageStructure>
  );
}
