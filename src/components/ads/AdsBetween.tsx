import { Children, Fragment, type ReactNode } from 'react';
import type { AdPlaceName } from '@/config/ads';
import { AdPlace } from './AdPlace';

const SECTION_PLACES = 6;

/** Puts an ad place between every two children. Children that render nothing must be null or false. */
export function AdsBetween({ children, className }: { children: ReactNode; className?: string }) {
  return Children.toArray(children).map((child, i) => (
    <Fragment key={i}>
      {i > 0 && <AdPlace name={`section-${((i - 1) % SECTION_PLACES) + 1}` as AdPlaceName} className={className} />}
      {child}
    </Fragment>
  ));
}
