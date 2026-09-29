'use client';

import { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';

const QRCodeCanvas = dynamic(() => import('qrcode.react').then((mod) => mod.QRCodeCanvas), { ssr: false });
const QRCodeSVG = dynamic(() => import('qrcode.react').then((mod) => mod.QRCodeSVG), { ssr: false });
import { useSession } from 'next-auth/react';
import { CountrySelect } from '@/components/CountrySelect';
import { GeneratorTrackingPromo } from '@/components/shared/GeneratorTrackingPromo';

export function QrGeneratorForm() {
  const { status } = useSession();
  const isLoggedIn = status === 'authenticated';

  // Input State
  const [countryCode, setCountryCode] = useState('+1');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  
  // Customization State
  const [fgColor, setFgColor] = useState('#000000');
  const [bgColor, setBgColor] = useState('#ffffff');
  const [size, setSize] = useState(256);
  const [margin, setMargin] = useState(4);
  const [errorCorrection, setErrorCorrection] = useState<'L'|'M'|'Q'|'H'>('H');
  const [includeLogo, setIncludeLogo] = useState(true);
  const [campaign, setCampaign] = useState('');
  
  const [qrValue, setQrValue] = useState('');
  const qrRef = useRef<HTMLDivElement>(null);

  // Parse query params for initial state
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const urlParams = new URLSearchParams(window.location.search);
      const link = urlParams.get('link');
      if (link) {
        setQrValue(link);
      }
    }
  }, []);

  // Hydrate from localStorage
  useEffect(() => {
    const savedPending = localStorage.getItem('pendingWhatsAppQR');
    if (savedPending) {
      try {
        const data = JSON.parse(savedPending);
        setCountryCode(data.countryCode || '+1');
        setPhoneNumber(data.phoneNumber || '');
        setMessage(data.message || '');
        setCampaign(data.campaign || '');
        setQrValue(data.qrValue || '');
        
        if (isLoggedIn) {
          localStorage.removeItem('pendingWhatsAppQR');
        }
      } catch (e) {}
    }
  }, [isLoggedIn]);

  // Auto-update QR value on input change
  useEffect(() => {
    const rawPhone = phoneNumber.replace(/[^0-9]/g, '');
    if (rawPhone.length > 4) {
      const cleanPhone = countryCode.replace(/[^0-9]/g, '') + rawPhone;
      let url = `https://wa.me/${cleanPhone}`;
      if (message.trim()) {
        url += `?text=${encodeURIComponent(message.trim())}`;
      }
      
      if (!isLoggedIn) {
        setQrValue(url);
      } else {
        setQrValue(url); // Set raw immediately for preview responsiveness
        const timer = setTimeout(async () => {
          try {
            const res = await fetch('/api/links', {
              method: 'POST',
              headers: { 'Content-Type': 'application/json' },
              body: JSON.stringify({ targetUrl: url, type: 'QR', campaign }),
            });
            if (res.ok) {
              const data = await res.json();
              setQrValue(data.shortUrl);
            }
          } catch (e) {
            console.error('Failed to auto-save QR', e);
          }
        }, 1000);
        return () => clearTimeout(timer);
      }
    } else {
      setQrValue('');
    }
  }, [countryCode, phoneNumber, message, campaign, isLoggedIn]);

  const handleDownloadPNG = () => {
    const canvas = qrRef.current?.querySelector('canvas');
    if (!canvas) return;
    const url = canvas.toDataURL('image/png');
    const a = document.createElement('a');
    a.href = url;
    a.download = `whatsapp-qr-${Date.now()}.png`;
    a.click();
  };

  const handleDownloadSVG = () => {
    const svg = qrRef.current?.querySelector('svg');
    if (!svg) return;
    const svgData = new XMLSerializer().serializeToString(svg);
    const blob = new Blob([svgData], { type: 'image/svg+xml;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `whatsapp-qr-${Date.now()}.svg`;
    a.click();
    URL.revokeObjectURL(url);
  };

  const handleCopyLink = () => {
    if (qrValue) {
      navigator.clipboard.writeText(qrValue);
      alert('Link copied to clipboard!');
    }
  };

  const handleTrackClick = () => {
    if (!isLoggedIn) {
      localStorage.setItem('pendingWhatsAppQR', JSON.stringify({
        countryCode, phoneNumber, message, campaign, qrValue, fgColor, bgColor
      }));
    }
  };

  const hasContent = qrValue !== '';
  const displayValue = hasContent ? qrValue : 'https://wa.me/1234567890';

  const logoSettings = includeLogo ? {
    src: 'https://upload.wikimedia.org/wikipedia/commons/6/6b/WhatsApp.svg',
    height: size * 0.2,
    width: size * 0.2,
    excavate: true,
  } as any : undefined;

  return (
    <div className="flex flex-col lg:flex-row gap-8 max-w-6xl mx-auto items-start">
      
      {/* LEFT: FORM CONTROLS */}
      <div className="w-full lg:w-3/5 bg-white rounded-2xl shadow-xl border border-gray-200 p-6 md:p-8">
        <h2 className="text-2xl font-bold text-gray-900 mb-6">1. Setup WhatsApp Details</h2>
        
        <form 
          className="space-y-6" 
          onSubmit={(e) => e.preventDefault()}
          toolname="generate_whatsapp_qr"
          tooldescription="Generate a customizable WhatsApp QR code for a specific phone number and message."
        >
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="md:col-span-1">
              <label className="block text-sm font-semibold text-gray-800 mb-2">Country</label>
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
                name="phoneNumber"
                toolparamdescription="The destination WhatsApp phone number"
                className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-gray-50 text-gray-900 placeholder-gray-400"
              />
            </div>
          </div>
          
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">Pre-filled Message (Optional)</label>
            <textarea 
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Hello! I'm interested in..."
              rows={3}
              name="message"
              toolparamdescription="The pre-filled message text to include in the WhatsApp link."
              className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-gray-50 text-gray-900 placeholder-gray-400 resize-none"
            ></textarea>
          </div>
          
          {isLoggedIn && (
            <div>
              <div className="flex justify-between mb-2">
                <label className="block text-sm font-semibold text-gray-800">Campaign Name (Tracking)</label>
                <span className="text-xs text-gray-500">Optional</span>
              </div>
              <input 
                type="text"
                value={campaign}
                onChange={(e) => setCampaign(e.target.value)}
                placeholder="e.g. Menu QR, Storefront Window"
                className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-gray-50 text-gray-900 placeholder-gray-400"
              />
              <p className="text-xs text-[#25D366] mt-2">Will be tracked in your analytics dashboard.</p>
            </div>
          )}
        </form>

        <hr className="my-8 border-gray-200" />
        
        <h2 className="text-2xl font-bold text-gray-900 mb-6">2. Customize QR Style</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">Foreground Color</label>
            <div className="flex items-center space-x-3">
              <input 
                type="color" 
                value={fgColor} 
                onChange={(e) => setFgColor(e.target.value)} 
                className="h-10 w-16 p-1 bg-white border border-gray-300 rounded cursor-pointer"
              />
              <span className="text-sm text-gray-600 font-mono">{fgColor}</span>
            </div>
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">Background Color</label>
            <div className="flex items-center space-x-3">
              <input 
                type="color" 
                value={bgColor} 
                onChange={(e) => setBgColor(e.target.value)} 
                className="h-10 w-16 p-1 bg-white border border-gray-300 rounded cursor-pointer"
              />
              <span className="text-sm text-gray-600 font-mono">{bgColor}</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">QR Size</label>
            <select 
              value={size} 
              onChange={(e) => setSize(Number(e.target.value))}
              className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] py-2 px-3 bg-gray-50 text-sm text-gray-900"
            >
              <option value={128}>Small (128x128)</option>
              <option value={256}>Medium (256x256)</option>
              <option value={512}>Large (512x512)</option>
              <option value={1024}>Extra Large (1024x1024)</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-800 mb-2">Error Correction</label>
            <select 
              value={errorCorrection} 
              onChange={(e) => setErrorCorrection(e.target.value as any)}
              className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] py-2 px-3 bg-gray-50 text-sm text-gray-900"
            >
              <option value="L">Low (7%)</option>
              <option value="M">Medium (15%)</option>
              <option value="Q">Quartile (25%)</option>
              <option value="H">High (30%) - Recommended</option>
            </select>
          </div>

          <div className="md:col-span-2">
            <div className="flex justify-between">
              <label className="block text-sm font-semibold text-gray-800 mb-2">QR Margin (Padding)</label>
              <span className="text-sm text-gray-500">{margin}</span>
            </div>
            <input 
              type="range" 
              min="0" 
              max="10" 
              value={margin} 
              onChange={(e) => setMargin(Number(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-[#25D366]"
            />
          </div>
          
          <div className="md:col-span-2 flex items-center space-x-3 bg-gray-50 p-4 rounded-lg border border-gray-200">
            <input 
              type="checkbox" 
              id="includeLogo"
              checked={includeLogo}
              onChange={(e) => setIncludeLogo(e.target.checked)}
              className="w-5 h-5 text-[#25D366] focus:ring-[#25D366] border-gray-300 rounded"
            />
            <label htmlFor="includeLogo" className="text-sm font-semibold text-gray-800 cursor-pointer">Include WhatsApp Logo in Center</label>
          </div>
        </div>

        <GeneratorTrackingPromo isLoggedIn={isLoggedIn} />
      </div>

      {/* RIGHT: PREVIEW & ACTIONS */}
      <div className="w-full lg:w-2/5 flex flex-col space-y-6 sticky top-24">
        
        <div className="bg-white rounded-2xl shadow-xl border border-gray-200 p-8 text-center flex flex-col items-center">
          <h3 className="text-lg font-bold text-gray-900 mb-6">Live QR Preview</h3>
          
          {/* QR Code Container */}
          <div 
            ref={qrRef}
            className={`p-4 bg-white rounded-xl shadow-sm border border-gray-100 ${!hasContent ? 'opacity-40 grayscale' : ''}`}
            style={{ backgroundColor: bgColor }}
          >
            {/* Render both Canvas (for PNG) and SVG (for SVG) hidden/shown based on download intent, or just render Canvas for view, SVG hidden for download */}
            {/* To support both easily in UI, we can just render QRCodeCanvas and manually create SVG when needed, but qrcode.react exports both. Let's render Canvas for display. */}
            <QRCodeCanvas
              value={displayValue}
              size={size}
              fgColor={fgColor}
              bgColor={bgColor}
              level={errorCorrection}
              imageSettings={logoSettings}
              marginSize={margin}
            />
            <div className="hidden">
              <QRCodeSVG
                value={displayValue}
                size={1024} // High res for SVG download
                fgColor={fgColor}
                bgColor={bgColor}
                level={errorCorrection}
                imageSettings={includeLogo ? ({ ...logoSettings, width: 1024 * 0.2, height: 1024 * 0.2 } as any) : undefined}
                marginSize={margin}
              />
            </div>
          </div>
          
          {!hasContent && (
            <p className="text-sm text-amber-600 mt-4 font-medium">Enter a phone number to generate QR</p>
          )}

          <div className="w-full mt-8 grid grid-cols-2 gap-3">
            <button 
              onClick={handleDownloadPNG}
              disabled={!hasContent}
              className="group bg-slate-900 text-white font-semibold py-3.5 px-4 rounded-xl hover:bg-slate-800 shadow-md hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2 opacity-80 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              PNG
            </button>
            <button 
              onClick={handleDownloadSVG}
              disabled={!hasContent}
              className="group bg-white text-slate-800 border-2 border-slate-200 font-semibold py-3.5 px-4 rounded-xl hover:border-slate-300 hover:bg-slate-50 shadow-sm hover:shadow-md transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2 text-slate-400 group-hover:text-slate-600 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
              </svg>
              SVG
            </button>
            <button 
              onClick={handleCopyLink}
              disabled={!hasContent}
              className="col-span-2 bg-[#25D366] text-white font-medium py-3 px-4 rounded-lg hover:bg-[#128C7E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
            >
              <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1" /></svg>
              Copy WhatsApp Link
            </button>
          </div>
        </div>

        {/* TRACKING CTA */}
        <div className="bg-[#E8F8F0] border border-[#25D366] rounded-2xl shadow-sm p-6">
          {isLoggedIn ? (
            <div>
              <div className="flex items-center text-[#075E54] font-bold mb-2">
                <svg className="w-5 h-5 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                Tracking enabled
              </div>
              <p className="text-gray-700 text-sm mb-4">This QR code and link are tracked securely.</p>
              <Link href="/dashboard" className="block text-center bg-[#075E54] text-white py-2 rounded-lg font-medium hover:bg-[#128C7E] transition-colors">
                View Analytics
              </Link>
            </div>
          ) : (
            <div>
              <h4 className="font-bold text-[#075E54] mb-2 text-lg">Track QR Scans</h4>
              <p className="text-gray-700 text-sm mb-4">Sign in to track clicks, countries, devices and regions for this QR code.</p>
              <Link 
                href="/login?callbackUrl=/whatsapp-qr-code-generator"
                onClick={handleTrackClick}
                className="block text-center bg-[#075E54] text-white py-3 rounded-lg font-medium hover:bg-[#128C7E] transition-colors shadow-sm"
              >
                Sign in to Track
              </Link>
            </div>
          )}
        </div>

      </div>
    </div>
  );
}
