'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { GoogleGIcon } from '@/app/components/GoogleReviewPill';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
import type { LocalOfficeData } from '@/lib/local-offices';

type ShowcaseTab = 'surgeons' | 'laser' | 'lenses';

interface LocalOfficeHeroShowcaseProps {
  office: LocalOfficeData;
  reviews: GoogleReviewsSummary;
}

const SHOWCASE_LENSES = [
  {
    name: 'Vivity®',
    tag: 'Night Clarity',
    href: '/clareon-vivity',
    src: '/assets/images/vivity_iol_real.jpg',
    alt: 'Clareon Vivity extended depth of focus intraocular lens',
  },
  {
    name: 'PanOptix® Pro',
    tag: '94% Light',
    href: '/panoptix-pro',
    src: '/assets/images/panoptix_iol_real.jpg',
    alt: 'Clareon PanOptix Pro trifocal intraocular lens',
  },
  {
    name: 'PureSee™',
    tag: 'Pure Contrast',
    href: '/tecnis-puresee',
    src: '/assets/images/puresee_iol_real.jpg',
    alt: 'TECNIS PureSee pure refractive EDOF intraocular lens',
  },
] as const;

const TABS: Array<{ id: ShowcaseTab; label: string }> = [
  { id: 'surgeons', label: 'Your Surgeons' },
  { id: 'laser', label: '3D Robotic Laser' },
  { id: 'lenses', label: '3 Premium IOLs' },
];

export default function LocalOfficeHeroShowcase({ office, reviews }: LocalOfficeHeroShowcaseProps) {
  const [activeTab, setActiveTab] = useState<ShowcaseTab>('surgeons');
  const neighborQuote = office.testimonials[0];
  const shortQuote =
    neighborQuote?.quote.split(/(?<!\b(?:Dr|Mr|Mrs|Ms|Jr|Sr|St)\.)(?<=[.!?])\s+/)[0] ?? '';

  return (
    <div className="luxury-rim-card rounded-[1.75rem] overflow-hidden border border-primary/30 shadow-[0_28px_70px_-16px_rgba(0,0,0,0.88),0_0_50px_-20px_rgba(197,160,89,0.2)]">
      <div className="specular-top-light" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-24 -right-24 w-72 h-72 rounded-full"
        style={{
          background: 'radial-gradient(circle, rgba(197, 160, 89, 0.16) 0%, transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 p-4 sm:p-5 space-y-4">
        {/* Top Rating & Local Clinic Header */}
        <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-white/[0.08]">
          <div className="inline-flex items-center gap-1.5 rounded-full bg-white/[0.05] border border-primary/25 px-3 py-1 text-xs font-semibold text-white tabular-nums">
            <GoogleGIcon className="w-3.5 h-3.5 shrink-0" />
            <span>{reviews.ratingFormatted}</span>
            <Icon name="StarIcon" variant="solid" size={12} className="text-primary shrink-0" />
            <span className="text-slate-200">{reviews.displayCount} Reviews</span>
          </div>

          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/10 border border-emerald-400/30 px-3 py-1 text-xs font-semibold text-emerald-200">
            <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
            <span>{office.officeLabel}</span>
          </span>
        </div>

        {/* Interactive 3-Tab Switcher */}
        <div
          role="tablist"
          aria-label={`Preview ${office.city} cataract care`}
          className="grid grid-cols-3 gap-1.5 p-1 rounded-2xl bg-[#070a12] border border-white/[0.09]"
        >
          {TABS.map((tab) => {
            const selected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                id={`showcase-tab-${tab.id}`}
                aria-selected={selected}
                aria-controls={`showcase-panel-${tab.id}`}
                onClick={() => setActiveTab(tab.id)}
                className={`min-h-[44px] px-2 py-2 rounded-xl text-xs font-bold leading-tight transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                  selected
                    ? 'bg-primary/20 border border-primary/45 text-[#FFF3D6] shadow-[inset_0_1px_0_rgba(255,240,200,0.2)]'
                    : 'border border-transparent text-slate-300 hover:text-white hover:bg-white/[0.05]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Visual Stage */}
        <div
          id={`showcase-panel-${activeTab}`}
          role="tabpanel"
          aria-labelledby={`showcase-tab-${activeTab}`}
          className="min-h-[252px] sm:min-h-[272px] flex flex-col justify-center"
        >
          {activeTab === 'surgeons' && (
            <div className="grid grid-cols-2 gap-3">
              <div className="relative h-[248px] sm:h-[268px] rounded-2xl overflow-hidden border border-primary/30 bg-[#0b0f1a]">
                <AppImage
                  src="/assets/images/Marano-1777328574709.jpg"
                  alt="Matthew Marano Jr., MD"
                  fill
                  sizes="(max-width: 1024px) 44vw, 240px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070d] via-[#05070d]/85 to-transparent pt-12 pb-3 px-3">
                  <p className="font-display text-sm sm:text-base font-semibold text-white leading-tight">
                    Matthew Marano Jr., MD
                  </p>
                  <p className="text-xs text-[#F5E4C3] mt-0.5 leading-snug">
                    15× NJ Monthly Top Doctor
                  </p>
                </div>
              </div>

              <div className="relative h-[248px] sm:h-[268px] rounded-2xl overflow-hidden border border-primary/30 bg-[#0b0f1a]">
                <AppImage
                  src="/assets/images/Raouf.jpg"
                  alt="Sherief Raouf, MD"
                  fill
                  sizes="(max-width: 1024px) 44vw, 240px"
                  className="object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070d] via-[#05070d]/85 to-transparent pt-12 pb-3 px-3">
                  <p className="font-display text-sm sm:text-base font-semibold text-white leading-tight">
                    Sherief Raouf, MD
                  </p>
                  <p className="text-xs text-[#F5E4C3] mt-0.5 leading-snug">
                    Cornea &amp; Refractive Fellow
                  </p>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'laser' && (
            <div className="relative h-[248px] sm:h-[268px] rounded-2xl overflow-hidden border border-primary/30 bg-gradient-to-b from-[#131a29] via-[#0b0f19] to-[#06080f] p-4 flex flex-col justify-between">
              <div className="relative flex-1 min-h-0">
                <AppImage
                  src="/assets/images/lensar_ally_system.png"
                  alt="LENSAR ALLY 3D Robotic Femtosecond Laser System"
                  fill
                  sizes="(max-width: 1024px) 90vw, 480px"
                  className="object-contain object-center"
                />
              </div>
              <div className="relative z-10 pt-2 border-t border-white/[0.08] flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                <p className="font-display text-base font-semibold text-white leading-tight">
                  LENSAR ALLY® 3D Robotic Laser
                </p>
                <div className="flex flex-wrap gap-1.5">
                  <span className="rounded-full bg-white/[0.06] border border-white/15 px-2.5 py-0.5 text-xs font-medium text-slate-100">
                    Blade-Free 3D Iris Tracking
                  </span>
                  <span className="rounded-full bg-primary/15 border border-primary/35 px-2.5 py-0.5 text-xs font-semibold text-[#F5E4C3]">
                    $0 Extra on Premium IOLs
                  </span>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'lenses' && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:h-[268px]">
              {SHOWCASE_LENSES.map((lens) => (
                <Link
                  key={lens.href}
                  href={lens.href}
                  className="group relative rounded-2xl overflow-hidden border border-white/12 hover:border-primary/60 bg-[#090d16] flex flex-row sm:flex-col items-stretch transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <div className="relative w-24 shrink-0 min-h-[76px] sm:w-auto sm:flex-1 sm:min-h-0">
                    <AppImage
                      src={lens.src}
                      alt={lens.alt}
                      fill
                      sizes="(max-width: 639px) 96px, (max-width: 1024px) 30vw, 155px"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex-1 sm:flex-none flex flex-col justify-center p-3 sm:p-2.5 bg-[#080b13] border-l sm:border-l-0 sm:border-t border-white/[0.08]">
                    <p className="font-display text-sm sm:text-sm font-semibold text-white group-hover:text-primary transition-colors leading-tight">
                      {lens.name}
                    </p>
                    <p className="text-xs text-[#F5E4C3] mt-0.5 leading-snug">{lens.tag}</p>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>

        {/* Bottom Clinic Access & Verified Neighbor Proof Strip */}
        <div className="rounded-2xl bg-[#070a12] border border-white/[0.08] p-3.5 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 text-slate-200 leading-snug">
              <Icon name="MapPinIcon" size={14} className="text-primary shrink-0" />
              <span>{office.heroHighlightCue}</span>
            </span>
            <a
              href="#location-map"
              className="inline-flex items-center min-h-[44px] gap-1 font-bold text-primary hover:underline whitespace-nowrap shrink-0 rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <span>View Map &amp; Hours ↓</span>
            </a>
          </div>

          {neighborQuote && (
            <div className="pt-2.5 border-t border-white/[0.07] flex items-start gap-2.5">
              <div className="relative w-8 h-8 rounded-full overflow-hidden border border-primary/40 shrink-0 mt-0.5">
                <AppImage
                  src={neighborQuote.avatar}
                  alt={`Patient ${neighborQuote.name}`}
                  fill
                  sizes="32px"
                  className="object-cover"
                />
              </div>
              <div className="min-w-0 text-xs leading-snug">
                <p className="text-slate-100 italic">&ldquo;{shortQuote}&rdquo;</p>
                <p className="text-[#F5E4C3] font-semibold mt-1">
                  {neighborQuote.name} · {neighborQuote.location} · {neighborQuote.lens}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
