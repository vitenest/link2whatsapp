import type { ReactNode } from 'react';
import { AdUnit } from '@/components/ads/AdUnit';

function Rail({ side }: { side: 'left' | 'right' }) {
  return (
    <aside aria-label="Advertisement" className="hidden w-[160px] flex-shrink-0 xl:block">
      <div className="sticky top-24">
        <AdUnit type={side} />
      </div>
    </aside>
  );
}

/** Tool in the middle, one ad rail on each side (wide screens), one ad below. */
export function ToolLayoutWithAds({ children }: { children: ReactNode }) {
  return (
    <div className="mx-auto flex w-full max-w-[1400px] justify-center gap-6 px-4">
      <Rail side="left" />
      <div className="w-full min-w-0 max-w-5xl flex-1">
        {children}
        <AdUnit type="bottom" className="mt-10" />
      </div>
      <Rail side="right" />
    </div>
  );
}
