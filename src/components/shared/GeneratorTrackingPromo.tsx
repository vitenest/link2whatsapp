'use client';

import Link from 'next/link';

export function GeneratorTrackingPromo({ isLoggedIn }: { isLoggedIn: boolean }) {
  return (
    <div className="mt-4 flex flex-col sm:flex-row items-center justify-between text-sm text-gray-700 bg-gray-50 p-3 rounded-lg border border-gray-100">
      <div className="flex items-center space-x-2">
        <svg className="w-4 h-4 text-[#25D366]" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7h8m0 0v8m0-8l-8 8-4-4-6 6" /></svg>
        {!isLoggedIn ? (
          <span>Want to track clicks? <Link href="/login" className="text-brand-deep font-semibold hover:underline">Sign in to enable tracking</Link></span>
        ) : (
          <span><span className="text-brand-deep font-semibold">Tracking enabled.</span> Links are saved to your dashboard.</span>
        )}
      </div>
      <Link href="/guides" className="mt-2 sm:mt-0 flex items-center hover:text-gray-800 transition-colors">
        <svg className="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" /></svg>
        How it works
      </Link>
    </div>
  );
}
