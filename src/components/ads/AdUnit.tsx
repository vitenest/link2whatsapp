import Script from 'next/script';

export function AdUnit({ className = '', format = 'standard' }: { className?: string, format?: 'standard' | '300x50' | '160x600' | '300x250' }) {
  const minHeightClass = format === '300x50' ? 'min-h-[50px]' : format === '160x600' ? 'min-h-[600px]' : format === '300x250' ? 'min-h-[250px]' : 'min-h-[90px]';
  const widthClass = format === '300x50' || format === '300x250' ? 'w-[300px]' : format === '160x600' ? 'w-[160px]' : 'w-full';
  
  return (
    <div className={`${widthClass} ${minHeightClass} mx-auto bg-gray-50 border border-gray-200 rounded-lg flex flex-col items-center justify-center p-2 text-gray-400 text-[10px] tracking-widest uppercase ${className}`}>
      <span className="mb-1">Advertisement</span>
      <div id="ad-slot-placeholder" className={`w-full ${minHeightClass} flex items-center justify-center`}>
        {/* Ad logic goes here. Use Script with lazyOnload to prevent blocking public page rendering */}
        <Script 
          id="ad-script" 
          strategy="lazyOnload" 
          src="https://example.com/ad-network.js" 
        />
      </div>
    </div>
  );
}
