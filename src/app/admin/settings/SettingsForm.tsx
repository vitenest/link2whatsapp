'use client';

import { useState } from 'react';
import { updateSiteSettings } from './actions';
import { Save, Loader2, CheckCircle2, AlertCircle } from 'lucide-react';

export function SettingsForm({ initialSettings }: { initialSettings: any }) {
  const [isPending, setIsPending] = useState(false);
  const [status, setStatus] = useState<{type: 'success' | 'error', message: string} | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setIsPending(true);
    setStatus(null);

    const formData = new FormData(e.currentTarget);
    
    try {
      const res = await updateSiteSettings(formData);
      if (res.error) {
        setStatus({ type: 'error', message: res.error });
      } else {
        setStatus({ type: 'success', message: 'Settings saved successfully' });
        setTimeout(() => setStatus(null), 3000);
      }
    } catch (err) {
      setStatus({ type: 'error', message: 'An unexpected error occurred' });
    } finally {
      setIsPending(false);
    }
  }

  return (
    <form onSubmit={onSubmit} className="space-y-6">
      {status && (
        <div className={`p-4 rounded-lg flex items-start gap-3 ${status.type === 'success' ? 'bg-green-50 text-green-800 border border-green-200' : 'bg-red-50 text-red-800 border border-red-200'}`}>
          {status.type === 'success' ? <CheckCircle2 size={20} className="mt-0.5 text-green-600" /> : <AlertCircle size={20} className="mt-0.5 text-red-600" />}
          <p className="text-sm font-medium">{status.message}</p>
        </div>
      )}

      <div>
        <label htmlFor="headerCode" className="block text-sm font-semibold text-gray-800 mb-2">
          Header Code &lt;head&gt;
        </label>
        <p className="text-xs text-gray-500 mb-2">Code here will be injected right before the closing &lt;/head&gt; tag.</p>
        <textarea
          id="headerCode"
          name="headerCode"
          defaultValue={initialSettings?.headerCode || ''}
          placeholder="<!-- e.g. Google Analytics script, custom styles -->"
          className="w-full h-48 px-4 py-3 font-mono text-sm bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow resize-y"
        />
      </div>

      <div>
        <label htmlFor="footerCode" className="block text-sm font-semibold text-gray-800 mb-2">
          Footer Code &lt;body&gt;
        </label>
        <p className="text-xs text-gray-500 mb-2">Code here will be injected right before the closing &lt;/body&gt; tag.</p>
        <textarea
          id="footerCode"
          name="footerCode"
          defaultValue={initialSettings?.footerCode || ''}
          placeholder="<!-- e.g. Chat widget scripts, custom js -->"
          className="w-full h-48 px-4 py-3 font-mono text-sm bg-gray-50 border border-gray-200 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-shadow resize-y"
        />
      </div>

      <div className="flex justify-end pt-4">
        <button
          type="submit"
          disabled={isPending}
          className="flex items-center gap-2 px-6 py-2.5 bg-green-500 text-white rounded-lg font-medium hover:bg-green-600 active:bg-green-700 disabled:opacity-70 disabled:cursor-not-allowed transition-colors shadow-sm"
        >
          {isPending ? <Loader2 size={18} className="animate-spin" /> : <Save size={18} />}
          Save Settings
        </button>
      </div>
    </form>
  );
}
