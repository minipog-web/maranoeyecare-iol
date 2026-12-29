'use client';

import React, { useEffect, useState } from 'react';
import {
  applyStoredGoogleForwardingNumbers,
  extractDialedPhone,
  trackPhoneClick,
} from '@/lib/gtag';
import { getOfficeContext, type OfficeContext } from '@/lib/tracking-params';

export default function InsuranceOfficeCallLink() {
  const [office, setOffice] = useState<OfficeContext | null>(null);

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

  const fallbackDisplay = office?.phoneDisplay || '(973) 322-0100';
  const phoneHref = office?.phoneHref || 'tel:9733220100';

  return (
    <p className="text-center text-sm text-muted-foreground">
      Or call {office?.city || 'Livingston'}:{' '}
      <a
        key={phoneHref}
        href={phoneHref}
        suppressHydrationWarning
        onClick={(e) => {
          const dialed = extractDialedPhone(e.currentTarget, fallbackDisplay);
          trackPhoneClick('Insurance Guarantee Call', dialed);
        }}
        className="inline-flex items-center min-h-[44px] px-1.5 rounded text-primary hover:underline font-semibold font-mono focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
        <span suppressHydrationWarning>{fallbackDisplay}</span>
      </a>
    </p>
  );
}
