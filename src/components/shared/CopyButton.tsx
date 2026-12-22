'use client';

import { useState } from 'react';
import { Check, Copy } from 'lucide-react';

interface CopyButtonProps {
  text: string;
  label?: string;
  disabled?: boolean;
  className?: string;
}

/** Copies text and confirms on the button itself, without a popup. */
export function CopyButton({ text, label = 'Copy', disabled, className = '' }: CopyButtonProps) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(text);
      setState('copied');
    } catch {
      setState('failed');
    }
    setTimeout(() => setState('idle'), 2500);
  };

  return (
    <button type="button" onClick={copy} disabled={disabled} className={className}>
      {state === 'copied' ? <Check size={18} /> : <Copy size={18} />}
      <span aria-live="polite">{state === 'copied' ? 'Copied' : state === 'failed' ? 'Copy blocked by browser' : label}</span>
    </button>
  );
}
