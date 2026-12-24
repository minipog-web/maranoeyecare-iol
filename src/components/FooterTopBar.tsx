'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';
import { extractDialedPhone, trackPhoneClick } from '@/lib/gtag';
import {
  getDefaultOfficeContextForCity,
  getOfficeCityFromPathname,
  getOfficeContext,
  updateUrlHash,
  type OfficeContext,
} from '@/lib/tracking-params';
import {
  getBottomBookingTargetId,
  getPreferredScrollBehavior,
  resolveScrollTarget,
  smoothScrollToElement,
} from '@/lib/ui';

const FOOTER_LINKS = [
  { label: 'Compare Lenses', href: '/compare-premium-iols' },
  { label: 'Cost & Medicare', href: '/cataract-surgery-cost-medicare' },
  { label: 'Livingston Office', href: '/livingston-cataract-surgery' },
  { label: 'Denville Office', href: '/denville-cataract-surgery' },
  { label: 'Newark Office', href: '/newark-cataract-surgery' },
  { label: 'Clareon Vivity', href: '/clareon-vivity' },
  { label: 'PanOptix Pro', href: '/panoptix-pro' },
  { label: 'TECNIS PureSee', href: '/tecnis-puresee' },
  { label: 'Cataract Guide', href: '/cataract-education' },
  { label: 'Vision Simulator', href: '/#vision' },
  { label: 'Our Doctors', href: '/#trust' },
];

export default function FooterTopBar() {
  const pathname = usePathname();
  const routeCity = getOfficeCityFromPathname(pathname);
  const [office, setOffice] = useState<OfficeContext>(() =>
    getDefaultOfficeContextForCity(routeCity)
  );

  useEffect(() => {
    const syncFooterOffice = () => {
      setOffice(getOfficeContext());
    };
    syncFooterOffice();
    window.addEventListener('mec-office-change', syncFooterOffice);
    window.addEventListener('mec-forwarded-number', syncFooterOffice);
    return () => {
      window.removeEventListener('mec-office-change', syncFooterOffice);
      window.removeEventListener('mec-forwarded-number', syncFooterOffice);
    };
  }, [pathname]);

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.includes('#')) {
      const [, hash] = href.split('#');
      const canResolveHere = href.startsWith('/#')
        ? pathname === '/' || Boolean(document.getElementById(hash))
        : Boolean(document.getElementById(hash));
      const targetEl = canResolveHere ? resolveScrollTarget(hash) : null;
      if (targetEl) {
        e.preventDefault();
        smoothScrollToElement(hash);
        updateUrlHash(hash);
      } else {
        try {
          sessionStorage.setItem('pending-scroll-hash', hash);
        } catch {
          // ignore
        }
      }
    } else if (href === pathname) {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: getPreferredScrollBehavior() });
      updateUrlHash(null);
    }
  };

  return (
    <div className="flex flex-col gap-5 pb-6">
      {/* Row 1: Logo + Primary Contact Actions */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3 shrink-0">
          <Link
            href="/"
            onClick={(e) => {
              if (pathname === '/') {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: getPreferredScrollBehavior() });
                updateUrlHash(null);
              }
            }}
            aria-label="Marano Eye Care: return to homepage"
            className="hover:opacity-80 transition-opacity min-h-[44px] inline-flex items-center rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            <AppLogo
              src="/assets/images/marano_logo.png"
              width={200}
              height={50}
              className="opacity-90 hover:opacity-100 transition-opacity"
            />
          </Link>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
          <a
            key={office.phoneHref}
            href={office.phoneHref}
            suppressHydrationWarning
            onClick={(e) => {
              const dialed = extractDialedPhone(e.currentTarget, office.phoneDisplay);
              trackPhoneClick('Footer Call', dialed);
            }}
            aria-label={`Call Marano Eye Care at ${office.phoneDisplay}`}
            className="flex items-center gap-1.5 min-h-[44px] text-sm font-medium text-muted-foreground hover:text-primary transition-colors touch-manipulation py-2 px-3 rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            <Icon name="PhoneIcon" size={14} className="text-primary" />
            <span suppressHydrationWarning>{office.phoneDisplay}</span>
          </a>
          <Link
            href="/#bottom-booking"
            onClick={(e) => {
              const targetId = getBottomBookingTargetId();
              const targetEl = resolveScrollTarget(targetId);
              if (targetEl) {
                e.preventDefault();
                smoothScrollToElement(targetId);
                updateUrlHash(targetId);
              } else {
                try {
                  sessionStorage.setItem('pending-scroll-hash', 'bottom-booking');
                } catch {
                  // ignore
                }
              }
            }}
            className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full border border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-black font-semibold text-xs sm:text-[13px] tracking-wider uppercase transition-colors md:shadow-[0_0_12px_rgba(197,160,89,0.15)] md:hover:shadow-[0_0_20px_rgba(197,160,89,0.3)] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            Reserve Evaluation
          </Link>
        </div>
      </div>

      {/* Row 2: Full-Width Uncrowded Navigation Strip */}
      <nav
        aria-label="Footer Navigation"
        className="flex flex-wrap items-center justify-center lg:justify-between gap-x-4 gap-y-1.5 pt-4 border-t border-white/[0.06]"
      >
        {FOOTER_LINKS.map((link) => (
          <Link
            key={link.href}
            href={link.href}
            onClick={(e) => handleLinkClick(e, link.href)}
            className="inline-flex items-center min-h-[44px] text-sm font-medium text-muted-foreground hover:text-foreground transition-colors touch-manipulation py-2 px-1.5 rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            {link.label}
          </Link>
        ))}
      </nav>
    </div>
  );
}
