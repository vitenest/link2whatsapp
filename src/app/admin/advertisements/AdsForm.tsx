'use client';

import { useState } from 'react';
import { saveAdSlot } from './actions';

export default function AdsForm({ adSlots }: { adSlots: Record<string, { desktopCode: string, mobileCode: string }> }) {
  const [loading, setLoading] = useState<string | null>(null);

  const slots = [
    { id: 'top', label: 'Top Banner Ad' },
    { id: 'bottom', label: 'Bottom Banner Ad' },
    { id: 'left', label: 'Left Side Ad' },
    { id: 'right', label: 'Right Side Ad' },
    { id: 'section', label: 'In-page Section Ad (Homepage)' }
  ];

  const handleSave = async (slotId: string) => {
    const desktopTextarea = document.getElementById(`ad-desktop-${slotId}`) as HTMLTextAreaElement;
    const mobileTextarea = document.getElementById(`ad-mobile-${slotId}`) as HTMLTextAreaElement;
    if (!desktopTextarea || !mobileTextarea) return;

    setLoading(slotId);
    try {
      await saveAdSlot(slotId, desktopTextarea.value, mobileTextarea.value);
      alert('Ad code saved successfully!');
    } catch (err) {
      alert('Failed to save ad code');
    }
    setLoading(null);
  };

  return (
    <div className="space-y-8">
      {slots.map((slot) => (
        <div key={slot.id} className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
          <h3 className="text-xl font-bold text-gray-800 mb-4">{slot.label}</h3>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-4">
            {/* Desktop Ad */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Desktop Ad Code</p>
              <textarea
                id={`ad-desktop-${slot.id}`}
                defaultValue={adSlots[slot.id]?.desktopCode || ''}
                className="w-full h-32 p-3 border border-gray-300 rounded-md font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                placeholder="<!-- Paste your desktop ad code here -->"
              ></textarea>
            </div>

            {/* Mobile Ad */}
            <div>
              <p className="text-sm font-semibold text-gray-700 mb-2">Mobile Ad Code</p>
              <textarea
                id={`ad-mobile-${slot.id}`}
                defaultValue={adSlots[slot.id]?.mobileCode || ''}
                className="w-full h-32 p-3 border border-gray-300 rounded-md font-mono text-sm focus:outline-none focus:ring-2 focus:ring-[#25D366]"
                placeholder="<!-- Paste your mobile ad code here -->"
              ></textarea>
            </div>
          </div>
          
          <button 
            onClick={() => handleSave(slot.id)}
            disabled={loading === slot.id}
            className="bg-[#25D366] text-white px-6 py-2 rounded-md font-medium hover:bg-[#128C7E] disabled:opacity-50"
          >
            {loading === slot.id ? 'Saving...' : 'Save Ad Codes'}
          </button>
        </div>
      ))}
    </div>
  );
}
