'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import AppLogo from '@/components/ui/AppLogo';
import Icon from '@/components/ui/AppIcon';
import { trackPhoneClick } from '@/lib/gtag';
import { getOfficeContext, type OfficeContext } from '@/lib/tracking-params';
import {
  getBottomBookingTargetId,
  getPreferredScrollBehavior,
  resolveScrollTarget,
  smoothScrollToElement,
} from '@/lib/ui';

const FOOTER_LINKS = [
  { label: 'Clareon Vivity', href: '/clareon-vivity' },
  { label: 'PanOptix Pro', href: '/panoptix-pro' },
  { label: 'TECNIS PureSee', href: '/tecnis-puresee' },
  { label: 'Cataract Guide', href: '/cataract-education' },
  { label: 'Vision Simulator', href: '/#vision' },
  { label: '3D Cataract Model', href: '/#cataract-education' },
  { label: 'Our Doctors', href: '/#trust' },
];

export default function FooterTopBar() {
  const pathname = usePathname();
  const [office, setOffice] = useState<OfficeContext>({
    city: null,
    phoneDisplay: '(973) 322-0100',
    phoneHref: 'tel:9733220100',
    conciergeLabel: 'Surgical Concierge',
    heroLocationText: 'Livingston, Denville & Newark, NJ',
    isPaid: false,
  });

  useEffect(() => {
    const nextOffice = getOfficeContext();
    setOffice(nextOffice);
    if (nextOffice.phoneHref !== 'tel:9733220100' && window.CallTrk?.swap) {
      try {
        window.CallTrk.swap();
      } catch {
        // Ignore swap errors
      }
    }
  }, []);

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
        window.history.pushState(null, '', `#${hash}`);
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
      window.history.pushState(null, '', pathname);
    }
  };

  return (
    <div className="flex flex-col lg:flex-row items-center justify-between gap-6 pb-6">
      <div className="flex items-center gap-3 shrink-0">
        <Link
          href="/"
          onClick={(e) => {
            if (pathname === '/') {
              e.preventDefault();
              window.scrollTo({ top: 0, behavior: getPreferredScrollBehavior() });
              window.history.pushState(null, '', '/');
            }
          }}
          aria-label="Marano Eye Care: return to homepage"
          className="hover:opacity-80 transition-opacity block rounded-lg focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
        >
          <AppLogo
            src="/assets/images/marano_logo.png"
            width={200}
            height={50}
            className="opacity-90 hover:opacity-100 transition-opacity"
          />
        </Link>
      </div>

      <nav
        aria-label="Footer Navigation"
        className="flex flex-wrap items-center justify-center gap-x-4 gap-y-2"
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

      <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
        <a
          key={office.phoneHref}
          href={office.phoneHref}
          suppressHydrationWarning
          onClick={(e) => {
            const rawHref = e.currentTarget.getAttribute('href') || office.phoneHref;
            const dialed = rawHref.replace(/^tel:/i, '').trim() || office.phoneDisplay;
            trackPhoneClick(
              'Footer Call',
              dialed === office.phoneHref.replace(/^tel:/i, '') ? office.phoneDisplay : dialed
            );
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
              window.history.pushState(null, '', `#${targetId}`);
            } else {
              try {
                sessionStorage.setItem('pending-scroll-hash', 'bottom-booking');
              } catch {
                // ignore
              }
            }
          }}
          className="inline-flex items-center justify-center gap-2 min-h-[44px] px-4 py-2.5 rounded-full border border-primary/40 bg-primary/10 text-primary hover:bg-primary hover:text-black font-semibold text-xs tracking-wider uppercase transition-all md:shadow-[0_0_12px_rgba(197,160,89,0.15)] md:hover:shadow-[0_0_20px_rgba(197,160,89,0.3)] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
        >
          Reserve Consultation
        </Link>
      </div>
    </div>
  );
}
