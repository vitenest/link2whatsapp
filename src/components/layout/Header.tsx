'use client';

import Link from 'next/link';
import { useSession, signOut } from 'next-auth/react';
import { MobileMenu } from './MobileMenu';

export function Header() {
  const { data: session, status } = useSession();
  const isLoggedIn = status === 'authenticated';

  return (
    <header className="bg-white border-b border-gray-200 sticky top-0 z-50">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-2xl font-bold text-[#075E54] focus:outline-none focus:ring-2 focus:ring-[#25D366] rounded">
              Link2WhatsApp
            </Link>
          </div>
          
          <nav className="hidden md:flex space-x-8 items-center">
            <Link href="/#tools" className="text-gray-600 hover:text-[#25D366] font-medium transition-colors focus:outline-none focus:text-[#25D366]">All Tools</Link>
            <Link href="/whatsapp-qr-code-generator" className="text-gray-600 hover:text-[#25D366] font-medium transition-colors focus:outline-none focus:text-[#25D366]">QR Codes</Link>
            <Link href="/whatsapp-live-chat-widget" className="text-gray-600 hover:text-[#25D366] font-medium transition-colors focus:outline-none focus:text-[#25D366]">Chat Widget</Link>
            <Link href="/guides" className="text-gray-600 hover:text-[#25D366] font-medium transition-colors focus:outline-none focus:text-[#25D366]">Guides</Link>
            <Link href="/whatsapp-campaign-tracker" className="text-gray-600 hover:text-[#25D366] font-medium transition-colors focus:outline-none focus:text-[#25D366]">Tracking</Link>
            <a href="https://vitenest.com/products" target="_blank" rel="noopener noreferrer" className="bg-gray-100 text-gray-800 px-4 py-1.5 rounded-full text-sm font-bold hover:bg-gray-200 transition-colors border border-gray-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-200">
              More Tools
            </a>
          </nav>

          <div className="hidden md:flex items-center space-x-4">
            {isLoggedIn ? (
              <>
                <Link href="/dashboard" className="bg-[#25D366] text-white px-5 py-2 rounded-md font-medium hover:bg-[#128C7E] transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366]">
                  Dashboard
                </Link>
                <button onClick={() => signOut()} className="text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
                  Logout
                </button>
              </>
            ) : (
              <Link href="/login" className="bg-[#25D366] text-white px-5 py-2 rounded-md font-medium hover:bg-[#128C7E] transition-colors shadow-sm focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#25D366]">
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
