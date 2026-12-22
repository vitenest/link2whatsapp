'use client';

import { useEffect, useRef, useState } from 'react';
import type { AdPlaceName } from '@/config/ads';

/** ViteNest's "Find ad places" needs every place at once, not only the ones scrolled to. */
function isPlaceScan() {
  try {
    return location.hash.includes('vitenest-scan=') || sessionStorage.getItem('vitenest-scan') !== null;
  } catch {
    return false;
  }
}

/**
 * A spot that ViteNest fills. The tag is added only as the visitor gets close,
 * so a page with many places still loads fast. Takes no space without an ad.
 * `eager` asks for the ad at once, wherever the visitor is.
 */
export function AdPlace({ name, className = '', eager = false }: { name: AdPlaceName; className?: string; eager?: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(eager);

  useEffect(() => {
    const el = ref.current;
    if (!el || eager) return;
    const scanning = isPlaceScan();
    const observer = new IntersectionObserver(
      (entries) => {
        if (!scanning && !entries.some((entry) => entry.isIntersecting)) return;
        setNear(true);
        observer.disconnect();
      },
      { rootMargin: '600px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [eager]);

  return (
    <div ref={ref} className="not-prose w-full">
      {near && <div data-vitenest-slot={name} className={`ad-place ${className}`} />}
    </div>
  );
}
