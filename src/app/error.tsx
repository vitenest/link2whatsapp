'use client';

import { useEffect } from 'react';
import Link from 'next/link';

export default function Error({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error('Application Error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
        <div className="bg-[#FEF2F2] text-[#DC2626] rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path>
          </svg>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">500 - Server Error</h1>
        <p className="text-gray-500 mb-8">
          Oops! Something went wrong on our end. Our database or external services might be temporarily unavailable.
        </p>
        <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:space-x-4 justify-center">
          <button 
            onClick={() => reset()}
            className="inline-flex justify-center items-center bg-brand text-brand-ink font-semibold py-2 px-6 rounded-lg hover:bg-brand-hover transition-colors"
          >
            Try Again
          </button>
          <Link href="/" className="inline-flex justify-center items-center bg-white text-gray-700 font-semibold py-2 px-6 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
            Go Home
          </Link>
        </div>
      </div>
    </div>
  );
}
