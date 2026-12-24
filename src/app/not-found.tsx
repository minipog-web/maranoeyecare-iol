'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import Link from 'next/link';
import Header from '@/components/Header';
import Footer from '@/components/Footer';
import Icon from '@/components/ui/AppIcon';
import {
  applyStoredGoogleForwardingNumbers,
  extractDialedPhone,
  trackPhoneClick,
} from '@/lib/gtag';
import { getOfficeContext, type OfficeContext } from '@/lib/tracking-params';

export default function NotFound() {
  const router = useRouter();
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

  return (
    <div className="min-h-[100dvh] bg-background flex flex-col">
      <Header />
      <main
        id="main-content"
        className="flex-1 flex flex-col items-center justify-center bg-background px-4 pt-24 pb-16 relative overflow-x-clip"
      >
        {/* Whisper-soft zero-blur ambient glow */}
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse 65% 50% at 50% 40%, rgba(197, 160, 89, 0.08) 0%, transparent 72%)',
          }}
        />
        <div
          className="absolute inset-0 grid-lines-bg opacity-35 pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 text-center max-w-xl">
          {/* Eyeball icon */}
          <div className="flex justify-center mb-8">
            <div className="w-20 h-20 rounded-3xl bg-primary/10 border border-primary/20 flex items-center justify-center shadow-[0_0_40px_rgba(197,160,89,0.15)]">
              <Icon name="EyeSlashIcon" size={36} className="text-primary" />
            </div>
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.3em] text-primary mb-3">
            Error 404
          </p>
          <h1 className="font-display text-4xl sm:text-5xl text-foreground mb-4 leading-tight">
            This page isn&apos;t{' '}
            <span className="font-semibold text-gradient-primary">in focus</span>
          </h1>
          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed mb-8 max-w-md mx-auto">
            That link has drifted out of focus. Let&apos;s bring you right back to clear ground.
          </p>

          <div className="flex flex-col sm:flex-row gap-3 justify-center">
            <Link
              href="/"
              className="btn-premium-primary inline-flex items-center justify-center gap-2.5 px-8 py-4 bg-primary text-[#000000] rounded-full text-sm sm:text-base font-extrabold min-h-[52px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              <Icon name="HomeIcon" size={16} className="text-black" />
              <span>Return Home</span>
            </Link>
            <button
              type="button"
              onClick={() => router.back()}
              className="btn-premium-secondary inline-flex items-center justify-center gap-2 px-8 py-4 rounded-full text-sm font-semibold text-foreground min-h-[52px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              <Icon name="ArrowLeftIcon" size={16} />
              Go Back
            </button>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3 text-sm">
            <Link
              href="/compare-premium-iols"
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-full border border-white/15 bg-white/[0.04] text-slate-100 hover:border-primary/60 hover:text-primary font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              Compare Premium Lenses
            </Link>
            <Link
              href="/cataract-surgery-cost-medicare"
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-full border border-white/15 bg-white/[0.04] text-slate-100 hover:border-primary/60 hover:text-primary font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              Cost &amp; Medicare
            </Link>
            <Link
              href="/#bottom-booking"
              className="inline-flex items-center min-h-[44px] px-4 py-2 rounded-full border border-primary/40 bg-primary/10 text-primary hover:bg-primary/20 font-semibold transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              Reserve Evaluation
            </Link>
          </div>

          <p className="mt-8 text-sm text-muted-foreground">
            Need help? Call us at{' '}
            <a
              href={office.phoneHref}
              suppressHydrationWarning
              onClick={(e) => {
                const dialed = extractDialedPhone(e.currentTarget, office.phoneDisplay);
                trackPhoneClick('404 Help Call', dialed);
              }}
              className="inline-flex items-center min-h-[44px] px-2 rounded-lg text-primary hover:underline font-semibold focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <span suppressHydrationWarning>{office.phoneDisplay}</span>
            </a>
          </p>
        </div>
      </main>
      <Footer />
    </div>
  );
}
