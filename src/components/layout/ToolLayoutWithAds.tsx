import { ReactNode } from 'react';
import { AdUnit } from '@/components/ads/AdUnit';

export function ToolLayoutWithAds({ children }: { children: ReactNode }) {
  return (
    <div className="flex flex-col items-center w-full">
      <div className="flex justify-center gap-6 xl:gap-12 w-full max-w-[1400px] mx-auto px-4 relative z-20">
        {/* Left Vertical Ad - Visible on large screens */}
        <div className="hidden xl:block w-[160px] flex-shrink-0 pt-8">
          <div className="sticky top-24">
            <AdUnit type="side" />
          </div>
        </div>
        
        {/* Main Content Area */}
        <div className="flex-grow max-w-4xl w-full flex flex-col items-center">
          {children}
          
          {/* Bottom Ad - Below the tool */}
          <div className="mt-12 mb-8 w-full">
            <AdUnit type="bottom" />
          </div>
        </div>

        {/* Right Vertical Ad - Visible on large screens */}
        <div className="hidden xl:block w-[160px] flex-shrink-0 pt-8">
          <div className="sticky top-24">
            <AdUnit type="side" />
          </div>
        </div>
      </div>
    </div>
  );
}
