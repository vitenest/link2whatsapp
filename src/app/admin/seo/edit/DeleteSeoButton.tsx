'use client';

import { useState } from 'react';
import { Trash2 } from 'lucide-react';
import { deleteSeoOverrideAction } from './actions';

export function DeleteSeoButton({ slug }: { slug: string }) {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    if (confirm(`Are you sure you want to delete the SEO overrides for "${slug}"? The page will fall back to its code-driven defaults.`)) {
      setIsDeleting(true);
      await deleteSeoOverrideAction(slug);
    }
  };

  return (
    <button 
      onClick={handleDelete}
      disabled={isDeleting}
      className="flex items-center gap-2 p-2 bg-white border border-red-200 text-red-600 rounded-lg hover:bg-red-50 hover:text-red-700 transition-colors shadow-sm disabled:opacity-50"
      title="Delete override and restore defaults"
    >
      <Trash2 size={20} />
      <span className="hidden sm:inline font-medium text-sm pr-1">Restore Defaults</span>
    </button>
  );
}
