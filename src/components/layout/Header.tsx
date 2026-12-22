'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const { data: session, status } = useSession();
  const isLoggedIn = status === 'authenticated';

  return (
    <header className="sticky bg-brand-deep text-white top-0 z-50">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" aria-label="Link2WhatsApp home" className="rounded text-white transition-opacity hover:opacity-80">
              <Logo />
            </Link>
          </div>
          
          <nav className="hidden lg:flex space-x-7 items-center">
            <Link href="/tools" className="text-white/85 hover:text-white font-medium transition-colors">All Tools</Link>
            <Link href="/whatsapp-qr-code-generator" className="text-white/85 hover:text-white font-medium transition-colors">QR Codes</Link>
            <Link href="/whatsapp-live-chat-widget" className="text-white/85 hover:text-white font-medium transition-colors">Chat Widget</Link>
            <Link href="/guides" className="text-white/85 hover:text-white font-medium transition-colors">Guides</Link>
            <Link href="/whatsapp-campaign-tracker" className="text-white/85 hover:text-white font-medium transition-colors">Tracking</Link>
            <a href="https://vitenest.com/products" target="_blank" rel="noopener noreferrer" className="rounded-full border border-white/30 px-4 py-1.5 text-sm font-semibold text-white transition-colors hover:bg-white/10">
              More Tools
            </a>
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <Link href="/dashboard" className="bg-brand text-brand-ink px-6 py-2 rounded-full font-bold hover:bg-brand-hover transition-colors">
                  Dashboard
                </Link>
                <button onClick={() => signOut()} className="text-sm font-medium text-white/85 hover:text-white transition-colors">
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login" className="bg-brand text-brand-ink px-6 py-2 rounded-full font-bold hover:bg-brand-hover transition-colors">
                Login
              </Link>
            )}
          </div>

          <MobileMenu isLoggedIn={isLoggedIn} />
        </div>
      </div>
    </header>
  );
}
