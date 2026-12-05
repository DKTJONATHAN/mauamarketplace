import { useEffect, useRef } from 'react';
import { useLocation } from 'react-router-dom';

// AdSense Auto ads are deliberately limited to curated, informational pages.
// User-generated listings, search results, category feeds, profiles and account
// screens must not inherit ads merely because the global app shell loaded.
const ADSENSE_ELIGIBLE_PATHS = new Set([
  '/advertise',
  '/privacy',
  '/refund-policy',
  '/rules',
  '/safety',
  '/terms',
]);

export function isAdSenseEligiblePath(pathname: string): boolean {
  return ADSENSE_ELIGIBLE_PATHS.has(pathname.replace(/\\/+$/, '') || '/');
}

export function AdSenseRouteGuard() {
  const { pathname, search, hash } = useLocation();
  const eligible = isAdSenseEligiblePath(pathname);
  const previousEligibility = useRef<boolean | null>(null);

  useEffect(() => {
    const previous = previousEligibility.current;

    // The AdSense library cannot be reliably unloaded after execution. Force a
    // document navigation when crossing the eligible boundary so the next
    // document starts cleanly without the library on excluded screens.
    if (previous !== null && previous !== eligible) {
      window.location.replace(`${pathname}${search}${hash}`);
      return;
    }

    previousEligibility.current = eligible;
    if (!eligible) return;
    if (document.querySelector('script[data-maua-adsense="true"]')) return;

    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=ca-pub-9291176772735390';
    script.crossOrigin = 'anonymous';
    script.dataset.mauaAdsense = 'true';
    document.head.appendChild(script);
  }, [eligible, pathname, search, hash]);

  return null;
}
