import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Privacy Policy | Link2WhatsApp',
  description: 'Our privacy policy detailing how we handle account data, analytics, cookies, and tracking.',
  slug: '/privacy',
});

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-canvas pt-10 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto bg-white rounded-3xl border border-gray-200 p-8 md:p-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4">Privacy Policy</h1>
        <p className="text-gray-500 mb-8">Last Updated: October 2023</p>
        
        <div className="prose prose-lg prose-green max-w-none text-gray-700 prose-headings:text-gray-900 prose-p:text-gray-700 prose-strong:text-gray-900 prose-li:text-gray-700">
          <p className="mb-4">
            At Link2WhatsApp, we take your privacy seriously. This Privacy Policy explains how we collect, use, and protect your information when you use our services.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">1. Account Data</h2>
          <p className="mb-4">
            When you register for an account, we collect basic information necessary to provide the service, such as your email address and name. We use this information solely for authentication, account management, and communicating essential service updates. We do not sell your account data to third parties.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">2. Analytics and Tracking</h2>
          <p className="mb-4">
            Our core service involves tracking clicks on WhatsApp links and QR codes. When a user clicks a Link2WhatsApp short link, we collect telemetry data including:
          </p>
          <ul className="list-disc pl-5 my-4 space-y-2">
            <li>Approximate geographic location (Country/City level).</li>
            <li>Device type, operating system, and browser version.</li>
            <li>Referrer information (where the click originated from).</li>
          </ul>
          <p className="mb-4">
            <strong>Crucially:</strong> We employ privacy-conscious aggregation. We do not store raw IP addresses permanently. Instead, we use a one-way hashing algorithm (combining IP, user agent, and date) to count unique visitors while preserving individual anonymity.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">3. Cookies</h2>
          <p className="mb-4">
            We use cookies to maintain your session (keeping you logged in), enforce security (CSRF protection), and analyze how our website is used, for example with tools loaded through Google Tag Manager. You can control cookie preferences through your browser settings, though disabling essential cookies may prevent you from logging into your dashboard.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">4. Advertising</h2>
          <p className="mb-4">
            We may display advertisements on our free public tools. These ads may be delivered by advertising partners who may set cookies. These cookies allow the ad server to recognize your computer to deliver targeted advertisements. This privacy policy covers the use of cookies by Link2WhatsApp and does not cover the use of cookies by any advertisers.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">5. Data Retention</h2>
          <p className="mb-4">
            We retain account data for as long as your account is active. To prevent database bloat, raw click event data is automatically aggregated into anonymized daily summaries after 24 hours. The raw granular records are then permanently deleted.
          </p>

          <h2 className="text-2xl font-bold text-gray-900 mt-10 mb-4">6. Third-Party Services</h2>
          <p className="mb-4">
            We use third-party infrastructure to host our application (e.g., Vercel, standard cloud databases) and process authentication (e.g., Google OAuth). These providers are bound by strict data processing agreements. We are an independent utility and do not share any tracking or account data with Meta or WhatsApp.
          </p>
        </div>
      </div>
    </div>
  );
}
