import type { NextConfig } from "next";

const PRIVATE_CSP = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-eval' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: https: blob:",
  "font-src 'self' data:",
  "connect-src 'self' https:",
  "frame-src 'self'",
  "frame-ancestors 'self'",
].join('; ');

// ViteNest places ad code directly in public pages, and ad networks load
// scripts, frames and styles from many hosts.
const PUBLIC_CSP = [
  "default-src 'self' https: data: blob:",
  "script-src 'self' 'unsafe-inline' 'unsafe-eval' https: blob:",
  "style-src 'self' 'unsafe-inline' https:",
  "object-src 'none'",
  "base-uri 'self'",
  "frame-ancestors 'self'",
].join('; ');

// Passwords and client data: no ads and the strict policy. Keep in step with
// isPrivatePage in src/lib/privatePages.ts.
const PRIVATE_PAGES = '/:area(admin|dashboard|login|register)/:path*';

const nextConfig: NextConfig = {
  output: 'standalone',
  poweredByHeader: false,
  experimental: { optimizePackageImports: ['lucide-react', 'recharts'] },
  async redirects() {
    return [
      { source: '/contact', destination: 'https://vitenest.com/contact', permanent: true },
      { source: '/business', destination: '/guides/how-to-create-whatsapp-links-for-business', permanent: true },
      { source: '/whatsapp-floating-button', destination: '/whatsapp-button-generator', permanent: true },
      { source: '/whatsapp-html-generator', destination: '/whatsapp-button-generator', permanent: true },
      { source: '/whatsapp-cta-generator', destination: '/whatsapp-link-generator', permanent: true },
    ];
  },
  async headers() {
    return [
      {
        source: '/(.*)',
        headers: [
          { key: 'Content-Security-Policy', value: PUBLIC_CSP },
          { key: 'X-Frame-Options', value: 'SAMEORIGIN' },
          { key: 'X-Content-Type-Options', value: 'nosniff' },
          { key: 'Referrer-Policy', value: 'strict-origin-when-cross-origin' },
          { key: 'Strict-Transport-Security', value: 'max-age=31536000; includeSubDomains' },
        ],
      },
      // Must stay after the site-wide rule: the last match wins.
      {
        source: PRIVATE_PAGES,
        headers: [{ key: 'Content-Security-Policy', value: PRIVATE_CSP }],
      },
    ];
  },
};

export default nextConfig;
