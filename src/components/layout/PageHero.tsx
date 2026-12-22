import type { ReactNode } from 'react';
import { Breadcrumbs } from '@/components/seo/Breadcrumbs';

interface PageHeroProps {
  title: string;
  intro?: ReactNode;
  crumbs?: { name: string; slug: string }[];
  /** Leaves room for the next block to sit over the lower edge (use with `overlap`). */
  roomBelow?: boolean;
  children?: ReactNode;
}

/** Classes for the block that overlaps a hero with `roomBelow`. */
export const overlap = 'relative z-10 -mt-24';

export function PageHero({ title, intro, crumbs, roomBelow = false, children }: PageHeroProps) {
  return (
    <section className={`doodle w-full bg-brand-deep text-white ${roomBelow ? 'pb-36' : 'pb-14'}`}>
      <div className="mx-auto max-w-5xl px-4 pt-8 text-center xl:px-0 [&_nav_ol]:justify-center">
        {crumbs && <Breadcrumbs crumbs={crumbs} />}
        <h1 className={`mx-auto max-w-4xl text-balance text-[2.14rem] font-bold leading-[1.05] tracking-tight md:text-[3.56rem] ${crumbs ? 'mt-10' : 'mt-10 md:mt-18'}`}>
          {title}
        </h1>
        {intro && <div className="mx-auto mt-5 max-w-2xl text-pretty text-lg leading-relaxed text-white/85 md:text-xl">{intro}</div>}
        {children}
      </div>
    </section>
  );
}
