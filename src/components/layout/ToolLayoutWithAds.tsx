import { ReactNode } from 'react';
import { AdUnit } from '@/components/ads/AdUnit';

export function ToolLayoutWithAds({ children }: { children: ReactNode }) {
  return (
    <div className="flex justify-center gap-6 xl:gap-12 w-full max-w-[1400px] mx-auto px-4 relative z-20">
      {/* Left Vertical Ad - Visible on large screens */}
      <div className="hidden xl:block w-[160px] flex-shrink-0 pt-8">
        <div className="sticky top-24">
          <AdUnit format="160x600" />
        </div>
      </div>
      
      {/* Main Content Area */}
      <div className="flex-grow max-w-4xl w-full">
        {children}
      </div>

      {/* Right Vertical Ad - Visible on large screens */}
      <div className="hidden xl:block w-[160px] flex-shrink-0 pt-8">
        <div className="sticky top-24">
          <AdUnit format="160x600" />
        </div>
      </div>
    </div>
  );
}
