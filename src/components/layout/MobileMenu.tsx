'use client';

import { useState } from 'react';
import Link from 'next/link';

export function MobileMenu({ isLoggedIn }: { isLoggedIn: boolean }) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="flex items-center gap-1 sm:gap-2 lg:hidden">
      <a
        href="https://vitenest.com/products"
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex min-h-10 items-center whitespace-nowrap rounded-full border border-white/40 bg-white/10 px-3 text-[13px] font-semibold min-[375px]:px-4 min-[375px]:text-sm text-white transition-colors hover:bg-white/20"
      >
        More Tools
      </a>
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="p-2 text-white focus:outline-none focus:ring-2 focus:ring-brand rounded-md"
        aria-label="Toggle mobile menu"
        aria-expanded={isOpen}
      >
        <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          {isOpen ? (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          ) : (
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          )}
        </svg>
      </button>

      {isOpen && (
        <div className="absolute top-16 left-0 right-0 bg-white border-b border-gray-200 shadow-lg px-4 py-4 flex flex-col space-y-4 z-50">
          <Link href="/tools" onClick={() => setIsOpen(false)} className="text-gray-900 font-medium hover:text-brand-deep">All Tools</Link>
          <Link href="/whatsapp-qr-code-generator" onClick={() => setIsOpen(false)} className="text-gray-900 font-medium hover:text-brand-deep">QR Codes</Link>
          <Link href="/whatsapp-live-chat-widget" onClick={() => setIsOpen(false)} className="text-gray-900 font-medium hover:text-brand-deep">Chat Widget</Link>
          <Link href="/guides" onClick={() => setIsOpen(false)} className="text-gray-900 font-medium hover:text-brand-deep">Guides</Link>
          <Link href="/whatsapp-campaign-tracker" onClick={() => setIsOpen(false)} className="text-gray-900 font-medium hover:text-brand-deep">Tracking</Link>
          <hr className="border-gray-200" />
          {isLoggedIn ? (
            <div className="flex flex-col space-y-2">
              <Link href="/dashboard" onClick={() => setIsOpen(false)} className="text-center bg-brand-soft text-brand-deep font-medium py-3 rounded-full hover:bg-brand-mist transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-brand">
                Dashboard
              </Link>
              <button 
                onClick={() => {
                  import('next-auth/react').then((mod) => mod.signOut());
                  setIsOpen(false);
                }}
                className="text-center border border-gray-300 text-gray-700 font-medium py-3 rounded-full transition-colors hover:bg-gray-50"
              >
                Logout
              </button>
            </div>
          ) : (
            <Link href="/login" onClick={() => setIsOpen(false)} className="text-center bg-brand text-brand-ink font-bold py-3 rounded-full hover:bg-brand-hover transition-colors focus:ring-2 focus:ring-offset-2 focus:ring-brand">
              Login
            </Link>
          )}
        </div>
      )}
    </div>
  );
}
