'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';

export default function CreateCampaignPage() {
  const router = useRouter();
  const [name, setName] = useState('');
  const [description, setDescription] = useState('');
  const [utmSource, setUtmSource] = useState('');
  const [utmMedium, setUtmMedium] = useState('');
  const [utmCampaign, setUtmCampaign] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) {
      setError('Campaign name is required');
      return;
    }
    
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/campaigns', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          description: description.trim(),
          utmSource: utmSource.trim(),
          utmMedium: utmMedium.trim(),
          utmCampaign: utmCampaign.trim(),
        }),
      });
      
      if (res.ok) {
        router.push('/dashboard/campaigns');
        router.refresh();
      } else {
        const data = await res.json();
        setError(data.error || 'Failed to create campaign');
      }
    } catch (err) {
      setError('An error occurred while creating the campaign');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="max-w-2xl mx-auto py-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-900">Create Campaign</h1>
        <p className="text-gray-500 mt-1">Organize your links and set default tracking parameters.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-6 md:p-8">
        <form onSubmit={handleSubmit} className="space-y-6">
          {error && (
            <div className="bg-red-50 text-red-700 p-4 rounded-lg border border-red-200 text-sm">
              {error}
            </div>
          )}

          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">Campaign Name <span className="text-red-500">*</span></label>
              <input 
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Summer Sale 2026"
                required
                className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-gray-50 text-gray-900"
              />
            </div>
            
            <div>
              <label className="block text-sm font-semibold text-gray-800 mb-2">Description</label>
              <textarea 
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Internal notes about this campaign"
                rows={3}
                className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-gray-50 text-gray-900 resize-none"
              />
            </div>
          </div>

          <div className="pt-4 border-t border-gray-100">
            <h3 className="text-lg font-bold text-gray-900 mb-4">Default UTM Parameters (Optional)</h3>
            <p className="text-sm text-gray-500 mb-6">These parameters will be automatically applied to links created within this campaign.</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">utm_source</label>
                <input 
                  type="text"
                  value={utmSource}
                  onChange={(e) => setUtmSource(e.target.value)}
                  placeholder="e.g. instagram"
                  className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-gray-50 text-gray-900"
                />
              </div>
              <div>
                <label className="block text-sm font-semibold text-gray-800 mb-2">utm_medium</label>
                <input 
                  type="text"
                  value={utmMedium}
                  onChange={(e) => setUtmMedium(e.target.value)}
                  placeholder="e.g. social"
                  className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-gray-50 text-gray-900"
                />
              </div>
              <div className="md:col-span-2">
                <label className="block text-sm font-semibold text-gray-800 mb-2">utm_campaign</label>
                <input 
                  type="text"
                  value={utmCampaign}
                  onChange={(e) => setUtmCampaign(e.target.value)}
                  placeholder="e.g. summer_sale"
                  className="w-full border border-gray-300 rounded-lg shadow-sm focus:border-[#25D366] focus:ring-[#25D366] py-3 px-4 bg-gray-50 text-gray-900"
                />
              </div>
            </div>
          </div>

          <div className="pt-6 flex gap-4">
            <button 
              type="button"
              onClick={() => router.back()}
              className="flex-1 bg-white border border-gray-300 text-gray-700 font-semibold py-3 rounded-lg hover:bg-gray-50 transition-colors"
            >
              Cancel
            </button>
            <button 
              type="submit"
              disabled={isSubmitting}
              className="flex-1 bg-[#25D366] text-white font-semibold py-3 rounded-lg hover:bg-[#128C7E] transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isSubmitting ? 'Creating...' : 'Create Campaign'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
