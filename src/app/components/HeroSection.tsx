'use client';

import { useState, useEffect } from 'react';
import AppImage from '@/components/ui/AppImage';
import GoogleReviewPill from '@/app/components/GoogleReviewPill';
import HeroAuthorityDock from '@/app/components/HeroAuthorityDock';
import HeroInteractiveCard from '@/app/components/HeroInteractiveCard';
import { HERO_SURGEONS } from '@/lib/hero-data';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
import {
  getHeroMessageMatch,
  getOfficeContext,
  getSessionTrackingParams,
  type HeroMessageMatch,
  type OfficeContext,
} from '@/lib/tracking-params';

interface HeroSectionProps {
  badgeText?: string;
  heroTitleLine1?: string;
  heroTitleLine2?: string;
  heroDesc?: string;
  initialReviews?: GoogleReviewsSummary;
}

export default function HeroSection({
  badgeText,
  heroTitleLine1,
  heroTitleLine2,
  heroDesc,
  initialReviews,
}: HeroSectionProps) {
  const [office, setOffice] = useState<OfficeContext>({
    city: null,
    phoneDisplay: '(973) 322-0100',
    phoneHref: 'tel:9733220100',
    conciergeLabel: 'Front Desk',
    heroLocationText: 'Livingston, Denville & Newark, NJ',
    isPaid: false,
  });

  const [heroMatch, setHeroMatch] = useState<HeroMessageMatch>({
    badgeText: 'LASER CATARACT SURGERY · LIVINGSTON, DENVILLE & NEWARK, NJ',
    intentTag: 'default',
  });

  useEffect(() => {
    const syncOffice = () => {
      const nextOffice = getOfficeContext();
      setOffice(nextOffice);
      setHeroMatch(getHeroMessageMatch(getSessionTrackingParams(), nextOffice, initialReviews));
    };
    syncOffice();
    window.addEventListener('mec-office-change', syncOffice);
    window.addEventListener('mec-forwarded-number', syncOffice);
    return () => {
      window.removeEventListener('mec-office-change', syncOffice);
      window.removeEventListener('mec-forwarded-number', syncOffice);
    };
  }, [initialReviews]);

  return (
    <section className="relative overflow-hidden pt-[calc(4.75rem+env(safe-area-inset-top,0px))] sm:pt-[calc(6.25rem+env(safe-area-inset-top,0px))] lg:pt-28 xl:pt-32 pb-10 sm:pb-16 lg:pb-20 xl:pb-24 hero-atelier-backdrop">
      <div
        className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/35 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full">
        <div className="grid lg:grid-cols-12 gap-x-8 sm:gap-x-10 lg:gap-x-10 xl:gap-x-12 gap-y-4 sm:gap-y-6 lg:gap-y-0 items-start min-w-0">
          {/* Block 1: Editorial Headline & Primary Mobile Conversion Dock */}
          <div className="min-w-0 w-full max-w-2xl mx-auto lg:max-w-none lg:mx-0 lg:col-span-6 xl:col-span-7 lg:row-start-1 flex flex-col items-start">
            {badgeText ? (
              <div className="inline-flex items-center gap-2 min-h-[30px] sm:min-h-[32px] px-3.5 py-1 rounded-full bg-[#111623] sm:bg-gradient-to-r sm:from-[#151a28] sm:to-[#0d101a] border border-primary/45 shadow-[inset_0_1px_0_rgba(255,240,200,0.22),0_8px_20px_rgba(0,0,0,0.45)] mb-3 sm:mb-5 max-w-full">
                <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(197,160,89,0.95)] shrink-0" />
                <span className="min-w-0 break-words text-xs font-bold uppercase tracking-[0.08em] sm:tracking-[0.14em] text-[#FFF3D6] leading-snug">
                  {badgeText}
                </span>
              </div>
            ) : (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 mb-3 sm:mb-5 max-w-full">
                <div className="inline-flex items-center gap-2 min-h-[30px] sm:min-h-[32px] px-3 sm:px-3.5 py-1 rounded-full bg-[#111623] sm:bg-gradient-to-r sm:from-[#151a28] sm:to-[#0d101a] border border-primary/45 shadow-[inset_0_1px_0_rgba(255,240,200,0.22),0_8px_20px_rgba(0,0,0,0.45)] max-w-full">
                  <span className="relative flex h-2 w-2 shrink-0" aria-hidden="true">
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-primary shadow-[0_0_10px_rgba(197,160,89,0.95)]" />
                  </span>
                  <span className="min-w-0 break-words text-[10.5px] sm:text-xs font-bold uppercase tracking-[0.04em] sm:tracking-[0.12em] xl:tracking-[0.14em] text-[#FFF3D6] leading-snug">
                    {heroMatch.badgeText}
                  </span>
                </div>
              </div>
            )}

            <h1 className="font-display text-[clamp(1.8rem,1.2rem+3.1vw,4.15rem)] font-medium leading-[1.1] sm:leading-[1.06] tracking-display-tight text-white mb-2.5 sm:mb-5 max-w-2xl">
              <span className="block text-white">
                {heroTitleLine1 || heroMatch.heroTitleLine1 || 'One Cataract Surgery.'}
              </span>
              <span className="block hero-display-gold font-semibold mt-1 sm:mt-1.5 pb-0.5 sm:pb-1">
                {heroTitleLine2 || heroMatch.heroTitleLine2 || 'A Lifetime of Clear Vision.'}
              </span>
            </h1>

            <p className="text-[15px] sm:text-lg xl:text-[1.125rem] text-slate-100 max-w-xl leading-[1.45] sm:leading-[1.68] mb-2.5 sm:mb-5 font-normal">
              {heroDesc ? (
                heroDesc.replace(/\s*\[\d+(?:\s*,\s*\d+)*\]/g, '')
              ) : heroMatch.contextCallout ? (
                heroMatch.contextCallout
              ) : (
                <>
                  <span className="sm:hidden">
                    Unhurried 1-on-1 laser cataract &amp; premium lens exams with board-certified NJ
                    surgeons—written Medicare quote upfront.
                  </span>
                  <span className="hidden sm:inline">
                    Unhurried 1-on-1 exams with board-certified cataract &amp; eye surgeons{' '}
                    <span className="text-white font-medium">Dr. Matthew Marano Jr.</span> &amp;{' '}
                    <span className="text-white font-medium">Dr. Sherief Raouf</span>. Compare laser
                    cataract surgery &amp; Vivity®, PanOptix® Pro &amp; PureSee™ lenses in{' '}
                    {office.heroLocationText}.
                  </span>
                </>
              )}
            </p>

            {/* Mobile-Only Above-the-Fold Human Surgeon Trust + Live Google Reviews Strip */}
            <div className="flex lg:hidden items-center gap-3 w-full mb-3 py-2 px-3 rounded-2xl bg-white/[0.04] border border-primary/25">
              <div className="flex -space-x-2 shrink-0">
                {HERO_SURGEONS.map((s) => (
                  <div
                    key={s.alt}
                    className="relative w-10 h-10 rounded-full overflow-hidden border border-primary/80 ring-2 ring-[#080a12] bg-slate-900"
                  >
                    <AppImage
                      src={s.src}
                      alt={s.alt}
                      fill
                      sizes="40px"
                      loading="eager"
                      className="object-cover object-top"
                    />
                  </div>
                ))}
              </div>
              <div className="min-w-0 flex-1 flex flex-col items-start gap-1">
                <p className="text-[13px] font-bold text-white leading-snug max-w-full">
                  Matthew Marano Jr., MD &amp; Sherief Raouf, MD
                </p>
                <GoogleReviewPill
                  initialSummary={initialReviews}
                  className="!min-h-[26px] !px-2.5 !py-0.5 !shadow-none"
                />
              </div>
            </div>

            {/* Compact Scannable Value Chips (Matches Top-Converting Ad Copy) */}
            <div className="flex flex-wrap items-center gap-x-3.5 gap-y-1.5 text-[13px] font-semibold text-slate-100 mb-1 sm:mb-4 lg:mb-5">
              <span className="inline-flex items-center gap-1.5">
                <span
                  className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"
                  aria-hidden="true"
                />
                <span>Medicare Covers Core Care</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                <span>Written Quote Upfront</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" aria-hidden="true" />
                <span>No-Needle 10-Min Laser</span>
              </span>
            </div>
          </div>

          {/* Block 2: Live Above-the-Fold Consultation Form Card */}
          <div className="min-w-0 w-full max-w-2xl mx-auto lg:max-w-none lg:mx-0 lg:col-span-6 xl:col-span-5 lg:col-start-7 xl:col-start-8 lg:row-start-1 lg:row-span-2 lg:self-center print:hidden">
            <HeroInteractiveCard />
            <div className="hidden lg:flex mt-3.5 justify-center">
              <GoogleReviewPill initialSummary={initialReviews} />
            </div>
          </div>

          {/* Block 3: Surgeon Authority & Trust Matrix */}
          <div className="min-w-0 w-full max-w-2xl mx-auto lg:max-w-none lg:mx-0 lg:col-span-6 xl:col-span-7 lg:row-start-2 flex flex-col items-start">
            <HeroAuthorityDock />
          </div>
        </div>
      </div>
    </section>
  );
}
