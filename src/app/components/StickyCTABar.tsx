'use client';

import { useState, useEffect } from 'react';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import { GoogleGIcon } from '@/app/components/GoogleReviewPill';
import { openConsultModal } from '@/lib/consult-modal';
import {
  applyStoredGoogleForwardingNumbers,
  extractDialedPhone,
  trackEvent,
  trackPhoneClick,
} from '@/lib/gtag';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
import { useGoogleReviews } from '@/lib/use-google-reviews';
import {
  getDefaultOfficeContextForCity,
  getNjOfficeStatus,
  getOfficeCityFromPathname,
  getOfficeContext,
  setUrlLocationParam,
  type NjOfficeStatus,
  type OfficeCity,
  type OfficeContext,
} from '@/lib/tracking-params';

const STICKY_OFFICES: Array<{
  city: OfficeCity;
  phoneDisplay: string;
  phoneHref: string;
}> = [
  { city: 'Livingston', phoneDisplay: '(973) 322-0100', phoneHref: 'tel:9733220100' },
  { city: 'Denville', phoneDisplay: '(973) 625-7970', phoneHref: 'tel:9736257970' },
  { city: 'Newark', phoneDisplay: '(973) 877-5534', phoneHref: 'tel:9738775534' },
];

export default function StickyCTABar({
  initialReviews,
}: {
  initialReviews?: GoogleReviewsSummary;
} = {}) {
  const reviews = useGoogleReviews(initialReviews);
  const pathname = usePathname();
  const routeCity = getOfficeCityFromPathname(pathname);
  const [mobileVisible, setMobileVisible] = useState(true);
  const [desktopVisible, setDesktopVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);
  const [office, setOffice] = useState<OfficeContext>(() =>
    getDefaultOfficeContextForCity(routeCity)
  );
  const [officeStatus, setOfficeStatus] = useState<NjOfficeStatus>({
    isOpen: true,
    isSameDayCallback: false,
    badgeText: '',
    shortStatus: '',
  });

  useEffect(() => {
    const syncStickyOffice = () => {
      setOffice(getOfficeContext());
      setOfficeStatus(getNjOfficeStatus());
    };
    syncStickyOffice();
    window.addEventListener('mec-office-change', syncStickyOffice);
    window.addEventListener('mec-forwarded-number', syncStickyOffice);

    const observedElements = new Set<Element>();
    const intersectingElements = new Set<Element>();
    let isAtBookingOrFooter = false;

    let observer: IntersectionObserver | null = null;
    let mutationObserver: MutationObserver | null = null;
    let mutationTimeout: ReturnType<typeof setTimeout> | null = null;
    let lastMobileVisible = true;
    let lastDesktopVisible = false;

    const updateVisibility = (nextMobile: boolean, nextDesktop: boolean) => {
      if (nextMobile !== lastMobileVisible) {
        lastMobileVisible = nextMobile;
        setMobileVisible(nextMobile);
      }
      if (nextDesktop !== lastDesktopVisible) {
        lastDesktopVisible = nextDesktop;
        setDesktopVisible(nextDesktop);
      }
    };

    const observeTargets = () => {
      if (!observer) return;
      const candidates = [
        document.getElementById('booking'),
        document.getElementById('bottom-booking'),
        document.getElementById('consultation'),
        document.querySelector('footer'),
      ].filter(Boolean) as Element[];

      candidates.forEach((el) => {
        if (!observedElements.has(el)) {
          observedElements.add(el);
          observer?.observe(el);
        }
      });

      if (
        document.getElementById('bottom-booking') ||
        document.getElementById('booking') ||
        document.getElementById('consultation')
      ) {
        mutationObserver?.disconnect();
        mutationObserver = null;
        if (mutationTimeout) {
          clearTimeout(mutationTimeout);
          mutationTimeout = null;
        }
      }
    };

    if (typeof window !== 'undefined' && 'IntersectionObserver' in window) {
      observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              intersectingElements.add(entry.target);
            } else {
              intersectingElements.delete(entry.target);
            }
          });
          isAtBookingOrFooter = intersectingElements.size > 0;
          updateVisibility(!isAtBookingOrFooter, !isAtBookingOrFooter && window.scrollY > 400);
        },
        { rootMargin: '100px 0px 100px 0px' }
      );

      observeTargets();

      if (
        !document.getElementById('bottom-booking') &&
        !document.getElementById('booking') &&
        !document.getElementById('consultation') &&
        typeof MutationObserver !== 'undefined'
      ) {
        mutationObserver = new MutationObserver(() => {
          observeTargets();
        });
        mutationObserver.observe(document.body, { childList: true, subtree: true });
        mutationTimeout = setTimeout(() => {
          mutationObserver?.disconnect();
          mutationObserver = null;
        }, 5000);
      }
    }

    const handleScroll = () => {
      if (isAtBookingOrFooter) return;
      updateVisibility(!isAtBookingOrFooter, !isAtBookingOrFooter && window.scrollY > 400);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();

    return () => {
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('mec-office-change', syncStickyOffice);
      window.removeEventListener('mec-forwarded-number', syncStickyOffice);
      if (observer) observer.disconnect();
      if (mutationObserver) mutationObserver.disconnect();
      if (mutationTimeout) clearTimeout(mutationTimeout);
    };
  }, [dismissed, pathname]);

  const handleOfficeSwitch = (city: OfficeCity) => {
    setUrlLocationParam(city);
    const nextOffice = getOfficeContext();
    setOffice(nextOffice);
    applyStoredGoogleForwardingNumbers();
    trackEvent({
      action: 'sticky_office_switch',
      category: 'Engagement',
      label: city,
    });
  };

  const handlePhoneClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const dialedNumber = extractDialedPhone(e.currentTarget, office.phoneDisplay);
    trackPhoneClick(`Sticky CTA Bar: ${dialedNumber}`, dialedNumber);
  };

  const handleBookClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    trackEvent({
      action: 'sticky_booking_click',
      category: 'Conversion',
      label: 'Book Consultation',
    });
    openConsultModal({ source: 'Sticky CTA Bar' });
  };

  const fallbackHref = pathname === '/' ? '#bottom-booking' : '#consultation';

  if (dismissed) return null;

  return (
    <>
      {/* Mobile Sticky Bottom Bar: Explicit Call Now + Book Consult */}
      <div
        className={`fixed bottom-0 left-0 right-0 z-40 md:hidden print:hidden transition-[transform,opacity] duration-300 ease-out ${
          mobileVisible
            ? 'translate-y-0 opacity-100 pointer-events-auto visible'
            : 'translate-y-full opacity-0 pointer-events-none invisible'
        }`}
        role="complementary"
        aria-label="Quick consultation actions"
        aria-hidden={!mobileVisible}
      >
        <div className="h-6 bg-gradient-to-t from-background/85 to-transparent pointer-events-none" />

        <div className="bg-[#0d0e12] border-t border-primary/40 px-3 py-2.5 shadow-[0_-10px_34px_rgba(0,0,0,0.85)]">
          <div className="flex items-center gap-2">
            {/* Explicit Mobile Call CTA with Visible Local 973 Number (CallRail-swappable) */}
            <a
              key={`mobile-sticky-${office.phoneHref}`}
              href={office.phoneHref}
              suppressHydrationWarning
              tabIndex={mobileVisible ? 0 : -1}
              onClick={handlePhoneClick}
              className="btn-premium-secondary flex-[1.22] flex items-center justify-center gap-1.5 px-2 xs:px-2.5 py-2 min-h-[48px] rounded-full text-[13px] xs:text-[13.5px] font-extrabold text-center leading-tight touch-manipulation whitespace-nowrap tabular-nums focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              aria-label={`Call Marano Eye Care ${office.phoneDisplay}`}
            >
              <Icon name="PhoneIcon" size={15} className="text-primary shrink-0" />
              <span className="text-white" suppressHydrationWarning>
                {office.phoneDisplay}
              </span>
            </a>

            {/* Primary Book CTA */}
            <a
              href={fallbackHref}
              tabIndex={mobileVisible ? 0 : -1}
              onClick={handleBookClick}
              className="btn-premium-primary flex-[1.08] flex items-center justify-center gap-1.5 px-2.5 xs:px-3.5 py-2 rounded-full text-[13px] xs:text-[13.5px] font-extrabold text-center leading-tight touch-manipulation min-h-[48px] group whitespace-nowrap focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <span>Book Consult</span>
              <Icon
                name="ArrowRightIcon"
                size={14}
                className="text-black shrink-0 transition-transform group-hover:translate-x-0.5"
              />
            </a>

            {/* Compact Dismiss (44x44px minimum target) */}
            <button
              type="button"
              tabIndex={mobileVisible ? 0 : -1}
              onClick={() => {
                setDismissed(true);
                trackEvent({
                  action: 'sticky_bar_dismiss',
                  category: 'Engagement',
                  label: 'Dismiss Sticky Bar (Mobile)',
                });
              }}
              className="flex items-center justify-center min-w-[44px] min-h-[44px] w-11 h-11 rounded-full text-slate-300 hover:text-white active:bg-white/10 transition-colors touch-manipulation shrink-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              aria-label="Dismiss quick actions bar"
            >
              <Icon name="XMarkIcon" size={18} />
            </button>
          </div>
          <div className="safe-area-pb" />
        </div>
      </div>

      {/* Desktop & Tablet Floating Single-Line Conversion Pill */}
      <div
        className={`hidden md:flex justify-center print:hidden fixed bottom-5 inset-x-4 z-40 pointer-events-none transition-[transform,opacity] duration-300 ease-out ${
          desktopVisible ? 'translate-y-0 opacity-100 visible' : 'translate-y-8 opacity-0 invisible'
        }`}
        role="complementary"
        aria-label="Schedule cataract consultation"
        aria-hidden={!desktopVisible}
      >
        <div
          className={`sticky-cta-pill inline-flex max-w-full items-center flex-nowrap gap-2.5 xl:gap-3.5 py-1.5 pr-1.5 rounded-full ${
            routeCity ? 'pl-4' : 'pl-3.5 lg:pl-1.5'
          } ${desktopVisible ? 'pointer-events-auto' : 'pointer-events-none'}`}
        >
          {/* Left Functional Anchor: Office Switcher (homepage/general) or Live Status (city pages) */}
          {!routeCity ? (
            <div
              role="group"
              aria-label="Select NJ office"
              className="hidden lg:inline-flex items-center h-11 p-1 gap-0.5 rounded-full bg-white/[0.04] border border-white/[0.09] shrink-0"
            >
              {STICKY_OFFICES.filter(
                (item) => office.city === 'Newark' || item.city !== 'Newark'
              ).map((item) => {
                const active = (office.city || 'Livingston') === item.city;
                return (
                  <button
                    key={item.city}
                    type="button"
                    tabIndex={desktopVisible ? 0 : -1}
                    aria-pressed={active}
                    title={active && officeStatus.badgeText ? officeStatus.badgeText : undefined}
                    onClick={() => handleOfficeSwitch(item.city)}
                    className={`relative inline-flex items-center gap-1.5 h-9 px-2.5 xl:px-3.5 rounded-full text-xs font-bold whitespace-nowrap transition-[color,background-color,border-color,box-shadow] duration-200 after:content-[''] after:absolute after:-inset-y-1 after:inset-x-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                      active
                        ? 'bg-gradient-to-b from-[#d4af62]/25 to-[#c5a059]/10 text-[#FFF5DC] border border-primary/45 shadow-[inset_0_1px_0_rgba(255,245,218,0.28)]'
                        : 'text-slate-300 hover:text-white hover:bg-white/[0.05] border border-transparent'
                    }`}
                  >
                    {active && (
                      <span
                        className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                          officeStatus.isOpen
                            ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.9)]'
                            : 'bg-primary shadow-[0_0_6px_rgba(197,160,89,0.85)]'
                        }`}
                        aria-hidden="true"
                      />
                    )}
                    <span>{item.city}</span>
                  </button>
                );
              })}
            </div>
          ) : (
            <div
              className="hidden lg:inline-flex items-center gap-2 whitespace-nowrap shrink-0"
              title={officeStatus.badgeText || undefined}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${
                  officeStatus.isOpen
                    ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)]'
                    : 'bg-primary shadow-[0_0_8px_rgba(197,160,89,0.85)]'
                }`}
                aria-hidden="true"
              />
              <span className="text-[13px] font-semibold text-white">
                {officeStatus.shortStatus || `${routeCity}, NJ`}
              </span>
            </div>
          )}

          <span className="hidden lg:block w-px h-5 bg-white/[0.12] shrink-0" aria-hidden="true" />

          {/* Single-Line Trust Proof: Live Google Reviews + Medicare Accepted */}
          <div className="flex items-center gap-2.5 xl:gap-3 whitespace-nowrap tabular-nums shrink-0">
            <span
              className="inline-flex items-center gap-1.5 text-[13px] leading-none text-slate-100 shrink-0"
              title={`Rated ${reviews.ratingFormatted} out of 5 stars across ${reviews.displayCount} Google reviews`}
            >
              <span className="w-[18px] h-[18px] rounded-full bg-white/[0.08] border border-white/[0.14] inline-flex items-center justify-center shrink-0">
                <GoogleGIcon className="w-[11px] h-[11px] shrink-0" />
              </span>
              <strong className="font-extrabold text-white tracking-tight">
                {reviews.ratingFormatted}
              </strong>
              <Icon
                name="StarIcon"
                variant="solid"
                size={12}
                className="text-primary shrink-0 -ml-0.5 -mt-[1px]"
              />
              <span className="text-slate-200 font-medium">
                ({reviews.displayCount}
                <span className="hidden xl:inline"> Google</span>
                <span
                  className={office.city === 'Newark' ? 'hidden xl:inline' : 'hidden lg:inline'}
                >
                  {' '}
                  Reviews
                </span>
                )
              </span>
            </span>

            <span className="w-px h-3.5 bg-white/[0.14] shrink-0" aria-hidden="true" />

            <span className="inline-flex items-center gap-1.5 text-[13px] leading-none font-semibold text-slate-100 shrink-0">
              <Icon
                name="ShieldCheckIcon"
                size={14}
                className="text-emerald-400 shrink-0"
                aria-hidden="true"
              />
              <span>Medicare Accepted</span>
            </span>
          </div>

          {/* Right Conversion Actions (All 44px height, concentric with outer capsule) */}
          <div className="flex items-center gap-1.5 lg:gap-2 shrink-0 ml-0.5">
            <a
              key={`desktop-sticky-${office.phoneHref}`}
              href={office.phoneHref}
              suppressHydrationWarning
              tabIndex={desktopVisible ? 0 : -1}
              onClick={handlePhoneClick}
              title={officeStatus.badgeText || undefined}
              aria-label={`Call Marano Eye Care ${office.city ? `${office.city} Office ` : ''}at ${office.phoneDisplay}${officeStatus.shortStatus ? ` — ${officeStatus.shortStatus}` : ''}`}
              className="inline-flex items-center justify-center gap-2 h-11 px-3.5 xl:px-4 rounded-full border border-primary/35 bg-white/[0.04] hover:bg-primary/15 hover:border-primary/75 text-white text-[13.5px] font-bold transition-[background-color,border-color,color] whitespace-nowrap tabular-nums focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <Icon name="PhoneIcon" size={14} className="text-primary shrink-0" />
              <span suppressHydrationWarning>{office.phoneDisplay}</span>
            </a>

            <a
              href={fallbackHref}
              tabIndex={desktopVisible ? 0 : -1}
              onClick={handleBookClick}
              className="btn-premium-primary inline-flex items-center justify-center gap-1.5 h-11 px-4 xl:px-5 bg-primary text-[#000000] rounded-full text-[13.5px] font-extrabold hover:bg-accent transition-[transform,background-color] whitespace-nowrap group focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <span>Book MD Consult</span>
              <Icon
                name="ArrowRightIcon"
                size={14}
                className="text-black shrink-0 transition-transform group-hover:translate-x-0.5"
              />
            </a>

            <button
              type="button"
              tabIndex={desktopVisible ? 0 : -1}
              onClick={() => {
                setDismissed(true);
                trackEvent({
                  action: 'sticky_bar_dismiss',
                  category: 'Engagement',
                  label: 'Dismiss Sticky Bar (Desktop)',
                });
              }}
              className="flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full text-slate-300/80 hover:text-white hover:bg-white/[0.08] transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              aria-label="Dismiss consultation bar"
            >
              <Icon name="XMarkIcon" size={16} />
            </button>
          </div>
        </div>
      </div>
    </>
  );
}
