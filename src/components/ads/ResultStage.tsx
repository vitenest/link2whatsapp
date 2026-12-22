'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { ArrowDown, Loader2 } from 'lucide-react';
import { AdPlace } from '@/components/ads/AdPlace';
import { slowScrollTo, untilVisitorActs } from '@/lib/scroll';
import { waitForAds } from '@/lib/waitForAds';

/**
 * What every tool shows after "Generate": two ads, the result, one more ad.
 * It waits for the two ads to load and then scrolls slowly past them.
 * Change `run` each time the visitor generates, to scroll again. `onReady` gets
 * that number back once the wait is over.
 */
export function ResultStage({ run, onReady, children }: { run: number; onReady: (run: number) => void; children: ReactNode }) {
  const adsRef = useRef<HTMLDivElement>(null);
  const resultRef = useRef<HTMLDivElement>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!adsRef.current) return;
    let current = true;
    const visitor = untilVisitorActs();
    setLoading(true);
    waitForAds(adsRef.current, visitor.signal).then(() => {
      if (!current) return;
      setLoading(false);
      onReady(run);
      if (!visitor.signal.aborted && resultRef.current) slowScrollTo(resultRef.current, visitor);
    });
    return () => {
      current = false;
      visitor.abort();
    };
  }, [run, onReady]);

  return (
    <div className="mt-6">
      <button
        type="button"
        onClick={() => resultRef.current?.scrollIntoView()}
        className="mx-auto flex min-h-11 items-center gap-2 px-4 text-sm font-semibold text-brand-deep hover:underline"
      >
        {loading ? <Loader2 size={16} className="animate-spin" /> : <ArrowDown size={16} />}
        {loading ? 'Getting your result ready' : 'Your result is ready below'}
      </button>
      <div ref={adsRef} className="my-6 space-y-8">
        <AdPlace name="before-result" eager />
        <AdPlace name="before-result-2" eager />
      </div>
      <div ref={resultRef} className="scroll-mt-24">{children}</div>
      <AdPlace name="after-result" className="mt-8" />
    </div>
  );
}
