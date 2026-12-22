'use client';

import { useEffect, useRef, useState } from 'react';
import type { AdSlotName } from '@/config/ads';

interface AdFrameProps {
  slot: AdSlotName;
  hasDesktop: boolean;
  hasMobile: boolean;
  desktopImageHtml?: string;
  mobileImageHtml?: string;
  className?: string;
}

const isRail = (slot: AdSlotName) => slot === 'left' || slot === 'right';

function frameSize(slot: AdSlotName, device: 'desktop' | 'mobile') {
  if (isRail(slot)) return { width: 160, height: 600 };
  if (device === 'desktop') return { width: 728, height: 90 };
  return slot === 'anchor' ? { width: 320, height: 50 } : { width: 300, height: 250 };
}

/**
 * Loads an ad only for the visitor's own screen size and only as it nears the
 * viewport. The space is reserved up front, so the page never jumps.
 */
export function AdFrame({
  slot,
  hasDesktop,
  hasMobile,
  desktopImageHtml,
  mobileImageHtml,
  className = '',
}: AdFrameProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [device, setDevice] = useState<'desktop' | 'mobile' | null>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => {
        if (!entries.some((entry) => entry.isIntersecting)) return;
        setDevice(window.matchMedia('(min-width: 768px)').matches ? 'desktop' : 'mobile');
        observer.disconnect();
      },
      { rootMargin: '400px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const mobileHeight = !hasMobile ? 'hidden' : slot === 'anchor' ? 'min-h-[50px]' : 'min-h-[266px]';
  const reserve = isRail(slot)
    ? 'min-h-[616px]'
    : `${mobileHeight} ${hasDesktop ? `md:block ${slot === 'anchor' ? 'md:min-h-[90px]' : 'md:min-h-[106px]'}` : 'md:hidden'}`;

  const available = device === 'desktop' ? hasDesktop : device === 'mobile' ? hasMobile : false;
  const imageHtml = device === 'desktop' ? desktopImageHtml : mobileImageHtml;

  return (
    <div ref={ref} data-ad-slot={slot} className={`w-full text-center ${reserve} ${className}`}>
      {slot !== 'anchor' && (
        <span className="block h-4 text-[10px] uppercase leading-4 tracking-widest text-gray-500">Advertisement</span>
      )}
      {device && available && (
        imageHtml ? (
          <div className="flex justify-center overflow-hidden" dangerouslySetInnerHTML={{ __html: imageHtml }} />
        ) : (
          <iframe
            src={`/api/display?slot=${slot}&device=${device}`}
            title="Advertisement"
            {...frameSize(slot, device)}
            scrolling="no"
            // Ads can open a new tab, but can't redirect the visitor's own tab without a click.
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-popups-to-escape-sandbox allow-top-navigation-by-user-activation"
            className="mx-auto block max-w-full border-0"
          />
        )
      )}
    </div>
  );
}
