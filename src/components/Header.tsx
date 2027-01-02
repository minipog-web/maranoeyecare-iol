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
];

const lensGuideLinks = [
  {
    label: 'Compare All 4 Lenses',
    sublabel: 'Side-by-side matrix & monofocal',
    href: '/compare-premium-iols',
  },
  {
    label: 'Clareon® Vivity® IOL',
    sublabel: 'Ring-Free EDOF · Night Clarity',
    href: '/clareon-vivity',
  },
  {
    label: 'Clareon® PanOptix® Pro',
    sublabel: 'Full-Range Trifocal',
    href: '/panoptix-pro',
  },
  {
    label: 'TECNIS PureSee™ IOL',
    sublabel: 'Pure Refractive EDOF',
    href: '/tecnis-puresee',
  },
];

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const scrolledRef = useRef(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [dropdownDismissed, setDropdownDismissed] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const lensMenuTriggerRef = useRef<HTMLAnchorElement>(null);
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
    setDropdownOpen(false);
    setDropdownDismissed(false);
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
    { label: 'Lens Options', href: '/#vision', hasDropdown: true },
    { label: 'Cataract Education', href: '/cataract-education' },
    { label: 'Medicare & Cost', href: '/cataract-surgery-cost-medicare' },
    { label: 'Our Doctors', href: '/#trust' },
    { label: 'FAQ', href: '/#faq' },
  ];

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string, label: string) => {
    if (e.detail > 0) e.currentTarget.blur();
    setDropdownOpen(false);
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
        setDropdownOpen(false);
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

  const desktopNav = (
    <nav
      aria-label="Primary Navigation"
      data-scrolled={scrolled ? 'true' : 'false'}
      className="header-nav-pill hidden lg:flex items-center gap-0.5 2xl:gap-1 p-1 xl:px-1.5 2xl:px-1.5 rounded-full shrink-0"
    >
      {navLinks.map((link) => {
        const isActive =
          link.href === pathname || (link.hasDropdown && LENS_SECTION_ROUTES.includes(pathname));

        if (link.hasDropdown) {
          const isMenuOpen = dropdownOpen && !dropdownDismissed;
          return (
            <div
              key={link.href}
              className="relative group"
              onMouseEnter={() => {
                setDropdownDismissed(false);
                setDropdownOpen(true);
              }}
              onMouseLeave={() => {
                setDropdownDismissed(false);
                setDropdownOpen(false);
              }}
              onBlur={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget as Node | null)) {
                  setDropdownDismissed(false);
                  setDropdownOpen(false);
                }
              }}
              onKeyDown={(e) => {
                if (e.key === 'Escape') {
                  setDropdownDismissed(true);
                  setDropdownOpen(false);
                  lensMenuTriggerRef.current?.focus();
                }
              }}
            >
              <div
                className={`inline-flex items-center rounded-full ${
                  isActive
                    ? 'header-nav-item-active'
                    : isMenuOpen
                      ? 'header-nav-item header-nav-item-open'
                      : 'header-nav-item'
                }`}
              >
                <Link
                  ref={lensMenuTriggerRef}
                  href={link.href}
                  aria-current={link.href === pathname ? 'page' : undefined}
                  onClick={(e) => handleNavClick(e, link.href, link.label)}
                  className="relative min-h-[44px] inline-flex items-center pl-2 xl:pl-3 2xl:pl-4 pr-0.5 py-1.5 text-[11px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.03em] xl:tracking-[0.05em] 2xl:tracking-[0.07em] rounded-l-full whitespace-nowrap focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                >
                  <span>{link.label}</span>
                </Link>
                <button
                  type="button"
                  aria-label="Toggle Lens Options menu"
                  aria-haspopup="menu"
                  aria-controls="lens-options-menu"
                  aria-expanded={isMenuOpen}
                  onClick={() => {
                    if (isMenuOpen) {
                      setDropdownDismissed(true);
                      setDropdownOpen(false);
                    } else {
                      setDropdownDismissed(false);
                      setDropdownOpen(true);
                    }
                  }}
                  className="relative min-h-[44px] inline-flex items-center justify-center pl-0.5 pr-1.5 xl:pr-2.5 2xl:pr-3 py-1.5 rounded-r-full text-primary/90 hover:text-[#F6E6C4] transition-colors duration-200 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                >
                  <Icon
                    name="ChevronDownIcon"
                    size={13}
                    className={`transition-transform duration-200 ${
                      isMenuOpen ? 'rotate-180' : 'group-hover:rotate-180'
                    }`}
                  />
                </button>
              </div>

              <div
                id="lens-options-menu"
                role="menu"
                className={`transition-[opacity,transform,visibility] duration-200 absolute left-0 top-full pt-2.5 w-72 z-50 ${
                  dropdownDismissed
                    ? 'invisible opacity-0 pointer-events-none translate-y-1'
                    : dropdownOpen
                      ? 'visible opacity-100 translate-y-0'
                      : 'invisible opacity-0 translate-y-1 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 group-focus-within:visible group-focus-within:opacity-100 group-focus-within:translate-y-0'
                }`}
              >
                <div className="header-nav-dropdown rounded-2xl p-2 space-y-0.5">
                  {lensGuideLinks.map((sublink) => (
                    <Link
                      key={sublink.href}
                      href={sublink.href}
                      role="menuitem"
                      aria-current={pathname === sublink.href ? 'page' : undefined}
                      onClick={(e) => handleNavClick(e, sublink.href, sublink.label)}
                      className={`block px-3.5 py-2.5 rounded-xl border transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                        pathname === sublink.href
                          ? 'bg-primary/15 border-primary/35 text-[#FFF5DC]'
                          : 'border-transparent text-white hover:bg-white/[0.06] hover:border-white/[0.08] hover:text-[#F6E6C4]'
                      }`}
                    >
                      <span className="block text-sm font-bold tracking-wide">{sublink.label}</span>
                      <span className="block text-xs text-slate-200/90 mt-0.5">
                        {sublink.sublabel}
                      </span>
                    </Link>
                  ))}
                </div>
              </div>
            </div>
          );
        }

        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={link.href === pathname ? 'page' : undefined}
            onClick={(e) => handleNavClick(e, link.href, link.label)}
            className={`relative min-h-[44px] inline-flex items-center px-2 xl:px-3 2xl:px-4 py-1.5 text-[11px] xl:text-[12px] 2xl:text-[13px] font-semibold uppercase tracking-[0.03em] xl:tracking-[0.05em] 2xl:tracking-[0.07em] rounded-full whitespace-nowrap focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${
              isActive ? 'header-nav-item-active' : 'header-nav-item'
            }`}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 safe-area-pt luxury-nav-blur print:hidden transition-[border-color,box-shadow] duration-300 ${
        scrolled
          ? 'border-b border-primary/20 shadow-[0_12px_36px_rgba(0,0,0,0.6)]'
          : 'border-b border-white/[0.06]'
      }`}
    >
      <div
        data-header-bar
        className="w-full max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-4 xl:px-6 2xl:px-12 h-16 sm:h-20 flex items-center justify-between gap-2 lg:gap-2 xl:gap-3 2xl:gap-6"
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
                  ? 'w-[126px] xs:w-[140px] sm:w-[150px] lg:w-[128px] xl:w-[148px] 2xl:w-[195px] h-auto shrink-0'
                  : 'w-[104px] xs:w-[130px] sm:w-[150px] lg:w-[128px] xl:w-[148px] 2xl:w-[210px] h-auto shrink-0'
              }
            />
          </Link>
        </div>

        {office.isPaid ? (
          /* Paid Search Header: Mobile (< lg) stays Logo + Prominent Phone Only; Desktop (lg+) adds nav with Lens Options dropdown */
          <>
            {desktopNav}

            <div className="flex items-center gap-2 sm:gap-2.5 2xl:gap-4 shrink-0">
              <a
                key={office.phoneHref}
                href={office.phoneHref}
                suppressHydrationWarning
                onClick={(e) => handlePhoneClick('paid-header', e)}
                aria-label={`Call Marano Eye Care ${office.city ? `${office.city} Office ` : ''}at ${office.phoneDisplay}`}
                className="group inline-flex items-center gap-1.5 2xl:gap-2 min-h-[44px] px-3 py-1.5 sm:px-1.5 2xl:px-2.5 rounded-full border border-primary/75 bg-primary/15 sm:border-transparent sm:bg-transparent text-[13px] xs:text-[14px] sm:text-xs xl:text-sm 2xl:text-base font-extrabold text-primary sm:text-foreground hover:text-primary shadow-[0_4px_16px_rgba(197,160,89,0.2)] sm:shadow-none transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-200 hover:scale-[1.02] active:scale-[0.98] touch-manipulation whitespace-nowrap tabular-nums focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
              >
                <span className="sm:w-7 sm:h-7 2xl:w-8 2xl:h-8 sm:rounded-full sm:bg-primary/15 flex items-center justify-center shrink-0 sm:border sm:border-primary/30 sm:group-hover:bg-primary/25 sm:group-hover:border-primary/50 transition-colors">
                  <Icon
                    name="PhoneIcon"
                    size={15}
                    className="text-primary sm:w-[14px] sm:h-[14px] 2xl:w-[15px] 2xl:h-[15px]"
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
                className="btn-premium-primary hidden sm:inline-flex items-center justify-center min-h-[44px] rounded-full whitespace-nowrap text-xs xl:text-[13px] 2xl:text-sm px-3 xl:px-4 2xl:px-5 py-2 font-extrabold focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none shrink-0 touch-manipulation"
              >
                <span className="hidden sm:inline 2xl:hidden">Book MD Consult</span>
                <span className="hidden 2xl:inline">Book My 1-on-1 MD Consult</span>
              </button>
            </div>
          </>
        ) : (
          <>
            {/* Desktop Nav with Lens Options dropdown & Cataract Education */}
            {desktopNav}

            {/* CTA: Always visible Google Forwarding phone + Book Evaluation pill */}
            <div className="hidden sm:flex items-center gap-2 xl:gap-2.5 2xl:gap-4 shrink-0">
              <a
                key={office.phoneHref}
                href={office.phoneHref}
                suppressHydrationWarning
                onClick={(e) => handlePhoneClick('desktop', e)}
                aria-label={`Call Marano Eye Care ${office.city ? `${office.city} Office ` : ''}at ${office.phoneDisplay}`}
                className="group inline-flex items-center gap-1.5 2xl:gap-2 min-h-[44px] px-1 2xl:px-1.5 text-xs xl:text-sm 2xl:text-base font-bold text-foreground hover:text-primary transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-200 hover:scale-[1.02] active:scale-[0.98] touch-manipulation whitespace-nowrap rounded-full focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
              >
                <div className="w-7 h-7 2xl:w-8 2xl:h-8 rounded-full bg-primary/15 flex items-center justify-center shrink-0 border border-primary/30 group-hover:bg-primary/25 group-hover:border-primary/50 transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300">
                  <Icon
                    name="PhoneIcon"
                    size={14}
                    className="text-primary 2xl:w-[15px] 2xl:h-[15px]"
                  />
                </div>
                <span
                  className="inline font-bold text-white text-xs xl:text-sm 2xl:text-base tracking-wide"
                  suppressHydrationWarning
                >
                  {office.phoneDisplay}
                </span>
              </a>

              <div className="h-5 w-[1px] bg-white/[0.08] hidden sm:block" />

              <button
                type="button"
                onClick={(e) => handleBookingClick(e, 'desktop')}
                className="btn-premium-primary inline-flex items-center justify-center min-h-[44px] rounded-full whitespace-nowrap text-xs xl:text-[13px] 2xl:text-sm font-bold px-3 xl:px-4 2xl:px-6 py-2 2xl:py-2.5 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none shrink-0 touch-manipulation"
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
                  (link.hasDropdown && LENS_SECTION_ROUTES.includes(pathname));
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

              {/* Direct Lens Guides in Mobile Menu */}
              <div className="mt-2.5 pt-3 border-t border-white/10">
                <p className="px-2 mb-2 text-xs font-bold uppercase tracking-[0.12em] text-primary">
                  Lens Guides
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {lensGuideLinks.map((lens) => (
                    <Link
                      key={lens.href}
                      href={lens.href}
                      className={`min-h-[48px] flex items-center justify-between px-3.5 py-2.5 rounded-xl border text-sm font-semibold transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${
                        pathname === lens.href
                          ? 'border-primary/60 bg-primary/15 text-primary'
                          : 'border-white/[0.12] bg-white/[0.04] text-white hover:border-primary/40 hover:text-primary'
                      }`}
                      onClick={(e) => {
                        handleNavClick(e, lens.href, lens.label);
                        setMenuOpen(false);
                      }}
                    >
                      <span>
                        <span className="block font-bold">{lens.label}</span>
                        <span className="block text-xs text-slate-200 font-normal mt-0.5">
                          {lens.sublabel}
                        </span>
                      </span>
                      <Icon name="ArrowRightIcon" size={14} className="text-primary shrink-0" />
                    </Link>
                  ))}
                </div>
              </div>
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
