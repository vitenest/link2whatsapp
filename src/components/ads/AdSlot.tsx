'use client';

import { useEffect, useRef, useState } from 'react';

/**
 * A safe container for rendering third-party advertisements.
 * 
 * In a real-world scenario, you may want to use an iframe to completely sandbox
 * arbitrary ad network scripts, or carefully parse them if they are purely HTML.
 * Using dangerouslySetInnerHTML executes HTML but React does not execute <script> tags within it.
 * To execute scripts, we append them manually, or use an iframe.
 */
export function AdSlot({ 
  slotId, 
  desktopCode, 
  mobileCode, 
  className = '' 
}: { 
  slotId: string, 
  desktopCode?: string | null, 
  mobileCode?: string | null,
  className?: string
}) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [htmlToRender, setHtmlToRender] = useState<string | null>(null);

  useEffect(() => {
    // Basic client-side check for mobile vs desktop
    const isMobile = window.innerWidth < 768;
    const rawHtml = isMobile && mobileCode ? mobileCode : desktopCode;

    if (!rawHtml) return;

    setHtmlToRender(rawHtml);

    // After setting HTML, we need to manually execute any script tags since React ignores them 
    // inside dangerouslySetInnerHTML.
    // NOTE: In production, sanitize `rawHtml` using DOMPurify if it comes from an untrusted source.
    // Since this comes from our Admin database, we assume it is intended ad network code.
    const timer = setTimeout(() => {
      if (containerRef.current) {
        const scripts = containerRef.current.querySelectorAll('script');
        scripts.forEach(oldScript => {
          const newScript = document.createElement('script');
          Array.from(oldScript.attributes).forEach(attr => newScript.setAttribute(attr.name, attr.value));
          newScript.appendChild(document.createTextNode(oldScript.innerHTML));
          if (oldScript.parentNode) {
            oldScript.parentNode.replaceChild(newScript, oldScript);
          }
        });
      }
    }, 0);

    return () => clearTimeout(timer);
  }, [desktopCode, mobileCode]);

  if (!htmlToRender) return null;

  return (
    <div 
      className={`ad-container ad-slot-${slotId} w-full overflow-hidden flex justify-center items-center relative ${className}`}
      ref={containerRef}
      dangerouslySetInnerHTML={{ __html: htmlToRender }}
    />
  );
}
