import { pageMetadata } from '@/lib/seo';

export const metadata = pageMetadata({
  title: 'Contact Us | Link2WhatsApp',
  description: 'Get in touch with the Link2WhatsApp team for support, business inquiries, or general questions.',
  slug: '/contact',
});

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ success?: string }> }) {
  const resolvedParams = await searchParams;
  const isSuccess = resolvedParams.success === 'true';

  return (
    <div className="min-h-screen bg-gray-50 pt-10 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl shadow-sm border border-gray-200 p-8 md:p-12">
        <h1 className="text-4xl font-extrabold text-gray-900 mb-4 text-center">Contact Us</h1>
        <p className="text-center text-gray-600 mb-6 max-w-xl mx-auto">
          Have a question about our tools, need support with your account, or want to discuss enterprise features? Send us a message and we'll get back to you as soon as possible.
        </p>
        <p className="text-center text-gray-600 mb-10">
          You can also email us directly at <a href="mailto:hello@vitenest.com" className="text-[#25D366] font-semibold hover:underline">hello@vitenest.com</a>
        </p>

        {isSuccess && (
          <div className="mb-8 p-4 bg-[#E8F8F0] border border-[#25D366] rounded-lg text-center">
            <h3 className="text-[#075E54] font-bold text-lg mb-1">Message Sent Successfully!</h3>
            <p className="text-[#128C7E]">Thank you for contacting us. We will get back to you shortly.</p>
          </div>
        )}
        
        <form className="space-y-6 max-w-lg mx-auto" action="/api/contact" method="POST">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="firstName" className="block text-sm font-semibold text-gray-800 mb-2">First Name</label>
              <input 
                type="text" 
                id="firstName" 
                name="firstName" 
                required 
                className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-gray-50"
              />
            </div>
            <div>
              <label htmlFor="lastName" className="block text-sm font-semibold text-gray-800 mb-2">Last Name</label>
              <input 
                type="text" 
                id="lastName" 
                name="lastName" 
                required 
                className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-gray-50"
              />
            </div>
          </div>
          
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-gray-800 mb-2">Email Address</label>
            <input 
              type="email" 
              id="email" 
              name="email" 
              required 
              className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-gray-50"
            />
          </div>

          <div>
            <label htmlFor="reason" className="block text-sm font-semibold text-gray-800 mb-2">Reason for Contact</label>
            <select 
              id="reason" 
              name="reason" 
              className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-gray-50"
            >
              <option value="support">Technical Support</option>
              <option value="billing">Billing Inquiry</option>
              <option value="abuse">Report Abuse/Malicious Link</option>
              <option value="other">Other / General Question</option>
            </select>
          </div>
          
          <div>
            <label htmlFor="message" className="block text-sm font-semibold text-gray-800 mb-2">Message</label>
            <textarea 
              id="message" 
              name="message" 
              rows={5} 
              required 
              className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-gray-50 resize-none"
            ></textarea>
          </div>
          
          <button 
            type="submit" 
            className="w-full bg-[#25D366] text-white font-bold py-3 px-8 rounded-lg hover:bg-[#128C7E] transition-colors shadow-sm"
          >
            Send Message
          </button>
        </form>
      </div>
    </div>
  );
}
