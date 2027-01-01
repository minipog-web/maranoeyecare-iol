'use client';

import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import GoogleReviewPill from '@/app/components/GoogleReviewPill';
import HeroConsultationForm from '@/app/components/HeroConsultationForm';
import MedicalReviewBadge from '@/components/seo/MedicalReviewBadge';
import { HERO_SURGEONS } from '@/lib/hero-data';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
import type { LensPageConfig } from '@/lib/lens-pages-data';
import { renderFootnoteText, smoothScrollToElement } from '@/lib/ui';

interface LensGuideHeroProps {
  config: LensPageConfig;
  initialReviews?: GoogleReviewsSummary;
}

export default function LensGuideHero({ config, initialReviews }: LensGuideHeroProps) {
  const { hero, theme } = config;

  return (
    <section
      className="atelier-page-hero relative overflow-hidden pt-[calc(4.6rem+env(safe-area-inset-top,0px))] sm:pt-28 lg:pt-32 pb-10 sm:pb-16 lg:pb-20 border-b border-white/[0.06]"
      style={{ '--hero-aura-rgb': theme.auraRgb } as React.CSSProperties}
    >
      <div
        className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/35 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Accessible 3-level Breadcrumb */}
        <div className="flex items-center pb-2.5 mb-4 sm:pb-3.5 sm:mb-8 border-b border-white/[0.06]">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground"
          >
            <Link
              href="/"
              className={`hover:text-primary transition-colors inline-flex items-center gap-1.5 min-h-[44px] focus-visible:ring-2 focus-visible:outline-none rounded-full px-3.5 py-2 bg-white/[0.04] border border-white/10 touch-manipulation ${theme.focusRingClass}`}
            >
              <Icon name="ArrowLeftIcon" size={13} className="shrink-0" />
              <span>Home</span>
            </Link>
            <span className="inline-flex items-center gap-2">
              <span className="text-white/25" aria-hidden="true">
                /
              </span>
              <Link
                href="/compare-premium-iols"
                className={`hover:text-primary transition-colors inline-flex items-center min-h-[44px] px-1.5 py-1.5 rounded-full focus-visible:ring-2 focus-visible:outline-none touch-manipulation ${theme.focusRingClass}`}
              >
                Compare All Lenses
              </Link>
            </span>
            <span className="inline-flex items-center gap-2">
              <span className="text-white/25" aria-hidden="true">
                /
              </span>
              <span className={`${theme.breadcrumbTextClass} font-medium tracking-wide`}>
                {config.breadcrumbLabel}
              </span>
            </span>
          </nav>
        </div>

        <div className="grid lg:grid-cols-12 gap-6 sm:gap-10 lg:gap-12 items-start">
          {/* Left Column: Clinical Positioning */}
          <div className="lg:col-span-7 flex flex-col items-start text-left min-w-0">
            <div
              className={`inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-2xl sm:rounded-full border text-xs font-bold uppercase tracking-[0.08em] sm:tracking-[0.15em] mb-3 sm:mb-4 max-w-full ${theme.badgeContainerClass}`}
            >
              <span
                className={`w-2 h-2 rounded-full shrink-0 ${theme.badgeDotClass}`}
                aria-hidden="true"
              />
              <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0">
                {hero.eyebrow.split(' · ').map((part, i, arr) => (
                  <React.Fragment key={part}>
                    <span>{part}</span>
                    {i < arr.length - 1 && (
                      <span className="hidden sm:inline" aria-hidden="true">
                        ·
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </span>
            </div>

            <h1 className="font-display text-[clamp(1.85rem,1.25rem+3vw,3.55rem)] font-medium text-foreground leading-[1.08] mb-3 sm:mb-4 tracking-display-tight">
              {hero.h1Parts.map((part, idx) =>
                part.sup ? (
                  <sup
                    key={idx}
                    className="text-[0.34em] relative -top-[0.82em] ml-[0.02em] font-normal opacity-80 align-baseline"
                  >
                    {part.text}
                  </sup>
                ) : (
                  <React.Fragment key={idx}>{part.text}</React.Fragment>
                )
              )}{' '}
              <span className="font-semibold hero-display-gold block mt-1 pb-0.5">
                {hero.h1GoldHighlight}
              </span>
            </h1>

            <p className="text-[15px] sm:text-lg text-slate-100 leading-[1.55] sm:leading-[1.65] mb-4 sm:mb-5 max-w-2xl font-normal">
              {renderFootnoteText(hero.lead)}
            </p>

            {/* Surgeon Trust + Live Google Reviews Strip */}
            <div className="flex flex-wrap items-center gap-3 w-full max-w-xl mb-4 sm:mb-5 py-2.5 px-3.5 rounded-2xl bg-white/[0.04] border border-primary/25">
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
                      priority
                      className="object-cover object-top"
                    />
                  </div>
                ))}
              </div>
              <div className="min-w-0 flex-1 flex flex-wrap items-center justify-between gap-2">
                <p className="text-[13px] font-bold text-white leading-tight">
                  Matthew Marano Jr., MD &amp; Sherief Raouf, MD
                  <span className="block text-xs font-normal text-slate-300 mt-0.5">
                    40,000+ Surgeries · NJ Top Doctors
                  </span>
                </p>
                <GoogleReviewPill
                  initialSummary={initialReviews}
                  className="!min-h-[30px] !px-2.5 !py-0.5 !shadow-none"
                />
              </div>
            </div>

            {/* Mobile Above-the-Fold Primary CTA */}
            <div className="flex lg:hidden w-full mb-4">
              <button
                type="button"
                onClick={() => smoothScrollToElement('booking')}
                className="btn-premium-primary w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold min-h-[48px] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
              >
                <span>{hero.mobileCtaLabel}</span>
                <Icon name="ArrowDownIcon" size={14} className="text-black shrink-0" />
              </button>
            </div>

            {/* 4 Clinical Benefit Badges */}
            <div className="hero-metric-matrix w-full max-w-xl mb-4 sm:mb-5">
              <div className="grid grid-cols-2 gap-[1px] rounded-[calc(1.125rem-1px)] overflow-hidden bg-white/[0.08]">
                {hero.metrics.map((metric) => (
                  <div key={metric.title} className="hero-metric-cell p-3.5 flex items-start gap-3">
                    <div
                      className={`w-8 h-8 rounded-xl border flex items-center justify-center shrink-0 mt-0.5 ${metric.iconBgClass} ${metric.iconTextClass}`}
                    >
                      <Icon name={metric.icon} size={16} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-xs font-bold text-white uppercase tracking-wider leading-snug">
                        {metric.title}
                      </p>
                      <p className="text-xs text-slate-200 leading-tight mt-0.5">
                        {renderFootnoteText(metric.subtitle)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Elevated Real Lens Specimen & Medicare Inclusion Card */}
            <div className="luxury-glass-card w-full max-w-xl mb-5 rounded-2xl p-3.5 sm:p-4 flex items-center gap-4 overflow-hidden">
              <div className="specular-top-light" aria-hidden="true" />
              <div
                className={`relative w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden border bg-[#07080b] shrink-0 shadow-lg ${theme.specimenBorderClass}`}
              >
                <AppImage
                  src={hero.imageSrc}
                  alt={hero.imageAlt}
                  fill
                  priority
                  sizes="(max-width: 640px) 80px, 96px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 space-y-1">
                <p
                  className={`text-[11px] font-bold uppercase tracking-[0.12em] ${theme.accentSoftTextClass}`}
                >
                  {hero.specimenCaption}
                </p>
                <p className="text-xs sm:text-[13.5px] text-slate-100 leading-snug">
                  <strong className="text-white font-semibold">Medicare Covers Core Surgery</strong>{' '}
                  · <span className="text-primary font-semibold">$4,100/eye</span> all-inclusive
                  (LENSAR ALLY® Laser &amp; Toric included, ~$171/mo 0% APR) · Written quote upfront
                </p>
              </div>
            </div>

            <MedicalReviewBadge compact lastUpdated="January 2027" />
          </div>

          {/* Right Column: Live Above-the-Fold Consultation Form */}
          <div className="lg:col-span-5 min-w-0">
            <div className="relative hero-doppel-frame">
              <div
                id="booking"
                className="relative hero-doppel-core p-4 sm:p-6 scroll-mt-24 overflow-hidden"
              >
                <div
                  className="absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#F6E6C4]/80 to-transparent pointer-events-none z-10"
                  aria-hidden="true"
                />
                <HeroConsultationForm
                  embedded
                  externalLensKey={config.key}
                  heading={hero.formHeading}
                  submitLabel={hero.formSubmitLabel}
                  sourceTag={hero.formSourceTag}
                  idPrefix={hero.formIdPrefix}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
