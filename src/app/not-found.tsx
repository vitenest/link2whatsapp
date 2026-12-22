import Link from 'next/link';
import { CONTACT_URL } from '@/lib/site';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-gray-50 flex flex-col items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-sm border border-gray-200 p-8 text-center">
        <div className="bg-gray-100 text-gray-500 rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-6">
          <svg className="w-10 h-10" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
          </svg>
        </div>
        <h1 className="text-3xl font-extrabold text-gray-900 mb-2">404 - Page Not Found</h1>
        <p className="text-gray-500 mb-8">
          We couldn't find the page you're looking for. It might have been moved, deleted, or you may have mistyped the address.
        </p>
        <div className="flex flex-col space-y-3 sm:space-y-0 sm:flex-row sm:space-x-4 justify-center">
          <Link href="/" className="inline-flex justify-center items-center bg-brand text-brand-ink font-semibold py-2 px-6 rounded-lg hover:bg-brand-hover transition-colors">
            Go Home
          </Link>
          <a href={CONTACT_URL} target="_blank" rel="noopener noreferrer" className="inline-flex justify-center items-center bg-white text-gray-700 font-semibold py-2 px-6 rounded-lg border border-gray-300 hover:bg-gray-50 transition-colors">
            Contact Support
          </a>
        </div>
      </div>
    </div>
  );
}
