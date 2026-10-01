import prisma from '@/lib/prisma';
import { RawHtmlInjector } from './RawHtmlInjector';
import { unstable_noStore as noStore } from 'next/cache';

export async function AdUnit({ type = 'section', className = '' }: { type?: 'top' | 'side' | 'bottom' | 'section' | 'left' | 'right', className?: string }) {
  noStore(); // Opt out of static rendering so ads are always fresh
  
  // Fetch ad codes from DB
  let desktopCode = null;
  let mobileCode = null;
  
  try {
    const slot = await prisma.adSlot.findUnique({
      where: { slot: type }
    });
    if (slot && slot.enabled) {
      desktopCode = slot.desktopCode;
      mobileCode = slot.mobileCode;
    }
  } catch (error) {
    console.error('Error fetching ad slot:', error);
  }

  // If no ad code is configured in DB, render nothing to avoid empty spaces
  if (!desktopCode && !mobileCode) {
    return null;
  }

  // Adjust display classes based on the slot type
  let customClassDesktop = 'hidden md:flex justify-center w-full';
  let customClassMobile = 'flex md:hidden justify-center w-full';

  // Define sizes for iframes
  let deskW = '100%', deskH = '90px';
  let mobW = '100%', mobH = '250px';

  if (type === 'top' || type === 'section' || type === 'bottom') {
    deskW = '728px'; deskH = '90px';
    mobW = '300px'; mobH = '250px';
  }

  if (type === 'side' || type === 'left' || type === 'right') {
    customClassDesktop = 'hidden xl:flex justify-center w-full';
    customClassMobile = 'flex xl:hidden justify-center w-full';
    deskW = '160px'; deskH = '600px';
  }

  const renderCode = (code: string | null, device: 'desktop' | 'mobile', wrapperClass: string, w: string, h: string) => {
    if (!code) return null;
    const isImageAd = code.includes('<!-- [IMAGE_AD]');
    
    return (
      <div className={wrapperClass}>
        {isImageAd ? (
          <RawHtmlInjector html={code} />
        ) : (
          <iframe 
            src={`/api/display?slot=${type}&device=${device}`} 
            style={{ width: w, height: h, border: 'none', overflow: 'hidden' }}
            scrolling="no"
          />
        )}
      </div>
    );
  };

  return (
    <div className={`w-full ${className}`}>
      {renderCode(desktopCode, 'desktop', customClassDesktop, deskW, deskH)}
      {renderCode(mobileCode, 'mobile', customClassMobile, mobW, mobH)}
    </div>
  );
}
