'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import { useSession } from 'next-auth/react';
import { CountrySelect } from '@/components/CountrySelect';
import { GeneratorTrackingPromo } from '@/components/shared/GeneratorTrackingPromo';

export function WidgetGeneratorForm() {
  const { status } = useSession();
  const isLoggedIn = status === 'authenticated';

  // Config state
  const [countryCode, setCountryCode] = useState('+1');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [prefilledMessage, setPrefilledMessage] = useState('');
  
  // Widget appearance
  const [position, setPosition] = useState<'right'|'left'>('right');
  const [buttonText, setButtonText] = useState('Chat with us');
  const [showText, setShowText] = useState(true);
  
  // Greeting bubble
  const [showGreeting, setShowGreeting] = useState(true);
  const [greetingText, setGreetingText] = useState('Hi there! 👋 How can we help you?');
  const [greetingDelay, setGreetingDelay] = useState(2000);
  
  // Visibility
  const [showOnDesktop, setShowOnDesktop] = useState(true);
  const [showOnMobile, setShowOnMobile] = useState(true);
  
  // Output state
  const [generatedCode, setGeneratedCode] = useState('');
  const [activeTab, setActiveTab] = useState<'html'|'react'|'wordpress'|'shopify'>('html');
  const [campaign, setCampaign] = useState('');

  // Hydrate from localStorage
  useEffect(() => {
    const saved = localStorage.getItem('pendingWhatsAppWidget');
    if (saved) {
      try {
        const data = JSON.parse(saved);
        setCountryCode(data.countryCode || '+1');
        setPhoneNumber(data.phoneNumber || '');
        setButtonText(data.buttonText || 'Chat with us');
        setGreetingText(data.greetingText || '');
        setCampaign(data.campaign || '');
        
        if (isLoggedIn) {
          localStorage.removeItem('pendingWhatsAppWidget');
        }
      } catch (e) {}
    }
  }, [isLoggedIn]);

  const generateWidgetUrl = () => {
    const rawPhone = phoneNumber.replace(/[^0-9]/g, '');
    const cleanPhone = countryCode.replace(/[^0-9]/g, '') + rawPhone;
    let url = `https://wa.me/${cleanPhone || '1234567890'}`;
    if (prefilledMessage) {
      url += `?text=${encodeURIComponent(prefilledMessage)}`;
    }
    // If tracked, backend would generate a shortlink here
    return url;
  };

  const widgetUrl = generateWidgetUrl();

  const generateHtmlCode = (url: string) => {
    const visibilityClass = (!showOnDesktop && !showOnMobile) ? 'l2wa-hide-all' : !showOnDesktop ? 'l2wa-hide-desktop' : !showOnMobile ? 'l2wa-hide-mobile' : '';
    const posClass = position === 'right' ? 'l2wa-pos-right' : 'l2wa-pos-left';
    
    return `<!-- Link2WhatsApp Widget -->
<style>
.l2wa-widget { position: fixed; bottom: 24px; z-index: 99999; display: flex; flex-direction: column; gap: 12px; font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif; transition: all 0.3s; }
.l2wa-pos-right { right: 24px; align-items: flex-end; }
.l2wa-pos-left { left: 24px; align-items: flex-start; }
.l2wa-bubble { background: #fff; padding: 14px 18px; border-radius: 16px; box-shadow: 0 4px 16px rgba(0,0,0,0.1); color: #111827; font-size: 14px; font-weight: 500; display: none; position: relative; border: 1px solid #f3f4f6; max-width: 280px; line-height: 1.4; animation: l2wa-fade 0.3s ease-out; }
.l2wa-pos-right .l2wa-bubble { border-bottom-right-radius: 4px; }
.l2wa-pos-left .l2wa-bubble { border-bottom-left-radius: 4px; }
.l2wa-btn { background: #25D366; color: #fff; border-radius: 50px; padding: 14px 20px; display: flex; align-items: center; gap: 8px; text-decoration: none; box-shadow: 0 4px 14px rgba(37, 211, 102, 0.4); transition: transform 0.2s, background 0.2s; font-weight: 600; font-size: 15px;}
.l2wa-btn:hover { transform: scale(1.05); background: #22c35e; }
.l2wa-icon { width: 28px; height: 28px; fill: currentColor; flex-shrink: 0; }
@keyframes l2wa-fade { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
.l2wa-hide-all { display: none !important; }
@media (max-width: 768px) { .l2wa-hide-mobile { display: none !important; } .l2wa-widget { bottom: 16px; } .l2wa-pos-right { right: 16px; } .l2wa-pos-left { left: 16px; } }
@media (min-width: 769px) { .l2wa-hide-desktop { display: none !important; } }
</style>
<div class="l2wa-widget ${posClass} ${visibilityClass}" id="l2wa-widget">
  ${showGreeting ? `<div class="l2wa-bubble" id="l2wa-bubble">${greetingText}</div>` : ''}
  <a href="${url}" target="_blank" rel="noopener noreferrer" class="l2wa-btn">
    <svg class="l2wa-icon" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
    ${showText ? `<span>${buttonText}</span>` : ''}
  </a>
</div>
${showGreeting ? `<script>setTimeout(()=>{const b=document.getElementById('l2wa-bubble');if(b)b.style.display='block';},${greetingDelay});</script>` : ''}
<!-- End Link2WhatsApp Widget -->`;
  };

  const handleGenerate = async () => {
    let url = generateWidgetUrl();
    if (isLoggedIn) {
      try {
        const res = await fetch('/api/links', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ targetUrl: url, type: 'WIDGET', campaign }),
        });
        if (res.ok) {
          const data = await res.json();
          url = data.shortUrl;
        }
      } catch (e) {
        console.error('Failed to auto-save widget link', e);
      }
    }
    setGeneratedCode(generateHtmlCode(url));
  };

  const handleCopyCode = () => {
    navigator.clipboard.writeText(generatedCode);
    alert('Code copied to clipboard!');
  };

  const handleTrackClick = () => {
    if (!isLoggedIn) {
      localStorage.setItem('pendingWhatsAppWidget', JSON.stringify({
        countryCode, phoneNumber, buttonText, greetingText, campaign
      }));
    }
  };

  return (
    <div className="flex flex-col xl:flex-row gap-8 max-w-7xl mx-auto items-start">
      
      {/* LEFT: FORM CONTROLS */}
      <div className="w-full xl:w-1/2 flex flex-col space-y-6">
        <form 
          onSubmit={(e) => e.preventDefault()}
          className="bg-white rounded-2xl shadow-xl border border-gray-200 p-6 md:p-8"
          toolname="generate_whatsapp_widget"
          tooldescription="Generate a floating WhatsApp live chat widget code snippet for a website."
        >
          <h2 className="text-xl font-bold text-gray-900 mb-6 border-b pb-4">1. WhatsApp Details</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="md:col-span-1">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Country</label>
                <CountrySelect 
                  value={countryCode} 
                  onChange={setCountryCode}
                  className="!py-2 !px-3 text-sm"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-700 mb-1">Phone Number</label>
                <input 
                  type="tel" value={phoneNumber} onChange={(e) => setPhoneNumber(e.target.value)} placeholder="e.g. 555 123 4567"
                  name="phoneNumber"
                  toolparamdescription="The destination WhatsApp phone number"
                  className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] py-2 px-3 bg-gray-50 text-sm text-gray-900 placeholder-gray-400"
                />
              </div>
            </div>
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-1">Pre-filled WhatsApp Message (Optional)</label>
              <textarea 
                value={prefilledMessage} onChange={(e) => setPrefilledMessage(e.target.value)} placeholder="Message shown inside WhatsApp..."
                name="prefilledMessage"
                toolparamdescription="The optional pre-filled message text."
                rows={2} className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] py-2 px-3 bg-gray-50 text-sm text-gray-900 placeholder-gray-400 resize-none"
              ></textarea>
            </div>

            {isLoggedIn && (
              <div>
                <div className="flex justify-between mb-1">
                  <label className="block text-sm font-semibold text-gray-700">Campaign Name (Tracking)</label>
                  <span className="text-xs text-gray-500">Optional</span>
                </div>
                <input 
                  type="text"
                  value={campaign}
                  onChange={(e) => setCampaign(e.target.value)}
                  placeholder="e.g. Website Footer Widget"
                  className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] py-2 px-3 bg-gray-50 text-sm text-gray-900 placeholder-gray-400"
                />
                <p className="text-xs text-[#25D366] mt-1">Will be tracked in your analytics dashboard.</p>
              </div>
            )}
          </div>

          <h2 className="text-xl font-bold text-gray-900 mt-8 mb-6 border-b pb-4">2. Widget Appearance</h2>
          <div className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Position</label>
                <select value={position} onChange={(e) => setPosition(e.target.value as 'left'|'right')} className="w-full border-gray-300 rounded-lg py-2 px-3 bg-gray-50 text-sm text-gray-900">
                  <option value="right">Bottom Right</option>
                  <option value="left">Bottom Left</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Button Style</label>
                <select value={showText ? 'full' : 'icon'} onChange={(e) => setShowText(e.target.value === 'full')} className="w-full border-gray-300 rounded-lg py-2 px-3 bg-gray-50 text-sm text-gray-900">
                  <option value="full">Icon + Text</option>
                  <option value="icon">Icon Only</option>
                </select>
              </div>
            </div>

            {showText && (
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-1">Button Text</label>
                <input type="text" value={buttonText} onChange={(e) => setButtonText(e.target.value)} className="w-full border-gray-300 rounded-lg py-2 px-3 bg-gray-50 text-sm text-gray-900 placeholder-gray-400" />
              </div>
            )}

            <div className="pt-2 border-t border-gray-100 mt-4">
              <div className="flex items-center justify-between mb-2">
                <label className="block text-sm font-semibold text-gray-700">Greeting Bubble</label>
                <input type="checkbox" checked={showGreeting} onChange={(e) => setShowGreeting(e.target.checked)} className="rounded text-[#25D366] focus:ring-[#25D366]" />
              </div>
              
              {showGreeting && (
                <div className="space-y-4 bg-gray-50 p-4 rounded-lg mt-2 border border-gray-100">
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Greeting Text</label>
                    <input type="text" value={greetingText} onChange={(e) => setGreetingText(e.target.value)} className="w-full border-gray-300 rounded text-sm py-1.5 px-3 bg-white text-gray-900 placeholder-gray-400" placeholder="e.g. Hi there! 👋" />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-gray-600 mb-1">Delay (ms)</label>
                    <input type="number" value={greetingDelay} onChange={(e) => setGreetingDelay(Number(e.target.value))} className="w-full border-gray-300 rounded text-sm py-1.5 px-3 bg-white text-gray-900 placeholder-gray-400" placeholder="e.g. 2000" />
                  </div>
                </div>
              )}
            </div>

            <div className="pt-2 border-t border-gray-100 mt-4 grid grid-cols-2 gap-4">
              <div className="flex items-center">
                <input type="checkbox" id="desk" checked={showOnDesktop} onChange={(e) => setShowOnDesktop(e.target.checked)} className="rounded text-[#25D366] focus:ring-[#25D366] mr-2" />
                <label htmlFor="desk" className="text-sm font-medium text-gray-700">Show on Desktop</label>
              </div>
              <div className="flex items-center">
                <input type="checkbox" id="mob" checked={showOnMobile} onChange={(e) => setShowOnMobile(e.target.checked)} className="rounded text-[#25D366] focus:ring-[#25D366] mr-2" />
                <label htmlFor="mob" className="text-sm font-medium text-gray-700">Show on Mobile</label>
              </div>
            </div>
          </div>
          
          <button onClick={handleGenerate} className="w-full mt-8 bg-[#25D366] text-white font-bold text-lg py-4 rounded-lg hover:bg-[#128C7E] transition-all shadow-md">
            Generate Code
          </button>
        </form>

        {/* Tracking Promo */}
        <GeneratorTrackingPromo isLoggedIn={isLoggedIn} />
      </div>

      {/* RIGHT: PREVIEW & CODE */}
      <div className="w-full xl:w-1/2 flex flex-col space-y-6 sticky top-24">
        
        {/* Live Preview Pane */}
        <div className="bg-gray-200 rounded-2xl shadow-inner border border-gray-300 overflow-hidden relative h-[400px]">
          {/* Mock Website Background */}
          <div className="absolute top-0 left-0 w-full h-10 bg-white border-b border-gray-300 flex items-center px-4">
            <div className="flex space-x-2">
              <div className="w-3 h-3 rounded-full bg-red-400"></div>
              <div className="w-3 h-3 rounded-full bg-yellow-400"></div>
              <div className="w-3 h-3 rounded-full bg-green-400"></div>
            </div>
            <div className="ml-4 bg-gray-100 text-gray-400 text-xs px-3 py-1 rounded w-1/2 font-mono">example-website.com</div>
          </div>
          
          <div className="p-8 mt-10 opacity-30 pointer-events-none">
            <div className="w-1/3 h-8 bg-gray-400 rounded mb-4"></div>
            <div className="w-full h-4 bg-gray-400 rounded mb-2"></div>
            <div className="w-5/6 h-4 bg-gray-400 rounded mb-2"></div>
            <div className="w-4/6 h-4 bg-gray-400 rounded mb-8"></div>
            <div className="w-full h-48 bg-gray-300 rounded"></div>
          </div>
          
          {/* Active Preview rendered using same classes as generated */}
          <div className="absolute bottom-6 z-10 flex flex-col gap-3 font-sans" style={{ [position]: '24px', alignItems: position === 'right' ? 'flex-end' : 'flex-start' }}>
            {showGreeting && (
              <div className="bg-white px-4 py-3 rounded-2xl shadow-lg border border-gray-100 text-gray-800 text-sm font-medium" style={{ borderBottomRightRadius: position === 'right' ? '4px' : '16px', borderBottomLeftRadius: position === 'left' ? '4px' : '16px', maxWidth: '280px', lineHeight: 1.4 }}>
                {greetingText || 'Hi there!'}
              </div>
            )}
            <div className="bg-[#25D366] text-white rounded-full px-5 py-3 flex items-center gap-2 shadow-lg font-semibold text-sm cursor-pointer hover:bg-[#22c35e] transition-colors">
              <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>
              {showText && <span>{buttonText}</span>}
            </div>
          </div>
        </div>

        {/* Code Output Block */}
        {generatedCode && (
          <div className="bg-white rounded-2xl shadow-xl border border-gray-200 overflow-hidden animate-in fade-in slide-in-from-top-4 duration-300">
            <div className="flex border-b border-gray-200 bg-gray-50">
              <button onClick={() => setActiveTab('html')} className={`flex-1 py-3 text-sm font-medium ${activeTab === 'html' ? 'text-[#075E54] border-b-2 border-[#25D366] bg-white' : 'text-gray-500 hover:text-gray-700'}`}>HTML / JS</button>
              <button onClick={() => setActiveTab('wordpress')} className={`flex-1 py-3 text-sm font-medium ${activeTab === 'wordpress' ? 'text-[#075E54] border-b-2 border-[#25D366] bg-white' : 'text-gray-500 hover:text-gray-700'}`}>WordPress</button>
              <button onClick={() => setActiveTab('shopify')} className={`flex-1 py-3 text-sm font-medium ${activeTab === 'shopify' ? 'text-[#075E54] border-b-2 border-[#25D366] bg-white' : 'text-gray-500 hover:text-gray-700'}`}>Shopify</button>
              <button onClick={() => setActiveTab('react')} className={`flex-1 py-3 text-sm font-medium ${activeTab === 'react' ? 'text-[#075E54] border-b-2 border-[#25D366] bg-white' : 'text-gray-500 hover:text-gray-700'}`}>React</button>
            </div>
            
            <div className="p-4">
              {activeTab === 'html' && (
                <div className="text-sm text-gray-600 mb-3">Copy this code and paste it just before the closing <code>&lt;/body&gt;</code> tag of your website.</div>
              )}
              {activeTab === 'wordpress' && (
                <div className="text-sm text-gray-600 mb-3">In WordPress, go to <strong>Appearance &gt; Theme File Editor</strong>. Open <code>footer.php</code> and paste this code right before <code>&lt;/body&gt;</code>. Alternatively, use an "Insert Headers and Footers" plugin.</div>
              )}
              {activeTab === 'shopify' && (
                <div className="text-sm text-gray-600 mb-3">In Shopify, go to <strong>Online Store &gt; Themes &gt; Edit Code</strong>. Open <code>theme.liquid</code> and paste this code right before the closing <code>&lt;/body&gt;</code> tag.</div>
              )}
              {activeTab === 'react' && (
                <div className="text-sm text-gray-600 mb-3">Paste the CSS part into your global styles, and put the HTML inside your Root Layout or App component, changing `class` to `className`.</div>
              )}
              
              <div className="relative">
                <textarea 
                  readOnly 
                  value={generatedCode} 
                  className="w-full h-48 bg-gray-900 text-gray-100 font-mono text-xs p-4 rounded-lg border border-gray-700 focus:outline-none focus:ring-1 focus:ring-[#25D366]"
                />
                <button 
                  onClick={handleCopyCode}
                  className="absolute top-2 right-2 bg-gray-700 hover:bg-gray-600 text-white p-2 rounded shadow-sm transition-colors"
                  title="Copy to clipboard"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 5H6a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2v-1M8 5a2 2 0 002 2h2a2 2 0 002-2M8 5a2 2 0 012-2h2a2 2 0 012 2m0 0h2a2 2 0 012 2v3m2 4H10m0 0l3-3m-3 3l3 3" /></svg>
                </button>
              </div>
              
              <div className="mt-4 flex gap-3">
                <button onClick={handleCopyCode} className="flex-1 bg-gray-900 text-white font-medium py-3 px-4 rounded-lg hover:bg-gray-800 transition-colors">
                  Copy Code
                </button>
                <button className="flex-1 bg-white text-gray-700 border border-gray-300 font-medium py-3 px-4 rounded-lg hover:bg-gray-50 transition-colors">
                  Download .txt
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
