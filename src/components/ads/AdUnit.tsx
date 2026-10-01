import prisma from '@/lib/prisma';
import { RawHtmlInjector } from './RawHtmlInjector';

export async function AdUnit({ type = 'section', className = '' }: { type?: 'top' | 'side' | 'bottom' | 'section' | 'left' | 'right', className?: string }) {
  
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

  if (type === 'side' || type === 'left' || type === 'right') {
    customClassDesktop = 'hidden xl:flex justify-center w-full';
    customClassMobile = 'flex xl:hidden justify-center w-full';
  }

  return (
    <div className={`w-full ${className}`}>
      {desktopCode && (
        <div className={customClassDesktop}>
          <RawHtmlInjector html={desktopCode} />
        </div>
      )}
      {mobileCode && (
        <div className={customClassMobile}>
          <RawHtmlInjector html={mobileCode} />
        </div>
      )}
    </div>
  );
}
