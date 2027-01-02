'use client';

import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import {
  HERO_OPTICAL_LENSES,
  type HeroOpticalLens,
  type HeroOpticalLensKey,
} from '@/lib/hero-data';
import { trackEvent } from '@/lib/gtag';
import { renderFootnoteText, smoothScrollToElement } from '@/lib/ui';

const preloadHeroLensQuiz = () => {
  void import('@/app/components/HeroLensQuiz');
};

interface HeroOpticalShowcaseProps {
  activeLensKey: HeroOpticalLensKey;
  hasUserSelected: boolean;
  onSelectLens: (lens: HeroOpticalLens) => void;
}

export default function HeroOpticalShowcase({
  activeLensKey,
  hasUserSelected,
  onSelectLens,
}: HeroOpticalShowcaseProps) {
  const activeLens =
    HERO_OPTICAL_LENSES.find((lens) => lens.key === activeLensKey) ?? HERO_OPTICAL_LENSES[0];

  const handleSelect = (lens: HeroOpticalLens, surface: 'desktop' | 'mobile') => {
    onSelectLens(lens);
    trackEvent({
      action: 'hero_optical_lens_select',
      category: 'Engagement',
      label: `${lens.name} (${surface})`,
      customParams: {
        lens_key: lens.key,
        surface,
      },
    });
  };

  const handleRadioKeyDown = (
    e: React.KeyboardEvent<HTMLButtonElement>,
    idx: number,
    surface: 'desktop' | 'mobile'
  ) => {
    if (
      e.key !== 'ArrowRight' &&
      e.key !== 'ArrowDown' &&
      e.key !== 'ArrowLeft' &&
      e.key !== 'ArrowUp'
    ) {
      return;
    }
    e.preventDefault();
    const step = e.key === 'ArrowRight' || e.key === 'ArrowDown' ? 1 : -1;
    const nextIdx = (idx + step + HERO_OPTICAL_LENSES.length) % HERO_OPTICAL_LENSES.length;
    const nextLens = HERO_OPTICAL_LENSES[nextIdx];
    handleSelect(nextLens, surface);
    requestAnimationFrame(() => {
      document.getElementById(`hero-optical-${surface}-${nextLens.key}`)?.focus();
    });
  };

  const handleOpenQuiz = (surface: 'desktop' | 'mobile') => {
    window.dispatchEvent(new CustomEvent('hero-switch-tab', { detail: 'quiz' }));
    trackEvent({
      action: 'hero_optical_quiz_cta_click',
      category: 'Engagement',
      label: `Take 60s Lens Quiz (${surface})`,
    });
    requestAnimationFrame(() => {
      const card = document.getElementById('hero-quiz');
      const rect = card?.getBoundingClientRect();
      if (rect && (rect.top < 72 || rect.top > window.innerHeight * 0.5)) {
        smoothScrollToElement('hero-quiz');
      }
      setTimeout(() => {
        document.getElementById('tab-hero-quiz')?.focus({ preventScroll: true });
      }, 80);
    });
  };

  const handleOpenBooking = (surface: 'desktop' | 'mobile') => {
    window.dispatchEvent(new CustomEvent('hero-switch-tab', { detail: 'booking' }));
    trackEvent({
      action: 'hero_optical_booking_cta_click',
      category: 'Engagement',
      label: `Book MD Consult (${surface})`,
    });
    requestAnimationFrame(() => {
      smoothScrollToElement('booking');
      setTimeout(() => {
        document.getElementById('hero-fullName')?.focus({ preventScroll: true });
      }, 280);
    });
  };

  return (
    <div
      className="w-full"
      style={{ '--stage-accent-rgb': activeLens.accentRgb } as React.CSSProperties}
    >
      {/* ── Mobile & Compact Viewport (< sm): High-Impact 3-Lens Macro Tap Strip ── */}
      <div className="sm:hidden w-full mb-3">
        <div className="rounded-2xl bg-[#0b0e18] border border-primary/30 p-2 shadow-[0_14px_34px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,244,218,0.12)]">
          <div className="flex items-center justify-between gap-2 px-1 pb-2">
            <span className="text-xs font-bold uppercase tracking-[0.06em] text-[#F6E6C4]">
              FDA-Approved Lenses
            </span>
            <span className="text-xs font-semibold text-emerald-300 whitespace-nowrap">
              $0 Laser &amp; Toric
            </span>
          </div>

          <div
            role="radiogroup"
            aria-label="Compare premium intraocular lenses"
            className="grid grid-cols-3 gap-1.5"
          >
            {HERO_OPTICAL_LENSES.map((lens, idx) => {
              const isSelected = lens.key === activeLens.key;
              return (
                <button
                  id={`hero-optical-mobile-${lens.key}`}
                  key={lens.key}
                  type="button"
                  role="radio"
                  aria-checked={isSelected}
                  tabIndex={isSelected ? 0 : -1}
                  onKeyDown={(e) => handleRadioKeyDown(e, idx, 'mobile')}
                  onClick={() => handleSelect(lens, 'mobile')}
                  className={`relative flex flex-col items-center p-1.5 rounded-xl border text-center transition-[transform,border-color,background-color] duration-200 active:scale-[0.97] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                    isSelected
                      ? 'bg-[#151b2c] border-primary shadow-[0_6px_18px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,243,214,0.22)]'
                      : 'bg-[#080a12] border-white/[0.09] hover:border-primary/40'
                  }`}
                >
                  <div
                    className={`relative w-full aspect-square max-w-[74px] rounded-full overflow-hidden mb-1.5 bg-[#06080e] border transition-colors ${
                      isSelected ? 'border-primary/80' : 'border-white/15'
                    }`}
                  >
                    <AppImage
                      src={lens.src}
                      alt={lens.alt}
                      fill
                      priority={lens.key === 'vivity'}
                      loading="eager"
                      sizes="80px"
                      className="object-cover scale-[1.12] brightness-[1.12] contrast-[1.06]"
                    />
                  </div>
                  <span className="block text-[13px] font-bold text-white leading-tight">
                    {lens.shortName}
                  </span>
                  <span
                    className={`block text-xs font-semibold leading-tight mt-0.5 ${
                      isSelected ? 'text-[#F6E6C4]' : 'text-slate-200'
                    }`}
                  >
                    {lens.chipLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-2 px-2.5 py-2 rounded-xl bg-white/[0.04] border border-white/[0.07] flex items-center justify-between gap-2">
            <p className="text-[13.5px] text-slate-100 leading-snug min-w-0">
              <strong className="text-[#F6E6C4] font-semibold">{activeLens.shortName}:</strong>{' '}
              {renderFootnoteText(activeLens.clinicalNote, { withoutLink: true })}
            </p>
            <Link
              href={activeLens.href}
              onClick={() =>
                trackEvent({
                  action: 'hero_optical_guide_click',
                  category: 'Navigation',
                  label: `${activeLens.name} (mobile)`,
                })
              }
              className="shrink-0 inline-flex items-center gap-0.5 min-h-[36px] px-2 -mr-1 rounded-lg text-xs font-bold text-[#F6E6C4] hover:text-primary whitespace-nowrap touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <span>Guide</span>
              <Icon name="ArrowRightIcon" size={12} />
            </Link>
          </div>

          {/* Mobile Thumbs-First Dual Action Bar: Direct MD Consult CTA + 60s Lens Quiz */}
          <div className="mt-2 grid grid-cols-[1.3fr_1fr] gap-2 print:hidden">
            <button
              type="button"
              onClick={() => handleOpenBooking('mobile')}
              className="btn-premium-primary min-h-[46px] px-2 xs:px-3 py-2 rounded-xl flex items-center justify-center gap-1 xs:gap-1.5 text-[12.5px] xs:text-[13px] font-extrabold whitespace-nowrap touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0e18] focus-visible:outline-none"
            >
              <span>{hasUserSelected ? `Book ${activeLens.shortName}` : 'Book MD Consult'}</span>
              <Icon name="ArrowDownIcon" size={14} className="shrink-0" />
            </button>
            <button
              type="button"
              onTouchStart={preloadHeroLensQuiz}
              onClick={() => handleOpenQuiz('mobile')}
              className="min-h-[46px] px-2.5 py-2 rounded-xl bg-gradient-to-b from-primary/20 to-primary/10 border border-primary/55 text-[#FFF3D6] hover:border-primary flex items-center justify-center gap-1 text-[13px] font-bold whitespace-nowrap transition-colors active:scale-[0.985] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0e18] focus-visible:outline-none"
            >
              <Icon name="SparklesIcon" size={14} className="text-primary shrink-0" />
              <span>60s Quiz</span>
            </button>
          </div>
        </div>
      </div>

      {/* ── Tablet & Desktop (sm+): Swiss Horology Macro Optical Stage ── */}
      <div className="hidden sm:block w-full hero-optical-stage rounded-[1.75rem] p-4 xl:p-5 overflow-hidden">
        {/* Top Specular Hairline */}
        <div
          className="absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#F6E6C4]/70 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        {/* Stage Instrument Header */}
        <div className="relative z-10 flex items-center justify-between gap-3 mb-3.5 pb-2.5 border-b border-white/[0.08]">
          <div className="flex items-center gap-2 min-w-0">
            <span
              className="w-2 h-2 rounded-full shrink-0 transition-colors duration-300"
              style={{
                backgroundColor: `rgb(${activeLens.accentRgb})`,
                boxShadow: `0 0 10px rgba(${activeLens.accentRgb}, 0.9)`,
              }}
              aria-hidden="true"
            />
            <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#F6E6C4] truncate">
              Optical Showcase
              <span className="hidden xl:inline"> · Permanent Acrylic Lenses</span>
            </span>
          </div>
          <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-0.5 rounded-full whitespace-nowrap shrink-0">
            {hasUserSelected ? `Pre-selected in Form →` : '$0 Laser & $0 Toric Included'}
          </span>
        </div>

        {/* Main Optical Stage Grid: Luminous Macro Chamber + Clinical Telemetry */}
        <div className="relative z-10 grid sm:grid-cols-[164px_1fr] xl:grid-cols-[188px_1fr] gap-4 xl:gap-5 items-center">
          {/* Circular Macro Lens Chamber with Precision Engraved Reticle */}
          <div className="relative mx-auto w-[164px] h-[164px] xl:w-[188px] xl:h-[188px] flex items-center justify-center shrink-0">
            {/* Dynamic Optical Rim Glow */}
            <div
              className="absolute -inset-3 rounded-full pointer-events-none transition-opacity duration-500"
              style={{
                background: `radial-gradient(circle at 50% 50%, rgba(${activeLens.accentRgb}, 0.24) 0%, rgba(${activeLens.accentRgb}, 0.06) 52%, transparent 72%)`,
              }}
              aria-hidden="true"
            />

            {/* Precision Swiss Reticle SVG Ring */}
            <svg
              viewBox="0 0 200 200"
              aria-hidden="true"
              className="absolute inset-0 w-full h-full pointer-events-none"
            >
              <circle
                cx="100"
                cy="100"
                r="96"
                fill="none"
                stroke={`rgba(${activeLens.accentRgb}, 0.38)`}
                strokeWidth="1"
                strokeDasharray="3 5"
              />
              <circle
                cx="100"
                cy="100"
                r="88"
                fill="none"
                stroke="rgba(255, 244, 218, 0.14)"
                strokeWidth="1"
              />
              {/* 4 Cardinal Calibration Ticks */}
              <line
                x1="100"
                y1="1"
                x2="100"
                y2="9"
                stroke={`rgba(${activeLens.accentRgb}, 0.85)`}
                strokeWidth="1.5"
              />
              <line
                x1="100"
                y1="191"
                x2="100"
                y2="199"
                stroke={`rgba(${activeLens.accentRgb}, 0.85)`}
                strokeWidth="1.5"
              />
              <line
                x1="1"
                y1="100"
                x2="9"
                y2="100"
                stroke={`rgba(${activeLens.accentRgb}, 0.85)`}
                strokeWidth="1.5"
              />
              <line
                x1="191"
                y1="100"
                x2="199"
                y2="100"
                stroke={`rgba(${activeLens.accentRgb}, 0.85)`}
                strokeWidth="1.5"
              />
            </svg>

            {/* Cross-fading Macro IOL Photographs */}
            <div className="relative w-[138px] h-[138px] xl:w-[158px] xl:h-[158px] rounded-full overflow-hidden hero-lens-chamber">
              {HERO_OPTICAL_LENSES.map((lens) => {
                const isActive = lens.key === activeLens.key;
                return (
                  <div
                    key={lens.key}
                    aria-hidden={!isActive}
                    className={`absolute inset-0 transition-[opacity,transform] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                      isActive
                        ? 'opacity-100 scale-100 z-10'
                        : 'opacity-0 scale-95 z-0 pointer-events-none'
                    }`}
                  >
                    <AppImage
                      src={lens.src}
                      alt={lens.alt}
                      fill
                      priority={lens.key === 'vivity'}
                      loading="eager"
                      sizes="(max-width: 1280px) 150px, 180px"
                      className="object-cover scale-[1.1] brightness-[1.14] contrast-[1.06]"
                    />
                  </div>
                );
              })}
              {/* Subtle Inner Specular Glass Catchlight */}
              <div
                className="absolute inset-0 rounded-full ring-1 ring-inset ring-white/20 pointer-events-none z-20"
                aria-hidden="true"
              />
            </div>

            {/* Subtle 6mm Optical Spec Pill */}
            <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 z-30 px-2.5 py-0.5 rounded-full bg-[#090c14] border border-primary/45 text-[11.5px] font-bold uppercase tracking-[0.07em] text-[#F6E6C4] whitespace-nowrap shadow-[0_6px_16px_rgba(0,0,0,0.7)]">
              6mm Acrylic Optic
            </span>
          </div>

          {/* Right: Active Lens Telemetry & Focus Profile */}
          <div className="min-w-0 flex flex-col justify-between gap-2.5">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                <span
                  className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-[0.06em] border ${activeLens.accentBadgeClass}`}
                >
                  {activeLens.category}
                </span>
                <Link
                  href={activeLens.href}
                  onClick={() =>
                    trackEvent({
                      action: 'hero_optical_guide_click',
                      category: 'Navigation',
                      label: activeLens.name,
                    })
                  }
                  className="inline-flex items-center gap-1 text-[13px] font-semibold text-[#F6E6C4] hover:text-primary transition-colors rounded-md px-1.5 py-0.5 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0e17] focus-visible:outline-none"
                >
                  <span>Full Guide</span>
                  <Icon name="ArrowRightIcon" size={13} />
                </Link>
              </div>

              <h2 className="font-display text-xl xl:text-[1.45rem] font-semibold text-white leading-tight">
                {activeLens.name}
              </h2>
              <p className="text-[14.5px] xl:text-[15px] text-slate-100 leading-relaxed mt-1">
                {renderFootnoteText(activeLens.summary)}
              </p>
            </div>

            {/* 3-Zone Focus Spectrum Bars (GPU-composited scaleX, crisp column separation) */}
            <div className="grid grid-cols-3 divide-x divide-white/[0.08] py-2.5 rounded-xl bg-[#070a12]/90 border border-white/[0.07]">
              {(
                [
                  ['Distance', activeLens.range.distance],
                  ['Screens', activeLens.range.screen],
                  ['Reading', activeLens.range.reading],
                ] as const
              ).map(([label, value]) => (
                <div key={label} className="min-w-0 px-2.5 xl:px-3">
                  <div className="flex items-center justify-between gap-1 text-xs font-semibold text-slate-100 mb-1.5">
                    <span>{label}</span>
                    <span className="text-[#F6E6C4] tabular-nums">
                      {value === 100 ? 'Full' : value >= 78 ? 'High' : 'Mid'}
                    </span>
                  </div>
                  <div
                    role="progressbar"
                    aria-label={`${activeLens.name} ${label} visual range`}
                    aria-valuenow={value}
                    aria-valuemin={0}
                    aria-valuemax={100}
                    className="h-1.5 rounded-full bg-white/10 overflow-hidden"
                  >
                    <div
                      className={`h-full w-full rounded-full bg-gradient-to-r origin-left transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${activeLens.accentBarClass}`}
                      style={{ transform: `scaleX(${value / 100})` }}
                    />
                  </div>
                </div>
              ))}
            </div>

            <p className="text-[13px] font-medium text-slate-100 flex items-center gap-1.5">
              <Icon name="CheckBadgeIcon" size={15} className="text-primary shrink-0" />
              <span className="min-w-0">
                {renderFootnoteText(activeLens.clinicalNote, { withoutLink: true })}
              </span>
            </p>
          </div>
        </div>

        {/* Bottom 3-Lens Precision Selector Rail */}
        <div
          role="radiogroup"
          aria-label="Inspect FDA-approved premium cataract lenses"
          className="relative z-10 mt-4 pt-3 border-t border-white/[0.08] grid grid-cols-3 gap-2"
        >
          {HERO_OPTICAL_LENSES.map((lens, idx) => {
            const isSelected = lens.key === activeLens.key;
            return (
              <button
                id={`hero-optical-desktop-${lens.key}`}
                key={lens.key}
                type="button"
                role="radio"
                aria-checked={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onKeyDown={(e) => handleRadioKeyDown(e, idx, 'desktop')}
                onClick={() => handleSelect(lens, 'desktop')}
                className={`group flex items-center gap-1.5 xl:gap-2.5 p-1.5 xl:p-2 rounded-xl border text-left transition-[transform,border-color,background-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.985] min-h-[52px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0e17] focus-visible:outline-none ${
                  isSelected
                    ? 'bg-gradient-to-b from-[#1e263b] to-[#121726] border-primary/70 shadow-[0_8px_20px_rgba(0,0,0,0.45),inset_0_1px_0_rgba(255,244,218,0.2)]'
                    : 'bg-[#090c14]/90 border-white/[0.08] hover:border-primary/40 hover:bg-[#101524]'
                }`}
              >
                <span
                  className={`relative w-7 h-7 xl:w-9 xl:h-9 rounded-full overflow-hidden shrink-0 bg-[#06080e] border transition-colors ${
                    isSelected
                      ? 'border-primary/80'
                      : 'border-white/15 group-hover:border-primary/50'
                  }`}
                >
                  <AppImage
                    src={lens.src}
                    alt=""
                    aria-hidden="true"
                    fill
                    sizes="40px"
                    className="object-cover scale-[1.12] brightness-[1.12]"
                  />
                </span>
                <span className="min-w-0 flex-1">
                  <span
                    className={`block text-[13px] lg:tracking-[-0.02em] xl:text-[13.5px] xl:tracking-normal font-bold leading-tight truncate ${
                      isSelected ? 'text-white' : 'text-slate-100 group-hover:text-white'
                    }`}
                  >
                    {lens.shortName}
                  </span>
                  <span
                    className={`block text-xs font-semibold leading-tight mt-0.5 truncate ${
                      isSelected ? 'text-[#F6E6C4]' : 'text-slate-200'
                    }`}
                  >
                    {lens.chipLabel}
                  </span>
                </span>
              </button>
            );
          })}
        </div>

        {/* High-Visibility 60-Second Lens Quiz Bridge */}
        <div className="relative z-10 mt-3 pt-2.5 border-t border-white/[0.08] flex items-center justify-between gap-3 print:hidden">
          <p className="text-[13.5px] xl:text-[14px] text-slate-100 leading-snug">
            Not sure which lens fits your eyes &amp; night driving?
          </p>
          <button
            type="button"
            onMouseEnter={preloadHeroLensQuiz}
            onFocus={preloadHeroLensQuiz}
            onClick={() => handleOpenQuiz('desktop')}
            className="group shrink-0 inline-flex items-center gap-1.5 min-h-[44px] px-4 py-2 rounded-full bg-gradient-to-b from-primary/25 to-primary/10 hover:from-primary/35 hover:to-primary/20 border border-primary/65 hover:border-primary text-[13px] xl:text-[13.5px] font-extrabold text-[#FFF3D6] shadow-[inset_0_1px_0_rgba(255,244,218,0.25),0_4px_14px_rgba(197,160,89,0.18)] transition-[transform,border-color,background-color] duration-200 hover:-translate-y-[0.5px] active:scale-[0.985] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0e17] focus-visible:outline-none"
          >
            <Icon name="SparklesIcon" size={14} className="text-primary shrink-0" />
            <span>Take 60s Lens Quiz</span>
            <Icon
              name="ArrowRightIcon"
              size={13}
              className="text-primary shrink-0 transition-transform group-hover:translate-x-0.5"
            />
          </button>
        </div>
      </div>
    </div>
  );
}
