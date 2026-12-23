'use client';

import React, { useEffect, useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import {
  applyStoredGoogleForwardingNumbers,
  extractDialedPhone,
  trackEvent,
  trackPhoneClick,
} from '@/lib/gtag';
import { getOfficeContext, updateUrlHash, type OfficeContext } from '@/lib/tracking-params';
import { smoothScrollToElement } from '@/lib/ui';

const DIRECT_OFFICE_LINES = [
  { city: 'Livingston', phoneDisplay: '(973) 322-0100', phoneHref: 'tel:9733220100' },
  { city: 'Denville', phoneDisplay: '(973) 625-7970', phoneHref: 'tel:9736257970' },
  { city: 'Newark', phoneDisplay: '(973) 877-5534', phoneHref: 'tel:9738775534' },
] as const;

interface SubpageHeroConversionStripProps {
  lensName: string;
}

export default function SubpageHeroConversionStrip({ lensName }: SubpageHeroConversionStripProps) {
  const [office, setOffice] = useState<OfficeContext>({
    city: null,
    phoneDisplay: '(973) 322-0100',
    phoneHref: 'tel:9733220100',
    conciergeLabel: 'Front Desk',
    heroLocationText: 'Livingston, Denville & Newark, NJ',
    isPaid: false,
  });

  useEffect(() => {
    const syncOffice = () => {
      setOffice(getOfficeContext());
      applyStoredGoogleForwardingNumbers();
    };
    syncOffice();
    window.addEventListener('mec-office-change', syncOffice);
    window.addEventListener('mec-forwarded-number', syncOffice);
    return () => {
      window.removeEventListener('mec-office-change', syncOffice);
      window.removeEventListener('mec-forwarded-number', syncOffice);
    };
  }, []);

  const handleCostJump = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const targetEl = document.getElementById('consultation') || document.getElementById('booking');
    if (!targetEl) return;
    e.preventDefault();
    smoothScrollToElement(targetEl.id);
    updateUrlHash(targetEl.id);
    trackEvent({
      action: 'subpage_cost_strip_click',
      category: 'Conversion',
      label: lensName,
    });
  };

  return (
    <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-col gap-3 w-full">
      <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full">
        <a
          href="#consultation"
          onClick={handleCostJump}
          className="inline-flex items-center gap-2 text-xs font-semibold text-[#F5E4C3] hover:text-primary transition-colors min-h-[44px] py-1.5 px-2.5 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-primary/40 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <Icon name="CreditCardIcon" size={15} className="text-primary shrink-0" />
          <span>Medicare Covers Surgery · 0% APR (~$170/mo) · $0 Toric Included</span>
        </a>

        <a
          key={office.phoneHref}
          href={office.phoneHref}
          suppressHydrationWarning
          aria-label={`Call Marano Eye Care ${office.conciergeLabel} at ${office.phoneDisplay}`}
          onClick={(e) => {
            const dialed = extractDialedPhone(e.currentTarget, office.phoneDisplay);
            trackPhoneClick(`${lensName} Hero Call`, dialed);
          }}
          className="inline-flex items-center justify-center sm:justify-start gap-2.5 px-3.5 py-2 rounded-full bg-[#131724] hover:bg-[#1a2033] border border-primary/45 hover:border-primary/75 text-white font-semibold text-xs transition-all min-h-[44px] shrink-0 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <span className="w-6 h-6 rounded-full bg-primary/20 border border-primary/45 flex items-center justify-center shrink-0">
            <Icon name="PhoneIcon" variant="solid" size={12} className="text-[#F5E4C3]" />
          </span>
          <span className="whitespace-nowrap">
            <span className="text-[#F5E4C3] font-bold mr-1.5">{office.conciergeLabel}:</span>
            <strong className="text-white tabular-nums" suppressHydrationWarning>
              {office.phoneDisplay}
            </strong>
          </span>
        </a>
      </div>

      {/* Crawlable direct-call office links available immediately in SSR HTML for mobile callers */}
      <div
        aria-label="Direct office phone numbers"
        className="flex flex-wrap items-center gap-2 text-xs"
      >
        <span className="text-[11px] font-semibold uppercase tracking-[0.14em] text-slate-400 mr-1">
          Direct Offices:
        </span>
        {DIRECT_OFFICE_LINES.map((line) => (
          <a
            key={line.city}
            href={line.phoneHref}
            suppressHydrationWarning
            aria-label={`Call Marano Eye Care ${line.city} office at ${line.phoneDisplay}`}
            onClick={(e) => {
              const dialed = extractDialedPhone(e.currentTarget, line.phoneDisplay);
              trackPhoneClick(`${lensName} Direct Office Call: ${line.city}`, dialed);
            }}
            className="inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1.5 rounded-full bg-white/[0.03] hover:bg-white/[0.08] border border-white/[0.1] hover:border-primary/45 text-slate-200 hover:text-white transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <Icon name="PhoneIcon" size={11} className="text-primary shrink-0" />
            <span className="font-semibold text-[#F5E4C3]">{line.city}:</span>
            <span className="tabular-nums font-medium" suppressHydrationWarning>
              {line.phoneDisplay}
            </span>
          </a>
        ))}
      </div>
    </div>
  );
}
