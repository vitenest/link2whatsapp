'use client';

import { useState } from 'react';
import { saveAdSlot } from './actions';

export default function AdsForm({ adSlots }: { adSlots: Record<string, string> }) {
  const [loading, setLoading] = useState<string | null>(null);

  const slots = [
    { id: 'top', label: 'Top Banner Ad' },
    { id: 'bottom', label: 'Bottom Banner Ad' },
    { id: 'left', label: 'Left Side Ad' },
    { id: 'right', label: 'Right Side Ad' },
    { id: 'section', label: 'In-page Section Ad (Homepage)' }
  ];

  const handleSave = async (slotId: string) => {
    const textarea = document.getElementById(`ad-${slotId}`) as HTMLTextAreaElement;
    if (!textarea) return;

    setLoading(slotId);
    try {
      await saveAdSlot(slotId, textarea.value);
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
          <h3 className="text-lg font-bold text-gray-800 mb-2">{slot.label}</h3>
          <p className="text-sm text-gray-500 mb-4">Paste your HTML or JS Ad snippet for the <strong>{slot.id}</strong> slot here.</p>
          
          <textarea
            id={`ad-${slot.id}`}
            defaultValue={adSlots[slot.id] || ''}
            className="w-full h-32 p-3 border border-gray-300 rounded-md font-mono text-sm mb-4 focus:outline-none focus:ring-2 focus:ring-[#25D366]"
            placeholder="<!-- Paste your ad code here -->"
          ></textarea>
          
          <button 
            onClick={() => handleSave(slot.id)}
            disabled={loading === slot.id}
            className="bg-[#25D366] text-white px-6 py-2 rounded-md font-medium hover:bg-[#128C7E] disabled:opacity-50"
          >
            {loading === slot.id ? 'Saving...' : 'Save Ad Code'}
          </button>
        </div>
      ))}
    </div>
  );
}
