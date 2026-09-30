'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { CountrySelect } from '@/components/CountrySelect';
import { GeneratorTrackingPromo } from '@/components/shared/GeneratorTrackingPromo';
import { AdUnit } from '@/components/ads/AdUnit';

export function LinkGenerator() {
  const { status } = useSession();
  const isLoggedIn = status === 'authenticated';
  
  const [countryCode, setCountryCode] = useState('+1');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [campaign, setCampaign] = useState('');
  const [name, setName] = useState('');
  
  const [campaigns, setCampaigns] = useState<{ id: string; name: string }[]>([]);
  const [generatedLink, setGeneratedLink] = useState('');
  const [isGenerating, setIsGenerating] = useState(false);
  const [enableTracking, setEnableTracking] = useState(false);
  const [showCampaignFields, setShowCampaignFields] = useState(false);

  // Fetch campaigns
  useEffect(() => {
    if (isLoggedIn) {
      fetch('/api/campaigns')
        .then(res => res.json())
        .then(data => {
          if (data.campaigns) setCampaigns(data.campaigns);
        })
        .catch(console.error);
    }
  }, [isLoggedIn]);
  
  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!phoneNumber) return;
    
    setIsGenerating(true);
    // Clean phone number
    const cleanPhone = (countryCode + phoneNumber).replace(/\D/g, '');
    let url = `https://wa.me/${cleanPhone}`;
    
    if (message) {
      url += `?text=${encodeURIComponent(message)}`;
    }
    
    if (isLoggedIn && enableTracking) {
      try {
        const res = await fetch('/api/links', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ targetUrl: url, type: 'LINK', campaign: campaign || null, name: name || null }),
        });
        if (res.ok) {
          const data = await res.json();
          url = data.shortUrl; // use short URL for tracking
        }
      } catch (err) {
        console.error('Failed to auto-save link', err);
      }
    }
    
    setGeneratedLink(url);
    setIsGenerating(false);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedLink);
    alert('Link copied to clipboard!');
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 max-w-2xl mx-auto border border-gray-100">
      {!generatedLink ? (
        <form 
          onSubmit={handleGenerate} 
          className="space-y-6 text-left"
          toolname="generate_whatsapp_link"
          tooldescription="Generate a custom WhatsApp wa.me link with a predefined message."
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-1">
              <label className="block text-sm font-medium text-gray-700 mb-2">Country</label>
              <CountrySelect 
                value={countryCode}
                onChange={setCountryCode}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-medium text-gray-700 mb-2 flex justify-between">
                Phone number
                {phoneNumber && phoneNumber.replace(/\D/g, '').length < 6 && (
                  <span className="text-red-500 text-xs font-semibold animate-pulse">Invalid phone number</span>
                )}
              </label>
              <input 
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="e.g. 555 123 4567"
                required
                name="phoneNumber"
                toolparamdescription="The phone number without the country code."
                className={`w-full rounded-lg shadow-sm focus:ring-[#25D366] py-3 px-4 border transition-colors ${
                  phoneNumber && phoneNumber.replace(/\D/g, '').length < 6 
                    ? 'border-red-300 focus:border-red-500 bg-red-50 text-red-900' 
                    : 'border-gray-300 focus:border-[#25D366] text-gray-900 placeholder-gray-400'
                }`}
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2 flex justify-between items-end">
              Pre-filled message (Optional)
              {!message && phoneNumber.replace(/\D/g, '').length >= 6 && (
                <span className="text-yellow-600 text-xs font-medium bg-yellow-50 px-2 py-1 rounded border border-yellow-100">
                  Tip: A message increases replies by 40%
                </span>
              )}
            </label>
            <textarea 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hello! I'm interested in..."
              rows={3}
              name="message"
              toolparamdescription="The pre-filled message text to include in the WhatsApp link."
              className="w-full border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 border resize-none text-gray-900 placeholder-gray-400"
            ></textarea>
          </div>

          {isLoggedIn && (
            <div className="bg-[#F7FAF8] border border-[#DCF8C6] rounded-xl p-5 space-y-4">
              <label className="flex items-center cursor-pointer">
                <div className="relative">
                  <input 
                    type="checkbox" 
                    className="sr-only" 
                    checked={enableTracking}
                    onChange={(e) => setEnableTracking(e.target.checked)}
                  />
                  <div className={`block w-10 h-6 rounded-full transition-colors ${enableTracking ? 'bg-[#25D366]' : 'bg-gray-300'}`}></div>
                  <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${enableTracking ? 'transform translate-x-4' : ''}`}></div>
                </div>
                <div className="ml-3">
                  <div className="text-sm font-semibold text-gray-900">
                    Enable Analytics & Tracking
                  </div>
                  <div className="text-xs text-gray-500">Create a shortlink to track clicks, location, and devices</div>
                </div>
              </label>

              {enableTracking && (
                <div className="pt-4 mt-4 border-t border-gray-200">
                  <label className="flex items-center cursor-pointer mb-3">
                    <input 
                      type="checkbox" 
                      className="rounded border-gray-300 text-[#25D366] focus:ring-[#25D366] w-4 h-4 mr-2 cursor-pointer"
                      checked={showCampaignFields}
                      onChange={(e) => {
                        setShowCampaignFields(e.target.checked);
                        if (!e.target.checked) {
                          setCampaign('');
                          setName('');
                        }
                      }}
                    />
                    <span className="text-sm font-medium text-gray-800">Launch as Campaign (Optional)</span>
                  </label>

                  {showCampaignFields && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-6 border-l-2 border-gray-100 ml-1">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 flex justify-between">
                          Campaign Name
                        </label>
                        <select 
                          value={campaign}
                          onChange={(e) => setCampaign(e.target.value)}
                          className="w-full border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 border text-gray-900 appearance-none bg-white"
                        >
                          <option value="">No Campaign</option>
                          {campaigns.map(c => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-2 flex justify-between">
                          Internal Name
                        </label>
                        <input 
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Main Support Line"
                          className="w-full border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 border text-gray-900 bg-white"
                        />
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
          
          <button 
            type="submit"
            disabled={!phoneNumber || phoneNumber.replace(/\D/g, '').length < 6}
            className="w-full bg-[#25D366] disabled:bg-[#A7E9C3] disabled:cursor-not-allowed text-white font-bold text-lg py-4 rounded-lg hover:bg-[#128C7E] transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366]"
          >
            Generate WhatsApp Link
          </button>
          <GeneratorTrackingPromo isLoggedIn={isLoggedIn} />
        </form>
      ) : (
        <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-12 h-12 rounded-full bg-[#DCF8C6] text-[#128C7E] mb-4">
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-2xl font-bold text-gray-900 mb-2">Your WhatsApp Link Is Ready</h3>
            <div className="bg-gray-50 p-4 rounded-lg break-all border border-gray-200 text-gray-800 font-mono text-sm mb-6 text-left">
              {generatedLink}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button 
              onClick={handleCopy}
              className="bg-gray-900 text-white font-medium py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
              Copy Link
            </button>
            <a 
              href={generatedLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white font-medium py-3 px-4 rounded-lg hover:bg-[#128C7E] transition-colors flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              Open WhatsApp
            </a>
            <Link 
              href={`/whatsapp-qr-code-generator?link=${encodeURIComponent(generatedLink)}`}
              className="bg-white text-gray-700 border border-gray-300 font-medium py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>
              Generate QR
            </Link>
            <button 
              onClick={() => alert('Download QR logic')}
              className="bg-white text-gray-700 border border-gray-300 font-medium py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" /></svg>
              Download QR
            </button>
          </div>
          
          <div className="mt-8 p-6 bg-[#F7FAF8] rounded-xl border border-[#DCF8C6] text-left">
            {isLoggedIn && enableTracking ? (
              <div className="flex flex-col sm:flex-row items-center justify-between">
                <div>
                  <div className="flex items-center text-[#075E54] font-bold mb-1">
                    <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                    Tracking enabled
                  </div>
                  <p className="text-gray-600 text-sm">This link has been added to your dashboard.</p>
                </div>
                <Link href="/dashboard" className="mt-4 sm:mt-0 bg-[#075E54] text-white px-5 py-2 rounded font-medium hover:bg-[#128C7E] transition-colors">
                  View Analytics
                </Link>
              </div>
            ) : isLoggedIn && !enableTracking ? (
              <div className="flex flex-col sm:flex-row items-center justify-between">
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">You generated a direct, untracked link</h4>
                  <p className="text-gray-600 text-sm">It will not appear in your analytics dashboard.</p>
                </div>
                <button 
                  onClick={() => {
                    setGeneratedLink('');
                    setEnableTracking(true);
                  }} 
                  className="mt-4 sm:mt-0 bg-gray-800 text-white px-5 py-2 rounded font-medium hover:bg-gray-700 transition-colors whitespace-nowrap"
                >
                  Create Trackable Link
                </button>
              </div>
            ) : (
              <div className="flex flex-col sm:flex-row items-center justify-between">
                <div>
                  <h4 className="font-bold text-gray-900 mb-1">Want to track clicks, countries, devices and traffic sources?</h4>
                  <p className="text-gray-600 text-sm">Sign in to enable analytics.</p>
                </div>
                <Link href="/login" className="mt-4 sm:mt-0 bg-[#075E54] text-white px-5 py-2 rounded font-medium hover:bg-[#128C7E] transition-colors whitespace-nowrap">
                  Sign in to Track
                </Link>
              </div>
            )}
          </div>
          

          
          <div className="text-center pt-6">
            <button 
              onClick={() => {
                setGeneratedLink('');
                setMessage('');
                setPhoneNumber('');
              }}
              className="text-gray-500 hover:text-gray-900 font-medium text-sm underline"
            >
              Create another link
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
