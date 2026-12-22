'use client';

import { useState, type ReactNode } from 'react';
import { usePathname } from 'next/navigation';

const HIDDEN_ON = ['/dashboard', '/login', '/register'];

export function AnchorAd({ children }: { children: ReactNode }) {
  const pathname = usePathname();
  const [closed, setClosed] = useState(false);

  if (closed || HIDDEN_ON.some((path) => pathname.startsWith(path))) return null;

  return (
    <>
      {/* Keeps the footer readable above the fixed bar */}
      <div aria-hidden="true" className="h-[60px] bg-[#054C44] md:h-[100px]" />
      <aside
        aria-label="Advertisement"
        className="fixed inset-x-0 bottom-0 z-40 border-t border-gray-200 bg-white py-1 shadow-[0_-4px_16px_rgba(0,0,0,0.08)]"
      >
        <button
          type="button"
          onClick={() => setClosed(true)}
          aria-label="Close advertisement"
          className="absolute -top-8 right-2 flex h-8 w-8 items-center justify-center rounded-t-lg border border-b-0 border-gray-200 bg-white text-lg text-gray-600 hover:text-gray-900"
        >
          &times;
        </button>
        {children}
      </aside>
    </>
  );
}
