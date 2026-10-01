'use client';

import { useState } from 'react';
import { saveAdSlot } from './actions';

function parseCode(code: string) {
  const match = code.match(/<!-- \[IMAGE_AD\] (.+?) -->/);
  if (match) {
    try {
      const data = JSON.parse(match[1]);
      return { type: 'image', code, imageUrl: data.image, targetUrl: data.link };
    } catch(e) {}
  }
  return { type: 'code', code, imageUrl: '', targetUrl: '' };
}

function generateImageCode(imageUrl: string, targetUrl: string) {
  if (!imageUrl) return '';
  const data = JSON.stringify({ image: imageUrl, link: targetUrl });
  return `<!-- [IMAGE_AD] ${data} -->
<a href="${targetUrl}" target="_blank" rel="noopener noreferrer" style="display:block; text-align:center;">
  <img src="${imageUrl}" alt="Advertisement" style="max-width:100%; height:auto; display:inline-block; max-height: 250px;" />
</a>`;
}

export default function AdsForm({ adSlots }: { adSlots: Record<string, { desktopCode: string, mobileCode: string }> }) {
  const [loading, setLoading] = useState<string | null>(null);

  const slots = [
    { id: 'top', label: 'Top Banner Ad' },
    { id: 'bottom', label: 'Bottom Banner Ad' },
    { id: 'left', label: 'Left Side Ad' },
    { id: 'right', label: 'Right Side Ad' },
    { id: 'section', label: 'In-page Section Ad (Homepage)' }
  ];

  return (
    <div className="space-y-8">
      {slots.map((slot) => (
        <SlotEditor key={slot.id} slot={slot} initialData={adSlots[slot.id]} loading={loading} setLoading={setLoading} />
      ))}
    </div>
  );
}

function SlotEditor({ slot, initialData, loading, setLoading }: any) {
  const dParse = parseCode(initialData?.desktopCode || '');
  const mParse = parseCode(initialData?.mobileCode || '');

  const [desktopType, setDesktopType] = useState<'code'|'image'>(dParse.type as any);
  const [mobileType, setMobileType] = useState<'code'|'image'>(mParse.type as any);

  const [dCode, setDCode] = useState(dParse.code);
  const [dImage, setDImage] = useState(dParse.imageUrl);
  const [dLink, setDLink] = useState(dParse.targetUrl);

  const [mCode, setMCode] = useState(mParse.code);
  const [mImage, setMImage] = useState(mParse.imageUrl);
  const [mLink, setMLink] = useState(mParse.targetUrl);

  const handleSave = async () => {
    setLoading(slot.id);
    try {
      const finalDCode = desktopType === 'image' ? generateImageCode(dImage, dLink) : dCode;
      const finalMCode = mobileType === 'image' ? generateImageCode(mImage, mLink) : mCode;
      
      await saveAdSlot(slot.id, finalDCode, finalMCode);
      alert('Ad code saved successfully!');
    } catch (err) {
      alert('Failed to save ad code');
    }
    setLoading(null);
  };

  const renderEditor = (
    label: string, 
    type: 'code'|'image', setType: any, 
    code: string, setCode: any, 
    img: string, setImg: any, 
    link: string, setLink: any
  ) => (
    <div>
      <div className="flex items-center justify-between mb-2">
        <p className="text-sm font-semibold text-gray-700">{label}</p>
        <div className="flex gap-2">
          <button onClick={() => setType('code')} className={`text-xs px-2 py-1 rounded ${type==='code' ? 'bg-gray-200 font-bold' : 'text-gray-500 hover:bg-gray-100'}`}>Code</button>
          <button onClick={() => setType('image')} className={`text-xs px-2 py-1 rounded ${type==='image' ? 'bg-gray-200 font-bold' : 'text-gray-500 hover:bg-gray-100'}`}>Image URL</button>
        </div>
      </div>
      
      {type === 'code' ? (
        <textarea
          value={code}
          onChange={e => setCode(e.target.value)}
          className="w-full h-32 p-3 border border-gray-300 rounded-md font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
          placeholder="<!-- Paste your HTML/JS ad code here -->"
        ></textarea>
      ) : (
        <div className="space-y-3 p-4 border border-gray-200 rounded-md bg-gray-50 h-32 flex flex-col justify-center">
          <input 
            type="text" value={img} onChange={e => setImg(e.target.value)}
            placeholder="Image URL (e.g. https://.../banner.png)"
            className="w-full p-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-[#25D366]"
          />
          <input 
            type="text" value={link} onChange={e => setLink(e.target.value)}
            placeholder="Target Link (Where users go when clicked)"
            className="w-full p-2 border border-gray-300 rounded text-sm focus:outline-none focus:ring-1 focus:ring-[#25D366]"
          />
        </div>
      )}
    </div>
  );

  return (
    <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
      <h3 className="text-xl font-bold text-gray-800 mb-4">{slot.label}</h3>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
        {renderEditor('Desktop Ad', desktopType, setDesktopType, dCode, setDCode, dImage, setDImage, dLink, setDLink)}
        {renderEditor('Mobile Ad', mobileType, setMobileType, mCode, setMCode, mImage, setMImage, mLink, setMLink)}
      </div>
      
      <button 
        onClick={handleSave}
        disabled={loading === slot.id}
        className="bg-[#25D366] text-white px-6 py-2 rounded-md font-medium hover:bg-[#128C7E] disabled:opacity-50"
      >
        {loading === slot.id ? 'Saving...' : 'Save Ad Settings'}
      </button>
    </div>
  );
}
