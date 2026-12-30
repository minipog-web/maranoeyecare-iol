'use client';

import { useEffect, useRef, Suspense } from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import {
  applyStoredGoogleForwardingNumbers,
  extractDialedPhone,
  pageview,
  trackScrollDepth,
  trackEvent,
  trackPhoneClick,
} from '@/lib/gtag';
import { captureTrackingParams, sanitizeBrowserUrl } from '@/lib/tracking-params';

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
    window.dispatchEvent(new CustomEvent('mec-office-change'));

    if (pathname) {
      if (lastTrackedPath.current === null) {
        lastTrackedPath.current = pathname;
        applyStoredGoogleForwardingNumbers();
      } else if (pathname !== lastTrackedPath.current) {
        lastTrackedPath.current = pathname;
        pageview(pathname);
        applyStoredGoogleForwardingNumbers();
      }
    }
  }, [pathname, searchParams]);

  useEffect(() => {
    const handlePopState = () => {
      sanitizeBrowserUrl();
      captureTrackingParams();
      window.dispatchEvent(new CustomEvent('mec-office-change'));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Re-trigger Google Forwarding Number swap when dynamically imported sections mount new tel: links
  useEffect(() => {
    if (typeof window === 'undefined' || typeof MutationObserver === 'undefined') return;

    const rawOfficeDigits = ['9733220100', '9736257970', '9738775534'];
    let swapTimer: ReturnType<typeof setTimeout> | null = null;
    let lastSwapAt = 0;

    const hasUnswappedOfficeLink = (node: Node): boolean => {
      if (node.nodeType !== 1) return false;
      const el = node as Element;
      if (el.tagName === 'A') {
        const href = el.getAttribute('href') || '';
        if (!href.startsWith('tel:')) return false;
        const digits = href.replace(/\D/g, '');
        return rawOfficeDigits.some((raw) => digits.endsWith(raw));
      }
      // Fast-path: skip tiny leaf elements or non-section nodes that can't contain office links
      if (!el.firstElementChild) return false;
      const telLink = el.querySelector('a[href^="tel:"]');
      if (!telLink) return false;
      const links = el.querySelectorAll('a[href^="tel:"]');
      for (let i = 0; i < links.length; i++) {
        const href = links[i].getAttribute('href') || '';
        const digits = href.replace(/\D/g, '');
        if (rawOfficeDigits.some((raw) => digits.endsWith(raw))) {
          return true;
        }
      }
      return false;
    };

    const observer = new MutationObserver((mutations) => {
      if (Date.now() - lastSwapAt < 1000) return;
      let addedOfficeLink = false;
      for (let i = 0; i < mutations.length; i++) {
        const addedNodes = mutations[i].addedNodes;
        if (addedNodes.length === 0) continue;
        for (let j = 0; j < addedNodes.length; j++) {
          if (hasUnswappedOfficeLink(addedNodes[j])) {
            addedOfficeLink = true;
            break;
          }
        }
        if (addedOfficeLink) break;
      }
      if (!addedOfficeLink) return;

      if (swapTimer) clearTimeout(swapTimer);
      swapTimer = setTimeout(() => {
        lastSwapAt = Date.now();
        applyStoredGoogleForwardingNumbers();
      }, 400);
    });

    const root = document.getElementById('main-content') || document.body;
    observer.observe(root, { childList: true, subtree: true });

    // Disconnect after dynamic sections have hydrated so ongoing UI interactions have zero observer overhead
    const disconnectTimer = setTimeout(() => {
      observer.disconnect();
    }, 5000);

    return () => {
      observer.disconnect();
      clearTimeout(disconnectTimer);
      if (swapTimer) clearTimeout(swapTimer);
    };
  }, [pathname]);

  // Track engagement milestones: scroll depth (25%, 50%, 75%, 90%)
  useEffect(() => {
    const milestones = [25, 50, 75, 90];
    const reachedMilestones = new Set<number>();

    let ticking = false;
    let lastCheck = 0;
    let cachedMaxScroll: number | null = null;

    const handleResize = () => {
      cachedMaxScroll = null;
    };

    const handleScroll = () => {
      const now = Date.now();
      if (now - lastCheck < 300) return;

      if (!ticking) {
        window.requestAnimationFrame(() => {
          lastCheck = Date.now();
          if (cachedMaxScroll === null) {
            cachedMaxScroll = document.documentElement.scrollHeight - window.innerHeight;
          }
          const scrollHeight = cachedMaxScroll;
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
              window.removeEventListener('resize', handleResize);
            }
          }
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener('resize', handleResize, { passive: true });
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('resize', handleResize);
    };
  }, [pathname]);

  // Track outbound link clicks, phone calls, and email clicks automatically
  useEffect(() => {
    const handleDocumentClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement)?.closest('a');
      if (!target || !target.href) return;

      // Automatically capture all tel: clicks across entire site
      if (target.href.startsWith('tel:')) {
        const rawPhone = target.href.replace(/^tel:/i, '').trim();
        const phone = extractDialedPhone(target, rawPhone);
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
