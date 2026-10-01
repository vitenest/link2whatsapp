import prisma from '@/lib/prisma';
import { RawHtmlInjector } from './RawHtmlInjector';

export async function AdUnit({ type = 'section', className = '' }: { type?: 'top' | 'side' | 'bottom' | 'section' | 'left' | 'right', className?: string }) {
  
  // Fetch ad code from DB
  let adCode = null;
  try {
    const slot = await prisma.adSlot.findUnique({
      where: { slot: type }
    });
    if (slot && slot.enabled && slot.desktopCode) {
      adCode = slot.desktopCode;
    }
  } catch (error) {
    console.error('Error fetching ad slot:', error);
  }

  // If no ad code is configured in DB, render nothing to avoid empty spaces
  if (!adCode) {
    return null;
  }

  let customClass = '';

  if (type === 'top') {
    customClass = 'w-full flex justify-center hidden md:flex'; // Hide on mobile if preferred, or adjust
  } else if (type === 'side' || type === 'left' || type === 'right') {
    customClass = 'w-full flex justify-center hidden xl:flex';
  } else if (type === 'bottom' || type === 'section') {
    customClass = 'w-full flex justify-center';
  }

  return (
    <div className={`flex justify-center items-center ${customClass} ${className}`}>
      <RawHtmlInjector html={adCode} />
    </div>
  );
}
