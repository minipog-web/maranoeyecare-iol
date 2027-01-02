'use client';

import { useState, useEffect, useCallback } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import GoogleReviewPill from '@/app/components/GoogleReviewPill';
import HeroAuthorityDock from '@/app/components/HeroAuthorityDock';
import HeroInteractiveCard from '@/app/components/HeroInteractiveCard';
import HeroOpticalShowcase from '@/app/components/HeroOpticalShowcase';
import {
  HERO_OPTICAL_LENSES,
  HERO_SURGEONS,
  type HeroOpticalLens,
  type HeroOpticalLensKey,
} from '@/lib/hero-data';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
import { parseSelectLensEventDetail } from '@/lib/lens-quiz-data';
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

function isHeroOpticalLensKey(value: string | null | undefined): value is HeroOpticalLensKey {
  return value === 'vivity' || value === 'panoptix' || value === 'puresee';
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
    heroLocationText: 'Livingston & Denville, NJ',
    isPaid: false,
  });

  const [heroMatch, setHeroMatch] = useState<HeroMessageMatch>({
    badgeText: '40,000+ SURGERIES · LIVINGSTON & DENVILLE, NJ',
    intentTag: 'default',
  });

  const [activeLensKey, setActiveLensKey] = useState<HeroOpticalLensKey>('vivity');
  const [showcaseSelectedLens, setShowcaseSelectedLens] = useState<HeroOpticalLens | null>(null);

  useEffect(() => {
    const syncOffice = () => {
      const nextOffice = getOfficeContext();
      const nextMatch = getHeroMessageMatch(getSessionTrackingParams(), nextOffice, initialReviews);
      setOffice(nextOffice);
      setHeroMatch(nextMatch);
      if (isHeroOpticalLensKey(nextMatch.intentTag)) {
        setActiveLensKey(nextMatch.intentTag);
      }
    };

    const handleSelectLens = (e: Event) => {
      const parsed = parseSelectLensEventDetail((e as CustomEvent).detail);
      if (isHeroOpticalLensKey(parsed.lensKey)) {
        setActiveLensKey(parsed.lensKey);
      }
    };

    syncOffice();
    window.addEventListener('mec-office-change', syncOffice);
    window.addEventListener('mec-forwarded-number', syncOffice);
    window.addEventListener('select-lens', handleSelectLens);
    return () => {
      window.removeEventListener('mec-office-change', syncOffice);
      window.removeEventListener('mec-forwarded-number', syncOffice);
      window.removeEventListener('select-lens', handleSelectLens);
    };
  }, [initialReviews]);

  const handleOpticalSelect = useCallback((lens: HeroOpticalLens) => {
    setActiveLensKey(lens.key);
    setShowcaseSelectedLens(lens);
  }, []);

  const handleClearShowcaseLens = useCallback(() => {
    setShowcaseSelectedLens(null);
  }, []);

  const activeShowcaseLens =
    HERO_OPTICAL_LENSES.find((lens) => lens.key === activeLensKey) ?? HERO_OPTICAL_LENSES[0];

  const activeBadgeText = badgeText || heroMatch.badgeText;
  const mobileBadgeText = activeBadgeText.replace(/,\s*NJ$/i, '');

  return (
    <section className="relative overflow-hidden pt-[calc(4.75rem+env(safe-area-inset-top,0px))] sm:pt-[calc(6rem+env(safe-area-inset-top,0px))] lg:pt-28 xl:pt-32 pb-10 sm:pb-14 lg:pb-16 xl:pb-20 hero-atelier-backdrop">
      <div
        className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/35 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 xl:px-12 w-full">
        <div className="grid lg:grid-cols-12 gap-x-8 sm:gap-x-10 lg:gap-x-10 xl:gap-x-12 gap-y-4 sm:gap-y-6 lg:gap-y-8 items-start min-w-0">
          {/* Block 1: Editorial Headline + Swiss Optical Macro Showcase */}
          <div className="min-w-0 w-full max-w-2xl mx-auto lg:max-w-none lg:mx-0 lg:col-span-6 xl:col-span-7 flex flex-col items-start">
            <div className="inline-flex items-center gap-1.5 sm:gap-2 min-h-[30px] sm:min-h-[32px] px-2.5 sm:px-3.5 py-1 rounded-full bg-[#111623] sm:bg-gradient-to-r sm:from-[#151a28] sm:to-[#0d101a] border border-primary/45 shadow-[inset_0_1px_0_rgba(255,240,200,0.22),0_8px_20px_rgba(0,0,0,0.45)] mb-3 sm:mb-4 max-w-full">
              <span
                className="w-1.5 h-1.5 sm:w-2 sm:h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(197,160,89,0.95)] shrink-0"
                aria-hidden="true"
              />
              <span className="sm:hidden whitespace-nowrap truncate text-[clamp(10px,2.85vw,12.5px)] font-bold uppercase tracking-[0.02em] text-[#FFF5DC] leading-none">
                {mobileBadgeText}
              </span>
              <span className="hidden sm:inline min-w-0 break-words text-[13px] font-bold uppercase tracking-[0.09em] text-[#FFF5DC] leading-snug">
                {activeBadgeText}
              </span>
            </div>

            <h1 className="font-display text-[clamp(1.95rem,1.25rem+2.2vw,3.1rem)] font-semibold leading-[1.12] sm:leading-[1.08] tracking-display-tight text-white mb-3 sm:mb-4 max-w-2xl">
              <span className="block text-white font-semibold">
                {heroTitleLine1 || heroMatch.heroTitleLine1 || 'One Cataract Surgery.'}
              </span>
              <span className="block hero-display-gold font-semibold mt-1 sm:mt-1.5 pb-0.5 sm:pb-1">
                {heroTitleLine2 || heroMatch.heroTitleLine2 || 'A Lifetime of Clear Vision.'}
              </span>
            </h1>

            <p className="text-[16.5px] sm:text-[17.5px] lg:text-[15.5px] lg:tracking-[-0.012em] xl:text-[18.5px] xl:tracking-normal text-slate-100 max-w-[38rem] lg:max-w-none xl:max-w-[40rem] leading-[1.58] sm:leading-[1.62] mb-3.5 sm:mb-4 font-normal text-pretty">
              {heroDesc ? (
                heroDesc.replace(/\s*\[\d+(?:\s*,\s*\d+)*\]/g, '')
              ) : heroMatch.contextCallout ? (
                heroMatch.contextCallout
              ) : (
                <>
                  <span className="sm:hidden">
                    Enjoy vivid colors, calmer night driving &amp; crisp vision.{' '}
                    <span className="text-[#FFF3D6] font-semibold">
                      3D laser &amp; astigmatism care
                    </span>{' '}
                    are $0 extra on premium lenses with{' '}
                    <span className="text-white font-semibold">Dr. Marano &amp; Dr. Raouf</span>.
                  </span>
                  <span className="hidden sm:inline">
                    <span className="sm:block">
                      Enjoy vivid colors, calmer night driving &amp; crisp vision.
                    </span>{' '}
                    <span className="sm:block">
                      <span className="text-[#FFF3D6] font-semibold">
                        3D laser &amp; astigmatism care
                      </span>
                      —<span className="text-white font-semibold">$0 extra</span> on premium lenses.
                    </span>{' '}
                    <span className="sm:block">
                      Meet{' '}
                      <span className="text-white font-semibold">Dr. Marano &amp; Dr. Raouf</span>{' '}
                      in {office.heroLocationText}.
                    </span>
                  </span>
                </>
              )}
            </p>

            {/* Mobile & Tablet Portrait (< lg) Surgeon Trust + Live Google Reviews Strip */}
            <div className="flex lg:hidden flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 sm:gap-3 w-full mb-3 p-3 sm:px-4 rounded-2xl bg-white/[0.04] border border-primary/25">
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex -space-x-2 shrink-0">
                  {HERO_SURGEONS.map((s) => (
                    <div
                      key={s.alt}
                      className="relative w-10 h-10 sm:w-11 sm:h-11 rounded-full overflow-hidden border border-primary/80 ring-2 ring-[#080a12] bg-slate-900"
                    >
                      <AppImage
                        src={s.src}
                        alt={s.alt}
                        fill
                        sizes="44px"
                        loading="eager"
                        className="object-cover object-top"
                      />
                    </div>
                  ))}
                </div>
                <div className="min-w-0">
                  <p className="text-[14px] sm:text-[15px] font-bold text-white leading-snug">
                    Matthew Marano Jr., MD &amp; Sherief Raouf, MD
                  </p>
                  <p className="hidden sm:block text-xs text-slate-200 mt-0.5">
                    Board-Certified Surgeons · Zero Delegation
                  </p>
                </div>
              </div>
              <GoogleReviewPill
                initialSummary={initialReviews}
                className="w-full sm:w-auto !min-h-[38px] sm:!min-h-[36px] !px-3.5 !py-1.5 !shadow-none shrink-0"
              />
            </div>

            {/* Scannable Objection-Removal Strip (High-Contrast Cataract Legibility) */}
            <div className="flex flex-wrap items-center gap-x-3.5 xl:gap-x-3.5 gap-y-2 text-[14px] font-semibold text-white mb-3.5 sm:mb-4">
              <span className="inline-flex items-center gap-1.5">
                <Icon
                  name="CheckCircleIcon"
                  size={16}
                  className="text-emerald-400 shrink-0"
                  aria-hidden="true"
                />
                <span>Medicare Covers Core Surgery</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon
                  name="CheckCircleIcon"
                  size={16}
                  className="text-primary shrink-0"
                  aria-hidden="true"
                />
                <span>Blade Free, Pain Free</span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Icon
                  name="CheckCircleIcon"
                  size={16}
                  className="text-primary shrink-0"
                  aria-hidden="true"
                />
                <span>Written Quote Upfront</span>
              </span>
            </div>

            {/* Swiss Optical Showcase: Interactive 3-Lens Macro Stage (Mobile Strip + Desktop Horology Chamber) */}
            <HeroOpticalShowcase
              activeLensKey={activeShowcaseLens.key}
              hasUserSelected={Boolean(showcaseSelectedLens)}
              onSelectLens={handleOpticalSelect}
            />
          </div>

          {/* Block 2: Live Above-the-Fold Consultation Form Card (Synced with Optical Showcase) */}
          <div className="min-w-0 w-full max-w-2xl mx-auto lg:max-w-none lg:mx-0 lg:col-span-6 xl:col-span-5 lg:self-center print:hidden">
            <HeroInteractiveCard
              showcaseLens={showcaseSelectedLens}
              onClearShowcaseLens={handleClearShowcaseLens}
            />
            <div className="hidden lg:flex mt-3.5 justify-center">
              <GoogleReviewPill initialSummary={initialReviews} />
            </div>
          </div>

          {/* Block 3: Full-Width Engraved Surgical Authority & Pedigree Rail */}
          <div className="min-w-0 w-full max-w-2xl mx-auto lg:max-w-none lg:mx-0 lg:col-span-12">
            <HeroAuthorityDock />
          </div>
        </div>
      </div>
    </section>
  );
}
