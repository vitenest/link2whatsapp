'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
export type ButtonGeneratorMode = 'inline' | 'floating' | 'html';
import { useSession } from 'next-auth/react';
import { CountrySelect } from '@/components/CountrySelect';
import { CopyButton } from '@/components/shared/CopyButton';
import { buildWhatsAppUrl, isValidPhone } from '@/lib/whatsapp';
import { ResultStage } from '@/components/ads/ResultStage';
import { GenerateButton } from '@/components/shared/GenerateButton';
import { useToolDraft } from '@/lib/useToolDraft';
import { GeneratorTrackingPromo } from '@/components/shared/GeneratorTrackingPromo';

export function ButtonGeneratorForm({ initialMode = 'inline' }: { initialMode?: ButtonGeneratorMode }) {
  const { status } = useSession();
  const isLoggedIn = status === 'authenticated';
  
  const [mode, setMode] = useState<ButtonGeneratorMode>(initialMode);
  
  // WhatsApp Data
  const [countryCode, setCountryCode] = useState('+1');
  const [phoneNumber, setPhoneNumber] = useState('');
  const [message, setMessage] = useState('');
  
  // Base Appearance
  const [buttonText, setButtonText] = useState('Chat with us');
  
  // Inline specifics
  const [buttonStyle, setButtonStyle] = useState<'solid'|'outline'|'minimal'>('solid');
  const [size, setSize] = useState<'sm'|'md'|'lg'>('md');
  const [borderRadius, setBorderRadius] = useState<'square'|'rounded'|'pill'>('pill');
  const [showIcon, setShowIcon] = useState(true);
  
  // Floating specifics
  const [position, setPosition] = useState<'right'|'left'>('right');
  const [bottomSpacing, setBottomSpacing] = useState(24);
  const [iconOnly, setIconOnly] = useState(false);
  const [hideMobile, setHideMobile] = useState(false);
  const [hideDesktop, setHideDesktop] = useState(false);
  
  // HTML specifics
  const [htmlTag, setHtmlTag] = useState<'a'|'button'|'js'>('a');
  
  const [campaign, setCampaign] = useState('');

  useToolDraft({ dial: countryCode, phone: phoneNumber, message: message }, (draft) => {
    setCountryCode(draft.dial);
    setPhoneNumber(draft.phone);
    setMessage(draft.message);
  });

  const ctaPresets = ['Chat with us', 'Contact us', 'Ask us on WhatsApp', 'Get a quote', 'Book now', 'Order on WhatsApp'];

  const hasPhone = isValidPhone(countryCode, phoneNumber);
  const getUrl = () => buildWhatsAppUrl(countryCode, hasPhone ? phoneNumber : '1234567890', message);

  const [trackedUrl, setTrackedUrl] = useState('');
  
  // Auto-save debounced
  useEffect(() => {
    const url = getUrl();
    if (!isLoggedIn || !hasPhone) {
      setTrackedUrl('');
      return;
    }
    const timer = setTimeout(async () => {
      try {
        const res = await fetch('/api/links', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ targetUrl: url, type: 'LINK', campaign, reuse: true }),
        });
        if (res.ok) {
          const data = await res.json();
          setTrackedUrl(data.shortUrl);
        }
      } catch (e) {
        console.error('Failed to auto-save button link', e);
      }
    }, 1000);
    return () => clearTimeout(timer);
  }, [countryCode, phoneNumber, message, campaign, isLoggedIn]);

  const svgIcon = `<svg viewBox="0 0 24 24" style="width: 1.2em; height: 1.2em; fill: currentColor;"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.888-.788-1.487-1.761-1.66-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51a12.8 12.8 0 0 0-.57-.01c-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 0 1-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 0 1-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 0 1 2.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0 0 12.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 0 0 5.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 0 0-3.48-8.413Z"/></svg>`;

  const generateCode = () => {
    const url = trackedUrl || getUrl();
    
    if (mode === 'inline') {
      let bg = '#25D366';
      let color = '#ffffff';
      let border = 'none';
      
      if (buttonStyle === 'outline') {
        bg = 'transparent';
        color = '#25D366';
        border = '2px solid #25D366';
      } else if (buttonStyle === 'minimal') {
        bg = 'transparent';
        color = '#25D366';
        border = 'none';
      }

      const padding = size === 'sm' ? '8px 16px' : size === 'lg' ? '16px 32px' : '12px 24px';
      const fontSize = size === 'sm' ? '14px' : size === 'lg' ? '18px' : '16px';
      const rad = borderRadius === 'square' ? '0px' : borderRadius === 'rounded' ? '8px' : '50px';
      
      return `<a href="${url}" target="_blank" rel="noopener noreferrer" style="display: inline-flex; align-items: center; justify-content: center; gap: 8px; background-color: ${bg}; color: ${color}; border: ${border}; border-radius: ${rad}; padding: ${padding}; font-size: ${fontSize}; font-family: sans-serif; font-weight: 600; text-decoration: none; transition: opacity 0.2s; cursor: pointer;">
  ${showIcon ? svgIcon : ''}
  ${buttonText}
</a>`;
    } 
    else if (mode === 'floating') {
      const posClass = position === 'right' ? `right: 20px;` : `left: 20px;`;
      const mobileCSS = hideMobile ? `@media (max-width: 768px) { .wa-float { display: none !important; } }` : '';
      const deskCSS = hideDesktop ? `@media (min-width: 769px) { .wa-float { display: none !important; } }` : '';
      
      const padding = iconOnly ? '16px' : '12px 20px';
      const rad = '50px';
      
      return `<!-- WhatsApp Floating Button -->
<style>
.wa-float { position: fixed; bottom: ${bottomSpacing}px; ${posClass} z-index: 9999; display: flex; align-items: center; justify-content: center; gap: 8px; background-color: #25D366; color: #fff; border-radius: ${rad}; padding: ${padding}; font-size: 15px; font-family: sans-serif; font-weight: 600; text-decoration: none; box-shadow: 0 4px 12px rgba(37,211,102,0.4); transition: transform 0.2s; cursor: pointer; }
.wa-float:hover { transform: scale(1.05); }
${mobileCSS}
${deskCSS}
</style>
<a href="${url}" target="_blank" rel="noopener noreferrer" class="wa-float">
  ${svgIcon}
  ${!iconOnly ? `<span>${buttonText}</span>` : ''}
</a>`;
    }
    else {
      // HTML clean
      if (htmlTag === 'a') {
        return `<a href="${url}" target="_blank" rel="noopener noreferrer" class="whatsapp-btn">
  ${showIcon ? svgIcon : ''}
  <span>${buttonText}</span>
</a>`;
      } else if (htmlTag === 'button') {
        return `<button onclick="window.open('${url}', '_blank')" class="whatsapp-btn">
  ${showIcon ? svgIcon : ''}
  <span>${buttonText}</span>
</button>`;
      } else {
        return `<script>
  function openWhatsApp() {
    window.open('${url}', '_blank', 'noopener,noreferrer');
  }
</script>

<!-- Attach this to any element: onclick="openWhatsApp()" -->`;
      }
    }
  };

  const code = generateCode();

  const [run, setRun] = useState(0); // 0 until the visitor presses Generate
  const [readyRun, setReadyRun] = useState(0);
  const [error, setError] = useState('');
  const handleGenerate = () => {
    if (!hasPhone) {
      setError('Enter a valid phone number first, without the country code.');
      return;
    }
    setError('');
    setRun((n) => n + 1);
  };

  return (
    <div className="mx-auto max-w-6xl">
    <div className="flex flex-col lg:flex-row gap-8">
      
      <div className="w-full lg:w-1/2 flex flex-col space-y-6">
        <form 
          onSubmit={(e) => e.preventDefault()}
          className="card p-6 md:p-8"
          toolname="generate_whatsapp_button"
          tooldescription="Generate customizable HTML/CSS code for a WhatsApp chat button."
        >
          
          <div className="flex bg-gray-100 p-1 rounded-lg mb-8">
            <button type="button" onClick={() => setMode('inline')} className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${mode === 'inline' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}>Inline Button</button>
            <button type="button" onClick={() => setMode('floating')} className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${mode === 'floating' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}>Floating</button>
            <button type="button" onClick={() => setMode('html')} className={`flex-1 py-2 text-sm font-bold rounded-md transition-all ${mode === 'html' ? 'bg-white shadow-sm text-gray-900' : 'text-gray-500'}`}>Raw HTML</button>
          </div>

          <div className="space-y-4">
            <h3 className="font-bold text-gray-900 tracking-tight">1. Destination</h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="min-w-0">
                <label className="block text-xs font-semibold text-gray-700 mb-1">Country</label>
                <CountrySelect 
                  value={countryCode} 
                  onChange={setCountryCode}
                 
                />
              </div>
              <div className="min-w-0">
                <label className="block text-xs font-semibold text-gray-700 mb-1">Phone Number</label>
                <input 
                  type="tel" 
                  name="phoneNumber"
                  toolparamdescription="The destination WhatsApp phone number"
                  value={phoneNumber} 
                  onChange={e=>setPhoneNumber(e.target.value)} 
                  className="field" 
                  placeholder="555 123 4567" 
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-semibold text-gray-700 mb-1">Pre-filled Message (Optional)</label>
              <input 
                type="text" 
                name="message"
                toolparamdescription="The optional pre-filled message."
                value={message} 
                onChange={e=>setMessage(e.target.value)} 
                className="field" 
                placeholder="I'm interested in..." 
              />
            </div>

            {isLoggedIn && (
              <div className="mt-4">
                <div className="flex justify-between mb-1">
                  <label className="block text-xs font-semibold text-gray-700">Campaign Name (Tracking)</label>
                  <span className="text-[10px] text-gray-500">Optional</span>
                </div>
                <input 
                  type="text" 
                  value={campaign} 
                  onChange={e=>setCampaign(e.target.value)} 
                  className="field" 
                  placeholder="e.g. Website Hero Button" 
                />
                <p className="text-[10px] text-brand-deep mt-1">Will be tracked in your analytics dashboard.</p>
              </div>
            )}
          </div>

          <div className="space-y-4 mt-8">
            <h3 className="font-bold text-gray-900 tracking-tight">2. CTA Text</h3>
            <div>
              <input type="text" value={buttonText} onChange={e=>setButtonText(e.target.value)} className="field mb-3" />
              <div className="flex flex-wrap gap-2">
                {ctaPresets.map(cta => (
                  <button type="button" key={cta} onClick={() => setButtonText(cta)} className="text-xs bg-gray-100 hover:bg-gray-200 text-gray-700 py-1 px-3 rounded-full transition-colors">
                    {cta}
                  </button>
                ))}
              </div>
            </div>
          </div>

          {mode === 'inline' && (
            <div className="space-y-4 mt-8">
              <h3 className="font-bold text-gray-900 tracking-tight">3. Styling</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Style</label>
                  <select value={buttonStyle} onChange={e=>setButtonStyle(e.target.value as any)} className="field">
                    <option value="solid">Solid Background</option>
                    <option value="outline">Outline</option>
                    <option value="minimal">Minimal / Text Only</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Size</label>
                  <select value={size} onChange={e=>setSize(e.target.value as any)} className="field">
                    <option value="sm">Small</option>
                    <option value="md">Medium</option>
                    <option value="lg">Large</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Border Radius</label>
                  <select value={borderRadius} onChange={e=>setBorderRadius(e.target.value as any)} className="field">
                    <option value="square">Square</option>
                    <option value="rounded">Rounded</option>
                    <option value="pill">Pill</option>
                  </select>
                </div>
                <div className="flex items-center pt-5">
                  <input type="checkbox" id="icon" checked={showIcon} onChange={e=>setShowIcon(e.target.checked)} className="mr-2 h-4 w-4 accent-brand-dark" />
                  <label htmlFor="icon" className="text-sm font-medium">Show WhatsApp Icon</label>
                </div>
              </div>
            </div>
          )}

          {mode === 'floating' && (
            <div className="space-y-4 mt-8">
              <h3 className="font-bold text-gray-900 tracking-tight">3. Floating Options</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Position</label>
                  <select value={position} onChange={e=>setPosition(e.target.value as any)} className="field">
                    <option value="right">Bottom Right</option>
                    <option value="left">Bottom Left</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Bottom Spacing (px)</label>
                  <input type="number" value={bottomSpacing} onChange={e=>setBottomSpacing(Number(e.target.value))} className="field" />
                </div>
                <div className="col-span-2 flex flex-col gap-2 pt-2">
                  <label className="flex items-center">
                    <input type="checkbox" checked={iconOnly} onChange={e=>setIconOnly(e.target.checked)} className="mr-2 h-4 w-4 accent-brand-dark" />
                    <span className="text-sm">Icon Only (Hide text)</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" checked={hideMobile} onChange={e=>setHideMobile(e.target.checked)} className="mr-2 h-4 w-4 accent-brand-dark" />
                    <span className="text-sm">Hide on Mobile</span>
                  </label>
                  <label className="flex items-center">
                    <input type="checkbox" checked={hideDesktop} onChange={e=>setHideDesktop(e.target.checked)} className="mr-2 h-4 w-4 accent-brand-dark" />
                    <span className="text-sm">Hide on Desktop</span>
                  </label>
                </div>
              </div>
            </div>
          )}

          {mode === 'html' && (
            <div className="space-y-4 mt-8">
              <h3 className="font-bold text-gray-900 tracking-tight">3. HTML Options</h3>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-700 mb-1">Format</label>
                  <select value={htmlTag} onChange={e=>setHtmlTag(e.target.value as any)} className="field">
                    <option value="a">&lt;a&gt; (Link)</option>
                    <option value="button">&lt;button&gt; (Script)</option>
                    <option value="js">JavaScript Snippet</option>
                  </select>
                </div>
                <div className="flex items-center pt-5">
                  <input type="checkbox" id="iconHtml" checked={showIcon} onChange={e=>setShowIcon(e.target.checked)} className="mr-2 h-4 w-4 accent-brand-dark" disabled={htmlTag === 'js'} />
                  <label htmlFor="iconHtml" className={`text-sm font-medium ${htmlTag === 'js' ? 'text-gray-400' : ''}`}>Include SVG Icon</label>
                </div>
              </div>
            </div>
          )}
          
          <GeneratorTrackingPromo isLoggedIn={isLoggedIn} />
        </form>
      </div>

      <div className="w-full lg:w-1/2 flex flex-col space-y-6">
        {/* PREVIEW */}
        <div className="card p-8 text-center min-h-[250px] flex flex-col items-center justify-center relative overflow-hidden ">
          <h3 className="absolute top-4 left-4 text-xs font-bold text-gray-400 uppercase tracking-widest">Live Preview</h3>
          
          {mode === 'inline' && (
            <div dangerouslySetInnerHTML={{ __html: code }} className="mt-4" />
          )}

          {mode === 'floating' && (
            <div className="w-full h-full relative">
              <div className="absolute inset-0 pointer-events-none p-6 opacity-30 flex flex-col">
                <div className="w-1/3 h-6 bg-gray-400 rounded mb-4"></div>
                <div className="w-full h-3 bg-gray-400 rounded mb-2"></div>
                <div className="w-5/6 h-3 bg-gray-400 rounded mb-2"></div>
                <div className="w-4/6 h-3 bg-gray-400 rounded mb-8"></div>
                <div className="w-full h-32 bg-gray-300 rounded"></div>
              </div>
              <div dangerouslySetInnerHTML={{ __html: code.replace('position: fixed;', 'position: absolute;') }} />
            </div>
          )}

          {mode === 'html' && (
            <div className="text-gray-500 italic text-sm">
              Raw HTML mode generates unstyled markup intended for developers applying their own CSS classes.
            </div>
          )}
        </div>

        <GenerateButton type="button" busy={run !== readyRun && hasPhone} onClick={handleGenerate}>Generate button code</GenerateButton>
        {error && !hasPhone && <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-800">{error}</p>}
      </div>
    </div>

      {run > 0 && hasPhone && (
        <ResultStage run={run} onReady={setReadyRun}>
        {/* CODE OUTPUT */}
        <div className="bg-gray-900 rounded-2xl shadow-xl border border-gray-800 overflow-hidden relative">
          <div className="bg-gray-800 px-4 py-3 flex justify-between items-center border-b border-gray-700">
            <span className="text-xs font-mono text-gray-400">Generated Code</span>
            <CopyButton text={code} label="Copy code" className="btn-primary px-4 py-2 text-sm shadow-none disabled:cursor-not-allowed disabled:opacity-60" />
          </div>
          <textarea 
            readOnly 
            value={code} 
            className="h-48 w-full resize-none bg-transparent p-4 font-mono text-sm text-gray-200 focus:outline-none"
          />
          {isLoggedIn && (
            <div className="bg-brand-soft border-t border-brand p-3 flex items-center justify-between">
              <div className="flex items-center text-brand-deep text-xs font-bold">
                <svg className="w-4 h-4 mr-2" fill="currentColor" viewBox="0 0 20 20"><path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" /></svg>
                Auto-saved and tracked securely
              </div>
            </div>
          )}
        </div>
        </ResultStage>
      )}
    </div>
  );
}
