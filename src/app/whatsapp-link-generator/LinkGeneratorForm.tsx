'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { CountrySelect } from '@/components/CountrySelect';

export function LinkGeneratorForm() {
  const { status } = useSession();
  const isLoggedIn = status === 'authenticated';
  
  const [countryCode, setCountryCode] = useState('+1');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  const [campaign, setCampaign] = useState('');
  const [name, setName] = useState('');
  
  const [campaigns, setCampaigns] = useState<{ id: string; name: string }[]>([]);
  const [generatedLink, setGeneratedLink] = useState('');
  const [error, setError] = useState('');
  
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

  // Hydrate from localStorage if returning from login
  useEffect(() => {
    const savedPending = localStorage.getItem('pendingWhatsAppLink');
    if (savedPending) {
      try {
        const data = JSON.parse(savedPending);
        setCountryCode(data.countryCode);
        setPhoneNumber(data.phoneNumber);
        setMessage(data.message);
        setCampaign(data.campaign);
        setName(data.name || '');
        setEnableTracking(true);
        
        // If they are now logged in, auto-generate and clear
        if (isLoggedIn) {
          generateUrl(data.countryCode, data.phoneNumber, data.message, true);
          localStorage.removeItem('pendingWhatsAppLink');
        }
      } catch (e) {
        // ignore JSON parse errors
      }
    }
  }, [isLoggedIn]);
  
  const generateUrl = async (country: string, phone: string, msg: string, track: boolean = enableTracking) => {
    // Validation
    const rawPhone = phone.replace(/[^0-9]/g, '');
    if (!rawPhone || rawPhone.length < 5) {
      setError('Please enter a valid phone number with only numbers.');
      return;
    }
    setError('');
    
    const cleanPhone = country.replace(/[^0-9]/g, '') + rawPhone;
    let url = `https://wa.me/${cleanPhone}`;
    
    if (msg.trim()) {
      url += `?text=${encodeURIComponent(msg.trim())}`;
    }
    
    setGeneratedLink(url);
    
    if (isLoggedIn && track) {
      try {
        const res = await fetch('/api/links', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ targetUrl: url, type: 'LINK', campaign: campaign || null, name: name || null }),
        });
        if (res.ok) {
          const data = await res.json();
          setGeneratedLink(data.shortUrl);
        }
      } catch (err) {
        console.error('Error auto-saving link:', err);
      }
    }
  };

  const handleGenerate = (e: React.FormEvent) => {
    e.preventDefault();
    generateUrl(countryCode, phoneNumber, message);
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(generatedLink);
    alert('Link copied to clipboard!');
  };

  const handleTrackClick = () => {
    if (!isLoggedIn) {
      // Save state to preserve it across login
      localStorage.setItem('pendingWhatsAppLink', JSON.stringify({
        countryCode,
        phoneNumber,
        message,
        campaign,
        name,
        generatedLink
      }));
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 md:p-8 max-w-3xl mx-auto mb-16">
      
      {!generatedLink ? (
        <form 
          onSubmit={handleGenerate} 
          className="space-y-6"
          toolname="generate_whatsapp_link"
          tooldescription="Generate a custom WhatsApp wa.me link with a predefined message and optional UTM tracking."
        >
          {error && (
            <div className="bg-red-50 text-red-700 p-4 rounded-lg border border-red-200 text-sm">
              {error}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              <label className="block text-sm font-semibold text-gray-800 mb-2">Country Code</label>
              <CountrySelect 
                value={countryCode}
                onChange={setCountryCode}
              />
            </div>
            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-gray-800 mb-2">Phone Number</label>
              <input 
                type="tel"
                value={phoneNumber}
                onChange={(e) => setPhoneNumber(e.target.value)}
                placeholder="e.g. 555 123 4567"
                required
                name="phoneNumber"
                toolparamdescription="The destination WhatsApp phone number"
                className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-gray-50 text-gray-900"
              />
              <p className="text-xs text-gray-500 mt-2">Exclude leading zeros, spaces, or brackets.</p>
            </div>
          </div>
          
          <div>
            <div className="flex justify-between mb-2">
              <label className="block text-sm font-semibold text-gray-800">Pre-filled Message</label>
              <span className="text-xs text-gray-500">Optional</span>
            </div>
            <textarea 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="e.g. Hello! I would like more information about..."
              rows={4}
              maxLength={1000}
              name="message"
              toolparamdescription="The pre-filled message text to include in the WhatsApp link."
              className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-gray-50 text-gray-900 resize-none"
            ></textarea>
            <p className="text-xs text-gray-500 mt-2 flex justify-end">{message.length}/1000</p>
          </div>

          {isLoggedIn && (
            <div className="bg-[#F7FAF8] border border-[#DCF8C6] rounded-xl p-5 space-y-4">
              <label className="flex items-center cursor-pointer">
                <div className="relative">
                  <input 
                    type="checkbox" 
                    className="sr-only" 
                    checked={enableTracking}
                    onChange={(e) => {
                      setEnableTracking(e.target.checked);
                      if (!e.target.checked) setCampaign('');
                    }}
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
                <div className="space-y-4 pt-4 mt-4 border-t border-gray-200">
                  <label className="flex items-center cursor-pointer mb-2">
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
                    <div className="space-y-4 pl-6 border-l-2 border-gray-100 ml-1">
                      <div>
                        <div className="flex justify-between mb-2">
                          <label className="block text-sm font-semibold text-gray-800">Campaign</label>
                          <Link href="/dashboard/campaigns/create" className="text-xs text-[#25D366] hover:underline">
                            + Create Campaign
                          </Link>
                        </div>
                        <select 
                          value={campaign}
                          onChange={(e) => setCampaign(e.target.value)}
                          className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-white text-gray-900 appearance-none"
                        >
                          <option value="">No Campaign</option>
                          {campaigns.map(c => (
                            <option key={c.id} value={c.id}>{c.name}</option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <div className="flex justify-between mb-2">
                          <label className="block text-sm font-semibold text-gray-800">Internal Link Name</label>
                          <span className="text-xs text-gray-500">Optional</span>
                        </div>
                        <input 
                          type="text"
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="e.g. Main Support Line"
                          className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-white text-gray-900"
                        />
                        <p className="text-xs text-[#25D366] mt-2">Will be saved to your dashboard automatically.</p>
                      </div>
                    </div>
                  )}
                </div>
              )}
            </div>
          )}
          
          <div className="pt-2">
            <button 
              type="submit"
              className="w-full bg-[#25D366] text-white font-bold text-lg py-4 rounded-lg hover:bg-[#128C7E] transition-all shadow-md focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366]"
            >
              Generate WhatsApp Link
            </button>
          </div>
        </form>
      ) : (
        <div className="space-y-8 animate-in fade-in duration-300">
          <div className="text-center">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-[#DCF8C6] text-[#128C7E] mb-4">
              <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
              </svg>
            </div>
            <h3 className="text-3xl font-bold text-gray-900 mb-2">Your WhatsApp Link Is Ready!</h3>
            
            <div className="mt-6 bg-gray-50 p-5 rounded-xl border border-gray-200 text-gray-800 font-mono text-sm md:text-base mb-6 text-left break-all shadow-inner">
              {generatedLink}
            </div>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <button 
              onClick={handleCopy}
              className="bg-gray-900 text-white font-semibold py-4 px-4 rounded-lg hover:bg-gray-800 transition-colors flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
              Copy Link
            </button>
            <a 
              href={generatedLink}
              target="_blank"
              rel="noopener noreferrer"
              className="bg-[#25D366] text-white font-semibold py-4 px-4 rounded-lg hover:bg-[#128C7E] transition-colors flex items-center justify-center shadow-sm"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" /></svg>
              Open WhatsApp
            </a>
            <Link 
              href={`/whatsapp-qr-code-generator?link=${encodeURIComponent(generatedLink)}`}
              className="bg-white text-gray-700 border border-gray-300 font-semibold py-4 px-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4v1m6 11h2m-6 0h-2v4m0-11v3m0 0h.01M12 12h4.01M16 20h4M4 12h4m12 0h.01M5 8h2a1 1 0 001-1V5a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1zm12 0h2a1 1 0 001-1V5a1 1 0 00-1-1h-2a1 1 0 00-1 1v2a1 1 0 001 1zM5 20h2a1 1 0 001-1v-2a1 1 0 00-1-1H5a1 1 0 00-1 1v2a1 1 0 001 1z" /></svg>
              Generate QR
            </Link>

            {/* If anonymous, "Create Trackable Link" prompts login. If logged in, no need for button as it's tracked automatically. */}
            {!isLoggedIn ? (
              <Link 
                href="/login?callbackUrl=/whatsapp-link-generator"
                onClick={handleTrackClick}
                className="bg-[#075E54] text-white font-semibold py-4 px-4 rounded-lg hover:bg-[#128C7E] transition-colors flex items-center justify-center shadow-sm"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                Create Trackable Link
              </Link>
            ) : (
              <Link 
                href="/dashboard"
                className="bg-white text-gray-700 border border-gray-300 font-semibold py-4 px-4 rounded-lg hover:bg-gray-50 transition-colors flex items-center justify-center"
              >
                <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" /></svg>
                View Analytics
              </Link>
            )}
          </div>
          
          <div className="mt-8">
            {isLoggedIn && enableTracking ? (
              <div className="p-5 bg-[#E8F8F0] rounded-xl border border-[#25D366] flex flex-col sm:flex-row items-center justify-between">
                <div className="flex items-center text-[#075E54] font-bold mb-2 sm:mb-0">
                  <svg className="w-6 h-6 mr-3 text-[#25D366]" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                  <div>
                    <div className="text-lg">✓ Tracking enabled</div>
                    <div className="text-sm font-normal text-[#128C7E]">This link is saved securely in your dashboard.</div>
                  </div>
                </div>
                <Link href="/dashboard" className="bg-[#075E54] text-white px-6 py-2 rounded-lg font-medium hover:bg-[#128C7E] transition-colors whitespace-nowrap">
                  View Analytics
                </Link>
              </div>
            ) : isLoggedIn && !enableTracking ? (
              <div className="p-5 bg-gray-50 rounded-xl border border-gray-200 text-center">
                <h4 className="font-bold text-gray-900 mb-2 text-lg">You generated a direct, untracked link</h4>
                <p className="text-gray-600 mb-4">It will not appear in your analytics dashboard.</p>
                <button 
                  onClick={() => {
                    setGeneratedLink('');
                    setEnableTracking(true);
                  }}
                  className="inline-block bg-gray-800 text-white px-8 py-3 rounded-lg font-semibold hover:bg-gray-700 transition-colors"
                >
                  Create Trackable Link Instead
                </button>
              </div>
            ) : (
              <div className="p-6 bg-gray-50 rounded-xl border border-gray-200 text-center">
                <h4 className="font-bold text-gray-900 mb-2 text-lg">Want analytics for this link?</h4>
                <p className="text-gray-600 mb-4">Sign in to track clicks, countries, devices and sources.</p>
                <Link 
                  href="/login?callbackUrl=/whatsapp-link-generator"
                  onClick={handleTrackClick}
                  className="inline-block bg-[#075E54] text-white px-8 py-3 rounded-lg font-semibold hover:bg-[#128C7E] transition-colors"
                >
                  Sign in to track clicks
                </Link>
              </div>
            )}
          </div>
          
          <div className="text-center pt-6 border-t border-gray-100">
            <button 
              onClick={() => {
                setGeneratedLink('');
                setMessage('');
                setPhoneNumber('');
                setCampaign('');
              }}
              className="text-gray-500 hover:text-gray-900 font-medium underline transition-colors"
            >
              Create another WhatsApp link
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
