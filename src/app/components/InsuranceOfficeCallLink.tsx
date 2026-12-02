'use client';

import React, { useEffect, useState } from 'react';
import { trackPhoneClick } from '@/lib/gtag';
import { getOfficeContext, type OfficeContext } from '@/lib/tracking-params';

export default function InsuranceOfficeCallLink() {
  const [office, setOffice] = useState<OfficeContext | null>(null);

  useEffect(() => {
    setOffice(getOfficeContext());
  }, []);

  return (
    <p className="text-center text-[14px] sm:text-xs text-muted-foreground">
      Or call {office?.city || 'Livingston'}:{' '}
      <a
        href={office?.phoneHref || 'tel:9733220100'}
        suppressHydrationWarning
        onClick={(e) => {
          const dialed =
            e.currentTarget.getAttribute('href')?.replace('tel:', '').trim() ||
            office?.phoneDisplay ||
            '(973) 322-0100';
          trackPhoneClick('Insurance Guarantee Call', dialed);
        }}
        className="inline-flex items-center min-h-[44px] px-1.5 rounded text-primary hover:underline font-semibold font-mono focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
        <span suppressHydrationWarning>{office?.phoneDisplay || '(973) 322-0100'}</span>
      </a>
    </p>
  );
}
