'use client';
import { useEffect, useRef } from 'react';
import { useRouter, usePathname, useSearchParams } from 'next/navigation';
import { useExplore } from './store';
import { TOPIC_ALL } from './data';

/**
 * Bidirectional sync between the Zustand store and the URL query string.
 * Mount this once at the top of a page that wants deep-linking.
 */
export function useUrlSync() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const hydrated = useRef(false);

  const { country, topic, globeMetric, bubbleBucket, hydrateFromUrl } = useExplore();

  // hydrate from URL on first mount
  useEffect(() => {
    if (hydrated.current) return;
    hydrated.current = true;
    hydrateFromUrl(new URLSearchParams(searchParams.toString()));
  }, [searchParams, hydrateFromUrl]);

  // write back to URL on changes
  useEffect(() => {
    if (!hydrated.current) return;
    const sp = new URLSearchParams();
    if (country) sp.set('country', country);
    if (topic && topic !== TOPIC_ALL) sp.set('topic', topic);
    if (globeMetric && globeMetric !== 'gap') sp.set('metric', globeMetric);
    if (bubbleBucket && bubbleBucket !== 'combined') sp.set('bubble', bubbleBucket);
    sp.set('year', '2025');
    const q = sp.toString();
    const target = q ? `${pathname}?${q}` : pathname;
    // avoid unnecessary history entries
    router.replace(target, { scroll: false });
  }, [country, topic, globeMetric, bubbleBucket, pathname, router]);
}
