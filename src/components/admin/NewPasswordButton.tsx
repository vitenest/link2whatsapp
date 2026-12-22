'use client';

import { useActionState } from 'react';
import { resetClientPassword } from '@/app/admin/actions';

/** For clients who forgot their password. The new one is shown once and never stored as text. */
export function NewPasswordButton({ id, email }: { id: string; email: string }) {
  const [password, action, pending] = useActionState(resetClientPassword.bind(null, id), null);
  if (password) {
    return <span role="status" className="text-left">New password, shown once: <code className="select-all rounded bg-brand-soft px-2 py-1 text-brand-deep">{password}</code></span>;
  }
  return (
    <form
      action={action}
      onSubmit={(e) => {
        if (!confirm(`Create a new password for ${email}? The old one stops working.`)) e.preventDefault();
      }}
    >
      <button disabled={pending} className="whitespace-nowrap font-semibold text-brand-deep underline">{pending ? 'Creating…' : 'New password'}</button>
    </form>
  );
}
