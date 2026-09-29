'use client';

import { useState } from 'react';
import { toggleUserStatusAction, deleteUserAction } from '@/app/admin/users/[id]/actions';
import { UserX, Trash2, UserCheck } from 'lucide-react';

export function UserActions({ userId, isActive }: { userId: string, isActive: boolean }) {
  const [isToggling, setIsToggling] = useState(false);
  const [isDeleting, setIsDeleting] = useState(false);

  const handleToggle = async () => {
    if (confirm(`Are you sure you want to ${isActive ? 'disable' : 'enable'} this user?`)) {
      setIsToggling(true);
      await toggleUserStatusAction(userId, isActive);
      setIsToggling(false);
    }
  };

  const handleDelete = async () => {
    const confirmName = prompt("This action is permanent and destroys all user links, campaigns, and stats. Type 'DELETE' to confirm:");
    if (confirmName === 'DELETE') {
      setIsDeleting(true);
      await deleteUserAction(userId);
      // Wait for redirect
    }
  };

  return (
    <div className="flex flex-col gap-3">
      <button 
        onClick={handleToggle}
        disabled={isToggling || isDeleting}
        className={`flex justify-center items-center gap-2 w-full px-4 py-2 text-sm font-semibold rounded-lg border transition-colors disabled:opacity-50
          ${isActive 
            ? 'border-yellow-200 bg-yellow-50 text-yellow-700 hover:bg-yellow-100' 
            : 'border-green-200 bg-green-50 text-green-700 hover:bg-green-100'
          }`}
      >
        {isActive ? <UserX size={16} /> : <UserCheck size={16} />}
        {isToggling ? 'Updating...' : (isActive ? 'Disable Account' : 'Enable Account')}
      </button>

      <button 
        onClick={handleDelete}
        disabled={isToggling || isDeleting}
        className="flex justify-center items-center gap-2 w-full px-4 py-2 text-sm font-semibold rounded-lg border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 transition-colors disabled:opacity-50"
      >
        <Trash2 size={16} />
        {isDeleting ? 'Deleting...' : 'Permanently Delete'}
      </button>
    </div>
  );
}
