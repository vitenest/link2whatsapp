import type { ReactNode } from 'react';
import { AdPlace } from '@/components/ads/AdPlace';
import type { AdPlaceName } from '@/config/ads';

// Not an <aside>: ViteNest would take it for the page's sidebar.
function Rail({ name, count, className }: { name: AdPlaceName; count: number; className: string }) {
  return (
    <div className={`hidden w-[160px] flex-shrink-0 flex-col gap-8 xl:flex ${className}`}>
      {/* Each ad stays in view through its own part of the page, then the next one takes over. */}
      {Array.from({ length: count }, (_, i) => (
        <div key={i} className="flex-1">
          <div className="sticky top-24">
            <AdPlace name={name} />
          </div>
        </div>
      ))}
    </div>
  );
}

/** Page text in the middle, an ad rail on each side (wide screens). `ads` is the number of ads per rail: use more only on long pages. */
export function ContentWithRails({ children, area = 'content', ads = 1 }: { children: ReactNode; area?: 'content' | 'tool'; ads?: number }) {
  const top = area === 'tool' ? 'pt-28' : ''; // The tool overlaps the green hero; the rails start below it.
  return (
    <div className="mx-auto flex w-full max-w-[1400px] justify-center gap-6">
      <Rail name={`${area}-left`} count={ads} className={top} />
      <div className="w-full min-w-0 max-w-5xl flex-1">{children}</div>
      <Rail name={`${area}-right`} count={ads} className={top} />
    </div>
  );
}

/** Tool in the middle, one ad rail on each side (wide screens), one ad below. */
export function ToolLayoutWithAds({ children }: { children: ReactNode }) {
  return (
    <div className="px-4">
      <ContentWithRails area="tool">
        {children}
        <AdPlace name="below-tool" className="mt-10" />
      </ContentWithRails>
    </div>
  );
}
