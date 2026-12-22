'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { Logo } from './Logo';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const { data: session, status } = useSession();
  const isLoggedIn = status === 'authenticated';

  return (
    <header className="bg-white/90 backdrop-blur-md border-b border-gray-200/70 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" aria-label="Link2WhatsApp home" className="rounded text-gray-900 transition-opacity hover:opacity-80">
              <Logo />
            </Link>
          </div>
          
          <nav className="hidden lg:flex space-x-7 items-center">
            <Link href="/tools" className="text-gray-700 hover:text-brand-deep font-medium transition-colors">All Tools</Link>
            <Link href="/whatsapp-qr-code-generator" className="text-gray-700 hover:text-brand-deep font-medium transition-colors">QR Codes</Link>
            <Link href="/whatsapp-live-chat-widget" className="text-gray-700 hover:text-brand-deep font-medium transition-colors">Chat Widget</Link>
            <Link href="/guides" className="text-gray-700 hover:text-brand-deep font-medium transition-colors">Guides</Link>
            <Link href="/whatsapp-campaign-tracker" className="text-gray-700 hover:text-brand-deep font-medium transition-colors">Tracking</Link>
            <a href="https://vitenest.com/products" target="_blank" rel="noopener noreferrer" className="bg-gray-100 text-gray-800 px-4 py-1.5 rounded-full text-sm font-bold hover:bg-gray-200 transition-colors border border-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200">
              More Tools
            </a>
          </nav>

          <div className="hidden lg:flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <Link href="/dashboard" className="bg-brand text-brand-ink px-5 py-2 rounded-lg font-bold hover:bg-brand-deep hover:text-white transition-colors">
                  Dashboard
                </Link>
                <button onClick={() => signOut()} className="text-sm font-medium text-gray-700 hover:text-gray-900 transition-colors">
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login" className="bg-brand text-brand-ink px-5 py-2 rounded-lg font-bold hover:bg-brand-deep hover:text-white transition-colors">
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
