'use client';

import { useEffect, useRef, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import {
  pageview,
  trackScrollDepth,
  trackEvent,
  trackPhoneClick,
  GOOGLE_ADS_CONVERSIONS,
} from '@/lib/gtag';
import { captureTrackingParams, sanitizeBrowserUrl } from '@/lib/tracking-params';

const GOOGLE_FORWARDING_TARGETS = [
  {
    sendTo: GOOGLE_ADS_CONVERSIONS.PHONE_CALL_FORWARDING_LIVINGSTON,
    number: '(973) 322-0100',
  },
  {
    sendTo: GOOGLE_ADS_CONVERSIONS.PHONE_CALL_FORWARDING_DENVILLE,
    number: '(973) 625-7970',
  },
  {
    sendTo: GOOGLE_ADS_CONVERSIONS.PHONE_CALL_FORWARDING_NEWARK,
    number: '(973) 877-5534',
  },
];

function triggerGoogleForwardingSwap() {
  if (typeof window === 'undefined' || typeof window.gtag !== 'function') return;
  try {
    for (const target of GOOGLE_FORWARDING_TARGETS) {
      window.gtag('config', target.sendTo, {
        phone_conversion_number: target.number,
      });
    }
  } catch {
    // Ignore swap errors
  }
}

function AnalyticsNavigationObserver() {
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const lastTrackedPath = useRef<string | null>(null);

  // Capture Google Ads Click IDs and UTM params, and track SPA route page views
  // Initial page_view is sent directly by gtag('config', GA_MEASUREMENT_ID) in layout.tsx
  // to prevent GA4 "(not set)" landing pages on fast mobile bounces before React hydration.
  useEffect(() => {
    sanitizeBrowserUrl();
    captureTrackingParams();

    if (pathname) {
      if (lastTrackedPath.current === null) {
        lastTrackedPath.current = pathname;
      } else if (pathname !== lastTrackedPath.current) {
        lastTrackedPath.current = pathname;
        pageview(pathname);
      }
      triggerGoogleForwardingSwap();
    }
  }, [pathname, searchParams]);

  // Re-trigger Google Forwarding Number swap when dynamically imported sections mount new tel: links
  useEffect(() => {
    if (typeof window === 'undefined' || typeof MutationObserver === 'undefined') return;

    const rawOfficeDigits = ['9733220100', '9736257970', '9738775534'];
    let swapTimer: ReturnType<typeof setTimeout> | null = null;

    const hasUnswappedOfficeLink = (node: Node): boolean => {
      if (!(node instanceof Element)) return false;
      const links = node.matches('a[href^="tel:"]')
        ? [node]
        : Array.from(node.querySelectorAll('a[href^="tel:"]'));
      return links.some((el) => {
        const digits = (el.getAttribute('href') || '').replace(/\D/g, '');
        return rawOfficeDigits.some((raw) => digits.endsWith(raw));
      });
    };

    const observer = new MutationObserver((mutations) => {
      const addedOfficeLink = mutations.some((m) =>
        Array.from(m.addedNodes).some(hasUnswappedOfficeLink)
      );
      if (!addedOfficeLink) return;

      if (swapTimer) clearTimeout(swapTimer);
      swapTimer = setTimeout(() => {
        triggerGoogleForwardingSwap();
      }, 250);
    });

    observer.observe(document.body, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      if (swapTimer) clearTimeout(swapTimer);
    };
  }, []);

  // Track engagement milestones: scroll depth (25%, 50%, 75%, 90%)
  useEffect(() => {
    const milestones = [25, 50, 75, 90];
    const reachedMilestones = new Set<number>();

    let ticking = false;
    let lastCheck = 0;
    const handleScroll = () => {
      const now = Date.now();
      if (now - lastCheck < 300) return;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          lastCheck = Date.now();
          const scrollHeight = document.documentElement.scrollHeight - window.innerHeight;
          if (scrollHeight > 0) {
            const scrollPercent = Math.min(100, Math.round((window.scrollY / scrollHeight) * 100));

            for (const milestone of milestones) {
              if (scrollPercent >= milestone && !reachedMilestones.has(milestone)) {
                reachedMilestones.add(milestone);
                trackScrollDepth(milestone);
              }
            }

            if (reachedMilestones.size === milestones.length) {
              window.removeEventListener('scroll', handleScroll);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, [pathname]);

  // Track outbound link clicks, phone calls, and email clicks automatically
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a');
      if (!target || !target.href) return;

      // Automatically capture all tel: clicks across entire site
      if (target.href.startsWith('tel:')) {
        const phone = target.href.replace('tel:', '').trim();
        const trackingLabel =
          target.getAttribute('data-tracking-label') ||
          target.getAttribute('aria-label') ||
          target.innerText?.trim() ||
          phone;
        trackPhoneClick(trackingLabel, phone);
        return;
      }

      // Automatically capture all mailto: clicks
      if (target.href.startsWith('mailto:')) {
        const email = target.href.replace('mailto:', '').split('?')[0].trim();
        trackEvent({
          action: 'contact',
          category: 'Conversion',
          label: email,
          customParams: {
            method: 'email',
            email_address: email,
          },
        });
        return;
      }

      // Declarative event tracking for Server Component CTA links
      const trackAction = target.dataset.trackAction;
      if (trackAction) {
        trackEvent({
          action: trackAction,
          category: target.dataset.trackCategory || 'Engagement',
          label: target.dataset.trackLabel || target.innerText?.trim() || undefined,
        });
      }

      try {
        const url = new URL(target.href);
        const isExternal =
          url.hostname !== window.location.hostname &&
          !target.href.startsWith('tel:') &&
          !target.href.startsWith('mailto:');

        if (isExternal) {
          trackEvent({
            action: 'outbound_link_click',
            category: 'Engagement',
            label: target.href,
            customParams: {
              outbound: true,
              link_url: target.href,
              link_domain: url.hostname,
            },
          });
        }
      } catch {
        // Ignore invalid URLs
      }
    };

    document.addEventListener('click', handleDocumentClick, { passive: true });
    return () => document.removeEventListener('click', handleDocumentClick);
  }, []);

  return null;
}

export default function AnalyticsTracker() {
  return (
    <Suspense fallback={null}>
      <AnalyticsNavigationObserver />
    </Suspense>
  );
}
