'use client';

import { useEffect, useState } from 'react';
import { preconnect, preload } from 'react-dom';
import { usePathname } from 'next/navigation';
import Script from 'next/script';
import { AD_NETWORK, VITENEST_ADS_URL, VITENEST_SCRIPT, VITENEST_SITE_KEY } from '@/config/ads';
import { installSharedAds } from './sharedAds';
import { isPrivatePage } from '@/lib/privatePages';

/**
 * Ad code has full access to the page it runs on, so it never loads on private
 * pages. Those also have a stricter security policy, which only changes with a
 * full page load: moving between the two kinds of page therefore reloads.
 */
export function ViteNestLoader() {
  const hidden = isPrivatePage(usePathname());
  const [loadedAs] = useState(hidden);

  useEffect(() => {
    if (hidden !== loadedAs) window.location.reload();
  }, [hidden, loadedAs]);

  // Runs before the script below has loaded.
  useEffect(installSharedAds, []);

  if (hidden || loadedAs) return null;

  // Without these, the browser finds out about each step only after the one before:
  // page, script, list of ads, ad network. Now they all start with the page.
  preload(VITENEST_ADS_URL, { as: 'fetch', crossOrigin: 'anonymous' });
  preconnect(AD_NETWORK);

  return <Script id="vitenest-ads" src={VITENEST_SCRIPT} data-site={VITENEST_SITE_KEY} strategy="afterInteractive" />;
}
