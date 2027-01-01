'use client';

import React, { useState, useEffect, useRef } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';
import {
  applyStoredGoogleForwardingNumbers,
  extractDialedPhone,
  trackEvent,
  trackPhoneClick,
} from '@/lib/gtag';
import { openConsultModal } from '@/lib/consult-modal';
import {
  getDefaultOfficeContextForCity,
  getOfficeCityFromPathname,
  getOfficeContext,
  updateUrlHash,
  type OfficeContext,
} from '@/lib/tracking-params';
import { getPreferredScrollBehavior, resolveScrollTarget, smoothScrollToElement } from '@/lib/ui';

const LENS_SECTION_ROUTES = [
  '/compare-premium-iols',
  '/clareon-vivity',
  '/panoptix-pro',
  '/tecnis-puresee',
  '/cataract-education',
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const pathname = usePathname();
  const routeCity = getOfficeCityFromPathname(pathname);
  const [office, setOffice] = useState<OfficeContext>(() =>
    getDefaultOfficeContextForCity(routeCity)
  );

  useEffect(() => {
    const syncHeaderOffice = () => {
      setOffice(getOfficeContext());
      applyStoredGoogleForwardingNumbers();
    };
    syncHeaderOffice();
    window.addEventListener('mec-office-change', syncHeaderOffice);
    window.addEventListener('mec-forwarded-number', syncHeaderOffice);
    return () => {
      window.removeEventListener('mec-office-change', syncHeaderOffice);
      window.removeEventListener('mec-forwarded-number', syncHeaderOffice);
    };
  }, [pathname]);

  useEffect(() => {
    const handleScroll = () => {
      const nextScrolled = window.scrollY > 20;
      if (nextScrolled === scrolledRef.current) return;
      scrolledRef.current = nextScrolled;
      setScrolled(nextScrolled);
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMenuOpen(false);
        requestAnimationFrame(() => menuButtonRef.current?.focus());
      }
    };
    const handleResize = () => {
      if (window.innerWidth >= 1024) setMenuOpen(false);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('resize', handleResize);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  const navLinks = [
    { label: 'Lens Options', href: '/#vision' },
    { label: 'Medicare & Cost', href: '/cataract-surgery-cost-medicare' },
    { label: 'Our Doctors', href: '/#trust' },
    { label: 'FAQ', href: '/#faq' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, label: string) => {
    if (e.detail > 0) e.currentTarget.blur();
    trackEvent({
      action: 'header_nav_click',
      category: 'Engagement',
      label: label,
    });

    if (href.includes('#')) {
      const [, hash] = href.split('#');
      const canResolveHere = href.startsWith('/#')
        ? pathname === '/' || Boolean(document.getElementById(hash))
        : Boolean(document.getElementById(hash));
      const targetElement = canResolveHere ? resolveScrollTarget(hash) : null;

      // If the target element exists on the CURRENT page, smooth-scroll to it directly
      if (targetElement) {
        e.preventDefault();
        setMenuOpen(false);
        if (hash === 'lens-quiz' || hash === 'hero-quiz') {
          window.dispatchEvent(new CustomEvent('hero-switch-tab', { detail: 'quiz' }));
        }
        smoothScrollToElement(hash);
        updateUrlHash(hash);
        return;
      }

      // If target element is on another page, save hash to sessionStorage
      // so HashScrollHandler executes smooth scroll right after navigation completes
      try {
        sessionStorage.setItem('pending-scroll-hash', hash);
      } catch {
        // ignore
      }
    } else if (href === pathname) {
      e.preventDefault();
      setMenuOpen(false);
      window.scrollTo({ top: 0, behavior: getPreferredScrollBehavior() });
      updateUrlHash(null);
    }
  };

  const handlePhoneClick = (source: string, e: React.MouseEvent<HTMLAnchorElement>) => {
    const dialed = extractDialedPhone(e.currentTarget, office.phoneDisplay);
    trackPhoneClick(`Header Call: ${source}`, dialed);
  };

  const handleBookingClick = (e: React.MouseEvent<HTMLElement>, source: string) => {
    e.preventDefault();
    if (e.detail > 0) e.currentTarget.blur();
    setMenuOpen(false);
    trackEvent({
      action: 'header_booking_click',
      category: 'Engagement',
      label: `Header Booking: ${source}`,
    });
    openConsultModal({ source: `Header CTA (${source})` });
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 safe-area-pt luxury-nav-blur transition-[border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-b border-primary/20 shadow-[0_12px_36px_rgba(0,0,0,0.6)]'
          : 'border-b border-white/[0.06]'
      }`}
    >
      <div
        data-header-bar
        className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-6 xl:px-8 2xl:px-12 h-16 sm:h-20 flex items-center justify-between gap-2 lg:gap-3 xl:gap-6"
      >
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/"
            onClick={(e) => {
              setMenuOpen(false);
              if (pathname === '/') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: getPreferredScrollBehavior() });
                updateUrlHash(null);
              }
            }}
            aria-label="Marano Eye Care: return to homepage"
            className="hover:opacity-80 transition-opacity min-h-[44px] inline-flex items-center shrink-0 rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            <AppLogo
              src="/assets/images/marano_logo.png"
              width={200}
              height={50}
              priority
              className={
                office.isPaid
                  ? 'w-[126px] xs:w-[140px] sm:w-[150px] lg:w-[175px] xl:w-[195px] h-auto shrink-0'
                  : 'w-[104px] xs:w-[130px] sm:w-[150px] lg:w-[144px] xl:w-[195px] 2xl:w-[220px] h-auto shrink-0'
              }
            />
          </Link>
        </div>

        {office.isPaid ? (
          /* Paid Search Header: Mobile (< lg) stays Logo + Prominent Phone Only; Desktop (lg+) adds 4 flat nav links */
          <>
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-1 xl:gap-1.5 px-2 py-1.5 rounded-full border border-white/[0.09] bg-[#0d1019]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] shrink-0"
            >
              {navLinks.map((link) => {
                const isActive =
                  link.href === pathname ||
                  (link.href === '/#vision' && LENS_SECTION_ROUTES.includes(pathname));

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={link.href === pathname ? 'page' : undefined}
                    onClick={(e) => handleNavClick(e, link.href, link.label)}
                    className={`relative min-h-[44px] inline-flex items-center px-3 xl:px-4 py-1.5 text-[13px] xl:text-sm font-bold uppercase tracking-[0.08em] transition-colors duration-200 rounded-full whitespace-nowrap focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${
                      isActive
                        ? 'text-[#FFF3D6] bg-primary/15 border border-primary/35'
                        : 'border border-transparent text-slate-100 hover:text-primary hover:bg-white/[0.06]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2 sm:gap-3 xl:gap-4 shrink-0">
              <a
                key={office.phoneHref}
                href={office.phoneHref}
                suppressHydrationWarning
                onClick={(e) => handlePhoneClick('paid-header', e)}
                aria-label={`Call Marano Eye Care ${office.city ? `${office.city} Office ` : ''}at ${office.phoneDisplay}`}
                className="group inline-flex items-center gap-1.5 sm:gap-2 min-h-[44px] px-3.5 py-1.5 sm:px-2.5 rounded-full border border-primary/75 bg-primary/15 sm:border-transparent sm:bg-transparent text-[13px] xs:text-[14px] sm:text-sm xl:text-base font-extrabold text-primary sm:text-foreground hover:text-primary shadow-[0_4px_16px_rgba(197,160,89,0.2)] sm:shadow-none transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-200 hover:scale-[1.02] active:scale-[0.98] touch-manipulation whitespace-nowrap tabular-nums focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
              >
                <span className="sm:w-8 sm:h-8 sm:rounded-full sm:bg-primary/15 flex items-center justify-center shrink-0 sm:border sm:border-primary/30 sm:group-hover:bg-primary/25 sm:group-hover:border-primary/50 transition-colors">
                  <Icon
                    name="PhoneIcon"
                    size={15}
                    className="text-primary sm:w-[15px] sm:h-[15px]"
                  />
                </span>
                <span className="text-[11px] font-bold uppercase tracking-wider text-primary sm:hidden">
                  Call
                </span>
                <span
                  className="font-extrabold sm:font-bold text-white tracking-tight sm:tracking-wide"
                  suppressHydrationWarning
                >
                  {office.phoneDisplay}
                </span>
              </a>

              <div className="h-5 w-[1px] bg-white/[0.08] hidden sm:block" aria-hidden="true" />

              <button
                type="button"
                onClick={(e) => handleBookingClick(e, 'paid-desktop')}
                className="btn-premium-primary hidden sm:inline-flex items-center justify-center min-h-[44px] rounded-full whitespace-nowrap text-sm px-4 xl:px-5 py-2 font-extrabold focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none shrink-0 touch-manipulation"
              >
                <span className="hidden sm:inline xl:hidden">Book MD Consult</span>
                <span className="hidden xl:inline">Book My 1-on-1 MD Consult</span>
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Desktop Nav: 4 flat, plain-language links for 60+ readability */}
            <nav
              aria-label="Primary Navigation"
              className="hidden lg:flex items-center gap-1 xl:gap-1.5 px-2 py-1.5 rounded-full border border-white/[0.09] bg-[#0d1019]/80 shadow-[inset_0_1px_0_rgba(255,255,255,0.06)] shrink-0"
            >
              {navLinks.map((link) => {
                const isActive =
                  link.href === pathname ||
                  (link.href === '/#vision' && LENS_SECTION_ROUTES.includes(pathname));

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={link.href === pathname ? 'page' : undefined}
                    onClick={(e) => handleNavClick(e, link.href, link.label)}
                    className={`relative min-h-[44px] inline-flex items-center px-3 xl:px-4 py-1.5 text-[13px] xl:text-sm font-bold uppercase tracking-[0.08em] transition-colors duration-200 rounded-full whitespace-nowrap focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${
                      isActive
                        ? 'text-[#FFF3D6] bg-primary/15 border border-primary/35'
                        : 'border border-transparent text-slate-100 hover:text-primary hover:bg-white/[0.06]'
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            {/* CTA: Always visible Google Forwarding phone + Book Evaluation pill */}
            <div className="hidden sm:flex items-center gap-2.5 lg:gap-3 xl:gap-4 shrink-0">
              <a
                key={office.phoneHref}
                href={office.phoneHref}
                suppressHydrationWarning
                onClick={(e) => handlePhoneClick('desktop', e)}
                aria-label={`Call Marano Eye Care ${office.city ? `${office.city} Office ` : ''}at ${office.phoneDisplay}`}
                className="group inline-flex items-center gap-2 min-h-[44px] px-1.5 text-sm xl:text-base font-bold text-foreground hover:text-primary transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-200 hover:scale-[1.02] active:scale-[0.98] touch-manipulation whitespace-nowrap rounded-full focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
              >
                <div className="w-8 h-8 rounded-full bg-primary/15 flex items-center justify-center shrink-0 border border-primary/30 group-hover:bg-primary/25 group-hover:border-primary/50 transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300">
                  <Icon name="PhoneIcon" size={15} className="text-primary" />
                </div>
                <span
                  className="inline font-bold text-white text-xs sm:text-sm xl:text-base tracking-wide"
                  suppressHydrationWarning
                >
                  {office.phoneDisplay}
                </span>
              </a>

              <div className="h-5 w-[1px] bg-white/[0.08] hidden sm:block" />

              <button
                type="button"
                onClick={(e) => handleBookingClick(e, 'desktop')}
                className="btn-premium-primary inline-flex items-center justify-center min-h-[44px] rounded-full whitespace-nowrap text-xs sm:text-sm font-bold px-3.5 lg:px-4 py-2.5 xl:px-6 xl:py-2.5 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none shrink-0 touch-manipulation"
              >
                Book MD Consult
              </button>
            </div>

            {/* Mobile Quick-Call + Hamburger */}
            <div className="flex lg:hidden items-center gap-1.5 shrink-0">
              <a
                key={`mobile-header-${office.phoneHref}`}
                href={office.phoneHref}
                suppressHydrationWarning
                onClick={(e) => handlePhoneClick('mobile-header', e)}
                aria-label={`Call Marano Eye Care ${office.city ? `${office.city} Office ` : ''}at ${office.phoneDisplay}`}
                className="sm:hidden inline-flex items-center gap-1 xs:gap-1.5 min-h-[44px] px-2 xs:px-3 rounded-full border border-primary/50 bg-primary/15 text-primary text-xs font-bold tracking-tight xs:tracking-wide whitespace-nowrap active:scale-95 transition-[transform,opacity,color,background-color,border-color,box-shadow] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
              >
                <Icon name="PhoneIcon" size={14} className="text-primary shrink-0" />
                <span suppressHydrationWarning>{office.phoneDisplay}</span>
              </a>

              <button
                ref={menuButtonRef}
                type="button"
                className="flex items-center justify-center min-w-[44px] min-h-[44px] p-2.5 text-foreground touch-manipulation -mr-1 rounded-xl hover:bg-white/5 transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none shrink-0"
                onClick={() => setMenuOpen(!menuOpen)}
                aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
                aria-expanded={menuOpen}
                aria-controls="mobile-navigation-drawer"
              >
                <Icon name={menuOpen ? 'XMarkIcon' : 'Bars3Icon'} size={24} />
              </button>
            </div>
          </>
        )}
      </div>

      {/* Mobile & Tablet Menu Backdrop + Drawer (Organic only) */}
      {!office.isPaid && menuOpen && (
        <>
          <div
            className="lg:hidden fixed inset-0 top-16 sm:top-20 bg-black/70 z-40"
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
          />
          <nav
            id="mobile-navigation-drawer"
            aria-label="Mobile Navigation"
            className="relative z-50 lg:hidden bg-[#0b0d14] border-b border-primary/30 px-4 sm:px-6 py-5 flex flex-col gap-4 max-h-[calc(100dvh-4rem)] sm:max-h-[calc(100dvh-5rem)] overflow-y-auto overscroll-contain shadow-[0_24px_60px_rgba(0,0,0,0.85)]"
          >
            <div className="flex flex-col border-b border-border/40 pb-3">
              {navLinks.map((link) => {
                const isActive =
                  link.href === pathname ||
                  (link.href === '/#vision' && LENS_SECTION_ROUTES.includes(pathname));
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`min-h-[48px] flex items-center justify-between px-2 text-sm sm:text-[15px] font-semibold uppercase tracking-wider py-2.5 transition-colors touch-manipulation rounded-xl focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${
                      isActive
                        ? 'text-primary font-bold bg-primary/10'
                        : 'text-slate-100 hover:text-primary active:bg-white/[0.05]'
                    }`}
                    onClick={(e) => {
                      handleNavClick(e, link.href, link.label);
                      setMenuOpen(false);
                    }}
                  >
                    <span>{link.label}</span>
                    <Icon name="ChevronRightIcon" size={15} className="text-primary/70 shrink-0" />
                  </Link>
                );
              })}
            </div>

            <div className="flex flex-col gap-2.5 pt-0.5 safe-area-pb">
              <a
                key={`mobile-drawer-${office.phoneHref}`}
                href={office.phoneHref}
                suppressHydrationWarning
                onClick={(e) => handlePhoneClick('mobile', e)}
                className="group flex items-center justify-center gap-2.5 min-h-[48px] text-sm font-bold tracking-wide text-white py-3 border border-primary/40 bg-white/[0.04] rounded-full hover:bg-white/10 transition-colors duration-200 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
              >
                <div className="w-7 h-7 rounded-full bg-primary/15 flex items-center justify-center border border-primary/35">
                  <Icon name="PhoneIcon" size={13} className="text-primary" />
                </div>
                <span>
                  Call Office: <span suppressHydrationWarning>{office.phoneDisplay}</span>
                </span>
              </a>

              <button
                type="button"
                className="w-full min-h-[50px] py-3.5 bg-primary text-[#000000] rounded-full text-sm font-extrabold text-center hover:bg-accent transition-[transform,background-color] duration-300 active:scale-[0.98] touch-manipulation flex items-center justify-center gap-2 shadow-[0_4px_16px_rgba(197,160,89,0.28)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                onClick={(e) => handleBookingClick(e, 'mobile')}
              >
                <span>Book MD Consult</span>
                <Icon name="ArrowRightIcon" size={15} className="text-black shrink-0" />
              </button>
            </div>
          </nav>
        </>
      )}
    </header>
  );
}
