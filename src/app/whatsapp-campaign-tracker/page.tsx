import { Metadata } from 'next';
import { getSeoMetadata, getPageContent } from '@/lib/seo';
import { SeoPageStructure } from '@/components/seo/SeoPageStructure';
import Link from 'next/link';

const defaultProps = {
  title: 'WhatsApp Campaign Tracker | Analytics for wa.me Links',
  description: 'Track clicks, scans, and user engagement on your WhatsApp links and QR codes. Measure campaign performance and optimize your business communication.',
  slug: '/whatsapp-campaign-tracker'
};

export async function generateMetadata(): Promise<Metadata> {
  return getSeoMetadata(defaultProps);
}

export default async function WhatsAppCampaignTrackerPage() {
  const content = await getPageContent(defaultProps.slug, {
    h1: 'WhatsApp Campaign Tracker',
    intro: 'Turn standard WhatsApp links into powerful, trackable campaign URLs to measure your marketing ROI.',
    directAnswer: 'A WhatsApp campaign tracker converts standard click-to-chat links and QR codes into dynamic, trackable URLs. When a user clicks or scans the link, the tracker records analytics (like time, location, and device) before seamlessly redirecting them to WhatsApp. This data is essential for measuring the effectiveness of digital ads, social media posts, and offline marketing efforts.',
    faq: [
      {
        question: "Can I track a standard wa.me link?",
        answer: "No, standard WhatsApp links do not provide built-in analytics. You must use a link shortening and tracking service (like ours) to monitor click data."
      },
      {
        question: "What kind of data does the tracker collect?",
        answer: "Our tracker records the number of clicks/scans, the date and time of engagement, the geographic location of the user (country, where available), and the device type used."
      },
      {
        question: "Does the tracking delay the chat opening?",
        answer: "The redirection happens in milliseconds. Users experience a nearly instantaneous transition from clicking the link to opening the WhatsApp application."
      }
    ]
  });

  const stepByStep = [
    "Create a free account and log in to your dashboard.",
    "Click 'Create Campaign' and enter your destination WhatsApp number and message.",
    "The system will generate a unique, short tracking link (e.g., link2whatsapp.com/go/abc).",
    "Share this short link in your marketing materials instead of the standard wa.me link.",
    "Monitor real-time analytics in your dashboard to see how many people are clicking."
  ];

  const examples = [
    { term: "Raw Link (No Tracking)", definition: "https://wa.me/1234567890?text=Hello" },
    { term: "Trackable Short Link", definition: "https://link2whatsapp.com/go/a1b2c3" },
    { term: "Trackable QR Code", definition: "A QR code that embeds the trackable short link, allowing you to count physical scans." }
  ];

  const useCases = [
    { title: "Facebook & Google Ads", description: "Use trackable links as the destination for paid campaigns to see exactly which ads are driving WhatsApp conversations." },
    { title: "A/B Testing", description: "Create multiple tracking links for different Instagram bio variations to see which wording generates more clicks." },
    { title: "Influencer Marketing", description: "Provide unique tracking links to different affiliates or influencers to measure their individual performance." },
    { title: "Print Media Tracking", description: "Place dynamic QR codes on flyers and measure the scan rate of specific geographic regions." }
  ];

  const importantNotes = [
    "Tracking links require an active internet connection to redirect properly.",
    "Do not change the destination number of a campaign if you want consistent historical data; create a new campaign instead.",
    "Our analytics dashboard respects user privacy by aggregating data without capturing personal identifiable information (PII) before they enter WhatsApp."
  ];

  const relatedTools = [
    { name: 'WhatsApp Link Generator', url: '/whatsapp-link-generator' },
    { name: 'WhatsApp QR Code Generator', url: '/whatsapp-qr-code-generator' },
    { name: 'WhatsApp Button Generator', url: '/whatsapp-button-generator' }
  ];

  return (
    <div className="flex flex-col min-h-screen bg-[#F7FAF8]">
      <SeoPageStructure 
        content={content} 
        howItWorks="Instead of sending users directly to WhatsApp's servers, our system creates an intermediary short URL. When clicked, the user hits our analytics server, which instantly logs the interaction metadata. The server then issues a temporary redirect to the final wa.me destination, opening the WhatsApp app seamlessly."
        stepByStep={stepByStep}
        examples={examples}
        useCases={useCases}
        importantNotes={importantNotes}
        relatedTools={relatedTools}
      >
        <div className="max-w-4xl mx-auto py-12 text-center bg-white border border-gray-200 rounded-xl shadow-sm mb-12">
          <h3 className="text-2xl font-bold text-gray-900 mb-4">Start Tracking Your Campaigns</h3>
          <p className="text-gray-600 mb-8 max-w-lg mx-auto">
            Get access to real-time click analytics, QR codes and campaign grouping.
          </p>
          <Link href="/register" className="inline-flex items-center justify-center px-8 py-4 bg-brand text-brand-ink font-bold rounded-full hover:bg-brand-deep hover:text-white transition-colors text-lg shadow-lg hover:shadow-xl transform hover:-translate-y-1">
            Create Free Account
          </Link>
          <p className="mt-4 text-sm text-gray-500">
            Already have an account? <Link href="/login" className="text-[#25D366] hover:underline font-medium">Log in</Link>
          </p>
        </div>
      </SeoPageStructure>
    </div>
  );
}
