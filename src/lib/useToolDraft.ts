import { useEffect, useRef } from 'react';

const KEY = 'toolDraft';

export interface ToolDraft {
  dial: string;
  phone: string;
  message: string;
}

/**
 * Carries the number and message from one tool to the next, so visitors type
 * them once. Kept in this tab only (sessionStorage), never in the URL.
 */
export function useToolDraft({ dial, phone, message }: ToolDraft, restore: (draft: ToolDraft) => void) {
  const ready = useRef(false);

  useEffect(() => {
    if (!ready.current) return; // The first run only sees the empty form.
    try {
      if (phone || message) sessionStorage.setItem(KEY, JSON.stringify({ dial, phone, message }));
      else sessionStorage.removeItem(KEY);
    } catch {
      // Storage blocked: each tool starts empty.
    }
  }, [dial, phone, message]);

  useEffect(() => {
    if (ready.current) return;
    ready.current = true;
    // A link passed in the URL is the thing to work on, not the saved draft.
    if (new URLSearchParams(window.location.search).has('link')) return;
    try {
      const saved = sessionStorage.getItem(KEY);
      if (saved) restore(JSON.parse(saved));
    } catch {
      // Unreadable draft: start empty.
    }
  });
}
