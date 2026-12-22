import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Terms of Service | Link2WhatsApp',
  description: 'Terms of service, acceptable use policy, and abuse prevention guidelines.',
  slug: '/terms',
});

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-gray-50 pt-10 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Terms of Service</h1>
        <p className="text-gray-500 mb-8">Last Updated: October 2023</p>
        
        <div className="prose prose-lg prose-green max-w-none text-gray-700 prose-headings:text-gray-900 prose-p:text-gray-700 prose-strong:text-gray-900 prose-li:text-gray-700">
          <p className="mb-4">
            By using Link2WhatsApp, you agree to these terms. Please read them carefully.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">1. Acceptable Use</h2>
          <p className="mb-4">
            Link2WhatsApp provides tools to generate, customize, and track click-to-chat links and QR codes. You agree to use these tools only for lawful, legitimate business or personal communication. You are solely responsible for the content of the pre-filled messages and the destinations of the links you generate.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">2. Abuse and Malicious Links</h2>
          <p className="mb-4">
            You are strictly prohibited from using Link2WhatsApp to:
          </p>
          <ul className="list-disc pl-5 my-4 space-y-2">
            <li>Distribute spam, unsolicited marketing, or phishing campaigns.</li>
            <li>Mask the destination of malicious websites or malware.</li>
            <li>Harass, threaten, or defraud individuals.</li>
            <li>Attempt to bypass our rate limits or abuse our APIs (e.g., creating thousands of automated links).</li>
          </ul>
          <p className="mb-4">
            Our service restricts link destinations exclusively to official WhatsApp domains (wa.me, api.whatsapp.com). Any attempt to bypass this restriction to create an open redirector is a violation of these terms.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">3. Account Termination and Link Disabling</h2>
          <p className="mb-4">
            We reserve the right to monitor links generated on our platform. If we determine, in our sole discretion, that a link violates our Acceptable Use policy, we will immediately disable the link.
          </p>
          <p className="mb-4">
            We reserve the right to suspend or permanently terminate the account of any user found violating these terms, without prior notice or refund. If you encounter a malicious link using our service, please use our contact page to report abuse.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">4. Service Availability</h2>
          <p className="mb-4">
            While we strive for 99.9% uptime, Link2WhatsApp is provided on an "as is" and "as available" basis. We do not warrant that the service will be uninterrupted, timely, secure, or error-free. We are not liable for any lost revenue, missed leads, or damages resulting from the temporary unavailability of our redirect servers.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">5. Affiliation</h2>
          <p className="mb-4">
            Link2WhatsApp is an independent service. We are not affiliated with, endorsed by, or sponsored by WhatsApp LLC or Meta Platforms, Inc. "WhatsApp" is a registered trademark of WhatsApp LLC.
          </p>
        </div>
      </div>
    </div>
  );
}
