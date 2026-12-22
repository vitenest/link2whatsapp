'use client';

import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { isPrivatePage } from '@/lib/privatePages';

/**
 * Google Tag Manager on public pages. ViteNestLoader reloads the page when
 * visitors move to a private one, so the tag never stays behind there.
 */
export function TagManager({ id }: { id: string }) {
  if (isPrivatePage(usePathname())) return null;
  return (
    <>
      <Script id="gtm" strategy="afterInteractive">
        {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],j=d.createElement(s);j.async=true;j.src='https://www.googletagmanager.com/gtm.js?id='+i;f.parentNode.insertBefore(j,f);})(window,document,'script','dataLayer','${id}');`}
      </Script>
      <noscript>
        <iframe src={`https://www.googletagmanager.com/ns.html?id=${id}`} height="0" width="0" title="Google Tag Manager" style={{ display: 'none', visibility: 'hidden' }} />
      </noscript>
    </>
  );
}
