'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useSession } from 'next-auth/react';
import { messageTemplates, processTemplate, MessageCategory, MessageTone } from './templates';
import { GeneratorTrackingPromo } from '@/components/shared/GeneratorTrackingPromo';

export function MessageGeneratorForm({ initialCategory = 'General' }: { initialCategory?: MessageCategory }) {
  const router = useRouter();
  const { status } = useSession();
  const isLoggedIn = status === 'authenticated';

  // Inputs
  const [category, setCategory] = useState<MessageCategory>(initialCategory);
  const [tone, setTone] = useState<MessageTone>('Professional');
  const [language, setLanguage] = useState<'English'|'Spanish'>('English');
  const [customerName, setCustomerName] = useState('');
  const [productService, setProductService] = useState('');
  const [offer, setOffer] = useState('');

  // Edit State
  const [activeMessageIndex, setActiveMessageIndex] = useState(0);
  const [generatedMessages, setGeneratedMessages] = useState<string[]>([]);
  const [customizedMessage, setCustomizedMessage] = useState('');

  // All categories derived from template file
  const categories: MessageCategory[] = ['Sales', 'Customer Support', 'Real Estate', 'Restaurant', 'Ecommerce', 'Appointments', 'Bookings', 'Payments', 'Delivery', 'Follow-up', 'Marketing', 'General'];
  const tones: MessageTone[] = ['Professional', 'Friendly', 'Urgent', 'Casual'];

  useEffect(() => {
    generateMessages();
  }, [category, tone, language, customerName, productService, offer]);

  const generateMessages = () => {
    // Filter templates
    let matched = messageTemplates.filter(t => t.category === category && t.tone === tone);
    
    // Fallback if no exact match
    if (matched.length === 0) {
      matched = messageTemplates.filter(t => t.category === category);
    }
    if (matched.length === 0) {
      matched = messageTemplates.filter(t => t.tone === tone);
    }

    // Map to strings
    let results = matched.map(t => processTemplate(t.template, customerName, productService, offer));
    
    // Basic Spanish translation placeholder for demonstration
    if (language === 'Spanish') {
      results = results.map(r => r
        .replace('Hello', 'Hola')
        .replace('Hi', 'Hola')
        .replace('Hey', 'Oye')
        .replace('thank you', 'gracias')
        .replace('Thank you', 'Gracias')
      );
    }

    setGeneratedMessages(results);
    setCustomizedMessage(results[0] || '');
    setActiveMessageIndex(0);
  };

  const handleSelectMessage = (index: number) => {
    setActiveMessageIndex(index);
    setCustomizedMessage(generatedMessages[index]);
  };

  const handleCreateLink = () => {
    // Navigate to link generator with the customized message
    router.push(`/whatsapp-link-generator?message=${encodeURIComponent(customizedMessage)}`);
  };

  return (
    <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto items-start">
      
      {/* LEFT: INPUTS */}
      <div className="w-full lg:w-1/2 flex flex-col space-y-6">
        <form 
          onSubmit={(e) => e.preventDefault()}
          className="bg-white rounded-2xl shadow-lg shadow-brand-ink/5 border border-gray-200 p-6 md:p-8"
          toolname="generate_whatsapp_message"
          tooldescription="Generate and customize WhatsApp message templates for business communication."
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">1. Message Details</h2>
          
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Business Type / Purpose</label>
                <select 
                  value={category} 
                  name="category"
                  toolparamdescription="The type or purpose of the message."
                  onChange={e=>setCategory(e.target.value as MessageCategory)} 
                  className="w-full border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] py-2 px-3 bg-gray-50 text-sm text-gray-900"
                >
                  {categories.map(c => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Tone</label>
                <select 
                  value={tone} 
                  name="tone"
                  toolparamdescription="The tone of the message (Professional, Friendly, Urgent, Casual)."
                  onChange={e=>setTone(e.target.value as MessageTone)} 
                  className="w-full border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] py-2 px-3 bg-gray-50 text-sm text-gray-900"
                >
                  {tones.map(t => <option key={t} value={t}>{t}</option>)}
                </select>
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Language</label>
              <select value={language} onChange={e=>setLanguage(e.target.value as any)} className="w-full border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] py-2 px-3 bg-gray-50 text-sm text-gray-900">
                <option value="English">English</option>
                <option value="Spanish">Spanish</option>
              </select>
            </div>
            
            <hr className="border-gray-100" />

            <h3 className="text-sm font-bold text-gray-900 pt-2">Personalization (Optional)</h3>
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Customer Name</label>
              <input type="text" name="customerName" toolparamdescription="The name of the customer." value={customerName} onChange={e=>setCustomerName(e.target.value)} placeholder="e.g. John" className="w-full border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] py-2 px-3 bg-gray-50 text-sm text-gray-900 placeholder-gray-400" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Product, Service, or Topic</label>
              <input type="text" name="productService" toolparamdescription="The product or service mentioned." value={productService} onChange={e=>setProductService(e.target.value)} placeholder="e.g. your recent order" className="w-full border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] py-2 px-3 bg-gray-50 text-sm text-gray-900 placeholder-gray-400" />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Offer, Link, or Detail</label>
              <input type="text" name="offer" toolparamdescription="Any offer, link, or specific detail." value={offer} onChange={e=>setOffer(e.target.value)} placeholder="e.g. 20% off with code SAVE20" className="w-full border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] py-2 px-3 bg-gray-50 text-sm text-gray-900 placeholder-gray-400" />
            </div>
          </div>
        </form>
      </div>

      {/* RIGHT: RESULTS */}
      <div className="w-full lg:w-1/2 flex flex-col space-y-6">
        <div className="bg-[#E8F8F0] rounded-2xl shadow-inner border border-[#25D366] p-6 md:p-8">
          <h2 className="text-xl font-bold text-[#075E54] mb-4">2. Message Suggestions</h2>
          <p className="text-sm text-gray-600 mb-6">Select a template below to edit it.</p>
          
          <div className="space-y-3 max-h-[300px] overflow-y-auto pr-2 mb-6">
            {generatedMessages.length > 0 ? generatedMessages.map((msg, idx) => (
              <div 
                key={idx} 
                onClick={() => handleSelectMessage(idx)}
                className={`p-4 rounded-xl cursor-pointer transition-all border ${activeMessageIndex === idx ? 'bg-white border-[#25D366] shadow-md ring-1 ring-[#25D366]' : 'bg-[#F7FAF8] border-gray-200 hover:border-[#25D366]'}`}
              >
                <p className="text-sm text-gray-800 line-clamp-3">{msg}</p>
              </div>
            )) : (
              <div className="p-4 bg-white rounded-xl border border-gray-200 text-sm text-gray-500">
                No templates found for this combination. Please adjust filters.
              </div>
            )}
          </div>

          <h3 className="font-bold text-[#075E54] mb-2">3. Edit Final Message</h3>
          <textarea
            value={customizedMessage}
            onChange={(e) => setCustomizedMessage(e.target.value)}
            rows={5}
            className="w-full border-gray-300 rounded-xl shadow-sm focus:border-[#25D366] py-3 px-4 bg-white text-sm text-gray-900 placeholder-gray-400 resize-none mb-6"
            placeholder="Your message will appear here..."
          ></textarea>

          <button 
            onClick={handleCreateLink}
            disabled={!customizedMessage}
            className="w-full bg-brand text-brand-ink font-bold text-lg py-4 rounded-xl hover:bg-brand-deep hover:text-white transition-all shadow-md disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            Create WhatsApp Link &rarr;
          </button>

          <GeneratorTrackingPromo isLoggedIn={isLoggedIn} />
        </div>
      </div>

    </div>
  );
}
