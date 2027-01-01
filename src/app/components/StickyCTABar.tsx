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
        className={`fixed bottom-0 left-0 right-0 z-40 md:hidden transition-[transform,opacity] duration-300 ease-out will-change-transform ${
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

      {/* Desktop & Tablet Floating Conversion Bar */}
      <div
        className={`hidden md:block fixed bottom-5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-2.5rem)] max-w-[68rem] transition-[transform,opacity] duration-300 ease-out will-change-transform ${
          desktopVisible
            ? 'translate-y-0 opacity-100 pointer-events-auto visible'
            : 'translate-y-8 opacity-0 pointer-events-none invisible'
        }`}
        role="complementary"
        aria-label="Schedule cataract consultation"
        aria-hidden={!desktopVisible}
      >
        <div className="flex items-center justify-between gap-4 px-5 py-3 rounded-full bg-[#0e1017]/[0.97] border border-primary/35 shadow-[0_14px_45px_rgba(0,0,0,0.65),0_0_25px_rgba(197,160,89,0.14)]">
          <div className="flex items-center gap-3 min-w-0">
            <span
              className={`w-2.5 h-2.5 rounded-full shrink-0 ${
                officeStatus.isOpen
                  ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]'
                  : 'bg-primary shadow-[0_0_8px_rgba(197,160,89,0.85)]'
              }`}
              aria-hidden="true"
            />
            <div className="min-w-0 overflow-hidden">
              <div className="flex items-center gap-2">
                <p className="text-sm font-bold text-white truncate">
                  {officeStatus.shortStatus || 'Your Natural Lens Is Replaced Once'}
                </p>
                {!routeCity && (
                  <div
                    role="group"
                    aria-label="Select NJ office"
                    className="hidden xl:inline-flex items-center gap-1 p-0.5 rounded-full bg-white/[0.04] border border-white/10"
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
                          onClick={() => handleOfficeSwitch(item.city)}
                          className={`relative min-h-[36px] px-3 py-1.5 rounded-full text-xs font-bold transition-colors after:content-[''] after:absolute after:-inset-y-1 after:inset-x-0 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                            active
                              ? 'bg-primary/25 text-[#FFF3D6] border border-primary/50'
                              : 'text-slate-300 hover:text-white border border-transparent'
                          }`}
                        >
                          {item.city}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>
              <p className="mt-0.5 flex items-center gap-1.5 text-[13px] text-slate-200 whitespace-nowrap tabular-nums">
                <GoogleGIcon className="w-3 h-3 shrink-0" />
                <strong className="font-bold text-white">{reviews.ratingFormatted}</strong>
                <Icon
                  name="StarIcon"
                  variant="solid"
                  size={11}
                  className="text-primary shrink-0 -ml-0.5 -mt-[1px]"
                />
                <span className="text-slate-200 font-medium">
                  ({reviews.displayCount} <span className="hidden lg:inline">Google </span>Reviews)
                </span>
                <span className="hidden lg:inline text-white/25" aria-hidden="true">
                  ·
                </span>
                <span className="hidden lg:inline whitespace-nowrap text-slate-200">
                  Medicare Accepted
                </span>
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 shrink-0">
            <a
              key={`desktop-sticky-${office.phoneHref}`}
              href={office.phoneHref}
              suppressHydrationWarning
              tabIndex={desktopVisible ? 0 : -1}
              onClick={handlePhoneClick}
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-full border border-primary/40 bg-white/[0.04] hover:bg-primary/15 hover:border-primary text-white text-sm font-bold transition-colors whitespace-nowrap min-h-[44px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <Icon name="PhoneIcon" size={15} className="text-primary shrink-0" />
              <span suppressHydrationWarning>{office.phoneDisplay}</span>
            </a>

            <a
              href={fallbackHref}
              tabIndex={desktopVisible ? 0 : -1}
              onClick={handleBookClick}
              className="btn-premium-primary inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-primary text-[#000000] rounded-full text-sm font-extrabold hover:bg-accent transition-[transform,background-color] whitespace-nowrap min-h-[44px] group focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <span>Book MD Consult</span>
              <Icon
                name="ArrowRightIcon"
                size={15}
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
              className="flex items-center justify-center w-11 h-11 min-w-[44px] min-h-[44px] rounded-full text-muted-foreground/75 hover:text-white hover:bg-white/10 transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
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
