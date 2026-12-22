import { resolveAd } from '@/lib/ads';
import type { AdSlotName } from '@/config/ads';
import { AdFrame } from './AdFrame';

const isImageAd = (code: string) => code.includes('<!-- [IMAGE_AD]');

/** Renders nothing when the position has no ad code, so no empty boxes appear. */
export async function AdUnit({ type = 'section', className = '' }: { type?: AdSlotName; className?: string }) {
  const ad = await resolveAd(type);
  if (!ad) return null;

  return (
    <AdFrame
      slot={type}
      hasDesktop={ad.desktop !== ''}
      hasMobile={ad.mobile !== ''}
      desktopImageHtml={isImageAd(ad.desktop) ? ad.desktop : undefined}
      mobileImageHtml={isImageAd(ad.mobile) ? ad.mobile : undefined}
      className={className}
    />
  );
}
