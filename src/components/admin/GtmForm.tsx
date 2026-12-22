'use client';

import { useActionState } from 'react';
import { saveGtm } from '@/app/admin/actions';

export function GtmForm({ id }: { id: string }) {
  const [message, action, pending] = useActionState(saveGtm, null);
  return (
    <form action={action} className="card max-w-xl space-y-4 p-6">
      <label className="block text-sm font-medium text-gray-800">
        Container ID
        <input name="gtm" defaultValue={id} maxLength={2000} placeholder="GTM-XXXXXXX" autoComplete="off" spellCheck={false} className="field mt-1" />
      </label>
      <p className="text-sm text-gray-700">Find it at the top of Tag Manager. Leave the field empty and save to turn it off.</p>
      <div className="flex items-center gap-4">
        <button disabled={pending} className="btn-primary disabled:opacity-60">{pending ? 'Saving…' : 'Save'}</button>
        <span role="status" className="text-sm text-gray-700">{message}</span>
      </div>
    </form>
  );
}
