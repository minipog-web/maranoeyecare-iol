'use client';

import React, { useEffect, useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import { trackEvent } from '@/lib/gtag';
import { getNjOfficeStatus, type NjOfficeStatus } from '@/lib/tracking-params';

interface LocalOfficeHeroActionsProps {
  city: string;
  officeLabel: string;
  phoneDisplay?: string;
  phoneHref?: string;
  directionsUrl: string;
  fullAddress: string;
}

export default function LocalOfficeHeroActions({
  city,
  officeLabel,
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

      {/* Utility Action: Directions (Header displays local phone; primary CTA is the live Hero Consultation Form) */}
      <div className="flex flex-wrap items-center gap-3">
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
