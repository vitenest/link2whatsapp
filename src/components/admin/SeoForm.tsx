'use client';

import { useActionState } from 'react';
import { saveSeo } from '@/app/admin/actions';

interface SeoFormProps {
  slug: string;
  name: string;
  title: string;
  description: string;
}

export function SeoForm({ slug, name, title, description }: SeoFormProps) {
  const [message, action, pending] = useActionState(saveSeo, null);
  return (
    <details className="card p-5">
      <summary className="cursor-pointer font-semibold text-gray-900">
        {name} <span className="font-normal text-gray-600">{slug || '/'}</span>
        {(title || description) && <span className="ml-2 rounded-full bg-brand-soft px-2 py-0.5 text-xs text-brand-deep">Changed</span>}
      </summary>
      <form action={action} className="mt-4 space-y-4">
        <input type="hidden" name="slug" value={slug} />
        <label className="block text-sm font-medium text-gray-800">
          Title in Google (about 60 characters)
          <input name="title" defaultValue={title} maxLength={200} placeholder="Using the built-in title" className="field mt-1" />
        </label>
        <label className="block text-sm font-medium text-gray-800">
          Description in Google (about 155 characters)
          <textarea name="description" defaultValue={description} maxLength={500} rows={3} placeholder="Using the built-in description" className="field mt-1" />
        </label>
        <div className="flex items-center gap-4">
          <button disabled={pending} className="btn-primary disabled:opacity-60">{pending ? 'Saving…' : 'Save'}</button>
          <span role="status" className="text-sm text-gray-700">{message}</span>
        </div>
      </form>
    </details>
  );
}
