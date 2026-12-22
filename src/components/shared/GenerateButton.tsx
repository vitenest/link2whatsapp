import type { ComponentProps } from 'react';
import { Loader2 } from 'lucide-react';

/** The main button of every tool. `busy` lasts until the page moves on to the result. */
export function GenerateButton({ busy, children, className = '', ...props }: ComponentProps<'button'> & { busy: boolean }) {
  return (
    <button {...props} disabled={busy} aria-busy={busy} className={`btn-primary w-full py-4 text-lg disabled:cursor-wait disabled:opacity-80 ${className}`}>
      {busy && <Loader2 size={22} aria-hidden="true" className="animate-spin" />}
      {busy ? 'Generating...' : children}
    </button>
  );
}
