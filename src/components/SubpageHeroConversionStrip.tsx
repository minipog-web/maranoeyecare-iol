'use client';

import React, { useEffect, useState } from 'react';
import { usePathname } from 'next/navigation';
import Icon from '@/components/ui/AppIcon';
import {
  applyStoredGoogleForwardingNumbers,
  extractDialedPhone,
  trackEvent,
  trackPhoneClick,
} from '@/lib/gtag';
import {
  getDefaultOfficeContextForCity,
  getOfficeCityFromPathname,
  getOfficeContext,
  updateUrlHash,
  type OfficeContext,
} from '@/lib/tracking-params';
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
  const pathname = usePathname();
  const routeCity = getOfficeCityFromPathname(pathname);
  const [office, setOffice] = useState<OfficeContext>(() =>
    getDefaultOfficeContextForCity(routeCity)
  );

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
  }, [pathname]);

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
          className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold text-[#F5E4C3] hover:text-primary transition-colors min-h-[44px] py-2 px-3 rounded-xl bg-white/[0.03] border border-white/[0.08] hover:border-primary/40 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <Icon name="CreditCardIcon" size={15} className="text-primary shrink-0" />
          <span>
            Medicare Covers Core Surgery · $0 Laser &amp; Toric Included · 0% APR (~$170/mo per eye)
          </span>
        </a>
      </div>

      {/* Clean single row of direct-call office links (eliminates duplicate phone pill clutter) */}
      <div
        aria-label="Direct office phone numbers"
        className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px]"
      >
        <span className="text-xs font-semibold uppercase tracking-[0.12em] text-slate-200 mr-1">
          Direct Offices:
        </span>
        {DIRECT_OFFICE_LINES.map((line) => {
          const isMatched = office.city === line.city;
          const display = isMatched ? office.phoneDisplay : line.phoneDisplay;
          const href = isMatched ? office.phoneHref : line.phoneHref;
          return (
            <a
              key={line.city}
              href={href}
              suppressHydrationWarning
              aria-label={`Call Marano Eye Care ${line.city} office at ${display}`}
              onClick={(e) => {
                const dialed = extractDialedPhone(e.currentTarget, display);
                trackPhoneClick(`${lensName} Direct Office Call: ${line.city}`, dialed);
              }}
              className={`inline-flex items-center gap-1.5 min-h-[44px] px-3 py-1.5 rounded-full border transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                isMatched
                  ? 'bg-primary/15 border-primary/55 text-white'
                  : 'bg-white/[0.03] hover:bg-white/[0.08] border-white/[0.12] hover:border-primary/45 text-slate-200 hover:text-white'
              }`}
            >
              <Icon name="PhoneIcon" size={12} className="text-primary shrink-0" />
              <span className="font-semibold text-[#F5E4C3]">{line.city}:</span>
              <span className="tabular-nums font-semibold" suppressHydrationWarning>
                {display}
              </span>
            </a>
          );
        })}
      </div>
    </div>
  );
}
