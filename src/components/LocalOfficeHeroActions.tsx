'use client';

import React, { useEffect, useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import { extractDialedPhone, trackEvent, trackPhoneClick } from '@/lib/gtag';
import { getNjOfficeStatus, type NjOfficeStatus } from '@/lib/tracking-params';
import { smoothScrollToElement } from '@/lib/ui';

interface LocalOfficeHeroActionsProps {
  city: string;
  officeLabel: string;
  phoneDisplay: string;
  phoneHref: string;
  directionsUrl: string;
  fullAddress: string;
}

export default function LocalOfficeHeroActions({
  city,
  officeLabel,
  phoneDisplay,
  phoneHref,
  directionsUrl,
  fullAddress,
}: LocalOfficeHeroActionsProps) {
  const [status, setStatus] = useState<NjOfficeStatus>({
    isOpen: true,
    isSameDayCallback: true,
    badgeText: 'Mon–Thu 9–5 · Fri 8–4 ET · Same-Day Callback',
    shortStatus: 'Mon–Thu 9–5 · Fri 8–4 ET',
  });

  useEffect(() => {
    setStatus(getNjOfficeStatus());
  }, []);

  const handleBookClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    trackEvent({
      action: 'local_hero_booking_click',
      category: 'Conversion',
      label: officeLabel,
    });
    const heroForm = document.getElementById('local-hero-form');
    if (heroForm) {
      smoothScrollToElement('local-hero-form');
      setTimeout(() => {
        const nameInput = heroForm.querySelector<HTMLInputElement>('input[name="fullName"]');
        nameInput?.focus({ preventScroll: true });
      }, 350);
    } else {
      smoothScrollToElement('booking');
    }
  };

  const handleDirectionsClick = () => {
    trackEvent({
      action: 'directions_click',
      category: 'Conversion',
      label: `${officeLabel} Hero`,
      customParams: {
        office_city: city,
        destination: fullAddress,
      },
    });
  };

  return (
    <div className="space-y-4">
      {/* Live Office Status Pill */}
      <div className="inline-flex items-center gap-2 rounded-2xl sm:rounded-full bg-white/[0.05] border border-white/15 px-3.5 py-2 sm:py-1.5 text-xs font-semibold text-slate-100 max-w-full">
        <span
          className={`w-2 h-2 rounded-full shrink-0 ${
            status.isOpen
              ? 'bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.85)]'
              : 'bg-primary shadow-[0_0_8px_rgba(197,160,89,0.85)]'
          }`}
          aria-hidden="true"
        />
        <span className="leading-snug">{status.badgeText}</span>
      </div>

      {/* Primary + Secondary CTAs */}
      <div className="flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3">
        <a
          href="#local-hero-form"
          onClick={handleBookClick}
          className="btn-premium-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full text-black font-extrabold text-sm sm:text-[15px] min-h-[52px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <span>Book My {city} Consult</span>
          <Icon name="ArrowRightIcon" size={16} className="text-black shrink-0" />
        </a>

        <a
          href={phoneHref}
          suppressHydrationWarning
          onClick={(e) =>
            trackPhoneClick(
              `Local Hero Call: ${city}`,
              extractDialedPhone(e.currentTarget, phoneDisplay)
            )
          }
          className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-full border border-primary/45 bg-primary/10 hover:bg-primary/20 text-white font-bold text-sm sm:text-[15px] min-h-[52px] transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <Icon name="PhoneIcon" size={16} className="text-primary shrink-0" />
          <span suppressHydrationWarning>{phoneDisplay}</span>
        </a>

        <a
          href={directionsUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={handleDirectionsClick}
          className="inline-flex items-center justify-center gap-1.5 px-4 py-3 rounded-full border border-white/15 bg-white/[0.03] hover:bg-white/[0.08] text-slate-100 font-semibold text-xs sm:text-sm min-h-[44px] transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <Icon name="MapPinIcon" size={15} className="text-primary shrink-0" />
          <span>Get Directions</span>
        </a>
      </div>
    </div>
  );
}
