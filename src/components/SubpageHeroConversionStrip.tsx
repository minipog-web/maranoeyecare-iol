'use client';

import React, { useEffect, useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import { trackEvent, trackPhoneClick } from '@/lib/gtag';
import { getOfficeContext, type OfficeContext } from '@/lib/tracking-params';
import { smoothScrollToElement } from '@/lib/ui';

interface SubpageHeroConversionStripProps {
  lensName: string;
}

export default function SubpageHeroConversionStrip({ lensName }: SubpageHeroConversionStripProps) {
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

  const handleCostJump = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const targetEl = document.getElementById('consultation') || document.getElementById('booking');
    if (!targetEl) return;
    e.preventDefault();
    smoothScrollToElement(targetEl.id);
    window.history.pushState(null, '', `#${targetEl.id}`);
    trackEvent({
      action: 'subpage_cost_strip_click',
      category: 'Conversion',
      label: lensName,
    });
  };

  return (
    <div className="mt-5 pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full">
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
          const rawHref = e.currentTarget.getAttribute('href') || office.phoneHref;
          const dialed = rawHref.replace(/^tel:/i, '').trim() || office.phoneDisplay;
          trackPhoneClick(
            `${lensName} Hero Call`,
            dialed === office.phoneHref.replace(/^tel:/i, '') ? office.phoneDisplay : dialed
          );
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
  );
}
