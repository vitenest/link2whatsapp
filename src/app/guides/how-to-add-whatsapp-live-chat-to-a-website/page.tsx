import { pageMetadata } from '@/lib/seo';
import { GuidePageStructure } from '@/components/guides/GuidePageStructure';

export const metadata = pageMetadata({
  title: 'How to Add WhatsApp Live Chat to a Website | Floating Widget Guide',
  description: 'Install floating chat widgets to drastically increase your website conversion and lead generation rates with instant WhatsApp connectivity.',
  slug: '/guides/how-to-add-whatsapp-live-chat-to-a-website',
  type: 'article',
});

export default function GuidePage() {
  return (
    <GuidePageStructure
      title="How to Add WhatsApp Live Chat to a Website"
      description="Capture more leads by adding a highly visible, floating WhatsApp widget to the corner of your website."
      slug="/guides/how-to-add-whatsapp-live-chat-to-a-website"
      publishDate="2026-09-29"
      relatedTool={{
        name: "WhatsApp Button Generator (Floating Mode)",
        url: "/whatsapp-button-generator",
        description: "Generate the floating widget code. Set the 'Mode' to Floating to get the right HTML/CSS."
      }}
    >
      <h2>The Advantage of Floating Chat Widgets</h2>
      <p>
        While inline buttons are great for specific contexts, a floating live chat widget serves as a persistent safety net. No matter how far down a page a user scrolls, or which page they navigate to, the friendly green icon remains in the corner, signaling that help is available.
      </p>
      <p>
        Traditional live chat software (like Intercom or Zendesk) requires the user to stay on your website to wait for a reply. If they close the tab, you lose them. 
      </p>
      <p>
        A WhatsApp live chat widget simply redirects them to WhatsApp. Once they send that first message, you have captured their phone number and the conversation lives on their device forever, long after they leave your site.
      </p>

      <h2>How to Create the Widget</h2>
      <p>
        To create a floating widget without needing to install heavy WordPress plugins, you can use pure HTML and CSS.
      </p>
      <p>
        Our <a href="/whatsapp-button-generator">Generator</a> allows you to select "Floating" mode. It outputs a block of code that looks like this:
      </p>
      <pre><code>
&lt;a href="https://wa.me/1234567890" style="position: fixed; bottom: 20px; right: 20px; background-color: #25D366; color: white; border-radius: 50px; padding: 16px; box-shadow: 0 4px 10px rgba(0,0,0,0.15); z-index: 9999;"&gt;
  &lt;svg width="32" height="32" viewBox="0 0 24 24" fill="currentColor"&gt;
    &lt;!-- WhatsApp Icon --&gt;
  &lt;/svg&gt;
&lt;/a&gt;
      </code></pre>

      <h2>The Magic of CSS: Fixed Position and Z-Index</h2>
      <p>
        If you look at the code above, two CSS properties make the widget "float":
      </p>
      <ul>
        <li><code>position: fixed;</code> - This tells the browser to anchor the button relative to the viewport (the screen), not the page content. So as the user scrolls, the button stays put.</li>
        <li><code>z-index: 9999;</code> - This ensures the button always sits on top of any other content on your website, preventing it from being hidden behind images or footers.</li>
      </ul>

      <h2>Installation Instructions</h2>
      <p>
        Because you want the floating widget to appear on every page of your website, you shouldn't paste the code onto individual pages.
      </p>
      <h3>For WordPress:</h3>
      <p>
        Go to <strong>Appearance &gt; Theme File Editor</strong>. Find <code>footer.php</code> and paste the code right above the closing <code>&lt;/body&gt;</code> tag. Alternatively, use a plugin like "WPCode - Insert Headers and Footers".
      </p>
      <h3>For Shopify:</h3>
      <p>
        Go to <strong>Online Store &gt; Themes &gt; Edit Code</strong>. Find <code>theme.liquid</code> and paste the code right above the closing <code>&lt;/body&gt;</code> tag.
      </p>
    </GuidePageStructure>
  );
}
