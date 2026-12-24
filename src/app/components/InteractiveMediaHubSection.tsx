'use client';

import React, { useEffect, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import LensComparisonMatrix from '@/app/components/LensComparisonMatrix';
import LazySimulatorGate from '@/components/ui/LazySimulatorGate';
import { VisionSimulatorPreviewPlaceholder } from '@/components/ui/SimulatorPreviewPlaceholders';
import { trackEvent } from '@/lib/gtag';
import { updateUrlHash } from '@/lib/tracking-params';
import { renderFootnoteText, smoothScrollToElement } from '@/lib/ui';

const LensVisionComparisonSection = dynamic(
  () => import('@/app/components/LensVisionComparisonSection'),
  {
    ssr: false,
    loading: () => <VisionSimulatorPreviewPlaceholder isLoading />,
  }
);

const preloadVisionSimulator = () => {
  void import('@/app/components/LensVisionComparisonSection');
};

const LENS_CARDS = [
  {
    key: 'vivity',
    name: 'Clareon® Vivity®',
    shortName: 'Vivity®',
    href: '/clareon-vivity',
    category: 'Ring-Free Extended Range (EDOF)',
    badge: 'MOST POPULAR FOR NIGHT DRIVERS',
    image: '/assets/images/vivity_hero.jpg',
    alt: 'Clareon Vivity extended depth of focus intraocular lens',
    tagline: 'Effortless road-to-screen clarity, with exceptional night vision [2].',
    summary:
      'Ring-free X-WAVE™ optics stretch light into one continuous range from highway signs to dashboards and laptops, with minimal night glare [2].',
    benefits: [
      {
        label: 'Best For:',
        text: 'Frequent night drivers, golfers, and active adults who prize crisp night contrast.',
      },
      {
        label: 'Distance & Screens:',
        text: 'Uninterrupted 20/20 clarity from the horizon to arm’s-length screens (~26 in / 66 cm) [2].',
      },
      {
        label: 'Near Vision:',
        text: 'Check texts and menus easily; low-power readers for tiny print in low light [2].',
      },
      {
        label: 'Night Driving:',
        text: 'Optimal night clarity (<2% severe halos in FDA clinical trials) [2].',
      },
      {
        label: 'Astigmatism:',
        text: 'Custom Toric correction included at $0 additional fee.',
      },
    ],
    range: { distance: 100, intermediate: 100, near: 65 },
    accentBorder: 'border-primary/45',
    badgeClass: 'bg-primary text-[#050608]',
  },
  {
    key: 'panoptix',
    name: 'Clareon® PanOptix® Pro',
    shortName: 'PanOptix® Pro',
    href: '/panoptix-pro',
    category: 'Next-Generation Trifocal IOL',
    badge: 'MAXIMUM FREEDOM FROM GLASSES',
    image: '/assets/images/panoptix_hero.jpg',
    alt: 'Clareon PanOptix Pro trifocal intraocular lens',
    tagline: 'Complete visual freedom, from distant horizons to fine print [1].',
    summary:
      'Built for maximum freedom from glasses [1]. PanOptix® Pro transmits 94% of light (cutting scatter by 50% vs. original trifocals) for sharp near, screen, and distance vision [5].',
    benefits: [
      {
        label: 'Best For:',
        text: 'Avid readers, travelers, and anyone who wants all-day freedom from glasses.',
      },
      {
        label: 'Distance & Screens:',
        text: 'Sharp 20/20 focus tuned for driving and natural laptop reach (24 in / 60 cm) [1].',
      },
      {
        label: 'Near Vision:',
        text: 'Dedicated 20/20 peak at natural reading distance (16 in / 40 cm) for books and labels [1].',
      },
      {
        label: 'Night Driving:',
        text: 'Mild headlight rings during early adaptation that soften naturally over weeks [1].',
      },
      {
        label: 'Astigmatism:',
        text: 'Custom Toric correction included at $0 additional fee.',
      },
    ],
    range: { distance: 100, intermediate: 100, near: 100 },
    accentBorder: 'border-purple-400/40',
    badgeClass: 'bg-purple-500/25 text-purple-200 border border-purple-400/40',
  },
  {
    key: 'puresee',
    name: 'TECNIS PureSee™',
    shortName: 'PureSee™',
    href: '/tecnis-puresee',
    category: 'Ring-Free Refractive EDOF',
    badge: 'NEXT-GENERATION REFRACTIVE EDOF',
    image: '/assets/images/puresee_hero.jpg',
    alt: 'TECNIS PureSee purely refractive EDOF intraocular lens',
    tagline: 'Pure refractive optics, engineered for superior low-light contrast [3].',
    summary:
      'Johnson & Johnson’s newest purely refractive EDOF lens shapes light across a smooth, ring-free surface, delivering crisp distance-to-screen focus with Uncompromised Contrast Sensitivity (no FDA contrast loss warning) [3].',
    benefits: [
      {
        label: 'Best For:',
        text: 'Night commuters and screen professionals who demand razor-sharp contrast in low light.',
      },
      {
        label: 'Distance & Screens:',
        text: 'High-contrast 20/20 sharpness from open highways to desktop monitors (~26 in / 66 cm) [3].',
      },
      {
        label: 'Near Vision:',
        text: 'Reliable everyday near focus for phones and menus; light readers for tiny print [3].',
      },
      {
        label: 'Night Driving:',
        text: 'Crystal-clear night vision with minimal glare and zero diffractive rings [3].',
      },
      {
        label: 'Astigmatism:',
        text: 'Custom Toric correction included at $0 additional fee.',
      },
    ],
    range: { distance: 100, intermediate: 100, near: 78 },
    accentBorder: 'border-sky-400/40',
    badgeClass: 'bg-sky-500/25 text-sky-200 border border-sky-400/40',
  },
];

export default function InteractiveMediaHubSection() {
  const [forceSimulatorActivate, setForceSimulatorActivate] = useState(false);

  useEffect(() => {
    const targetHashes = new Set(['#lenses', '#iol-simulator', '#vision-simulator']);
    if (targetHashes.has(window.location.hash)) {
      setForceSimulatorActivate(true);
    }

    const onActivateLazyTarget = (e: Event) => {
      const detail = (e as CustomEvent).detail as string | undefined;
      if (detail === 'lenses' || detail === 'iol-simulator' || detail === 'vision-simulator') {
        setForceSimulatorActivate(true);
      }
    };

    window.addEventListener('activate-lazy-target', onActivateLazyTarget);
    return () => window.removeEventListener('activate-lazy-target', onActivateLazyTarget);
  }, []);

  const handleBookWithLens = (lensKey?: string, label = 'Hub CTA') => {
    if (lensKey) {
      window.dispatchEvent(new CustomEvent('select-lens', { detail: lensKey }));
      try {
        sessionStorage.setItem('preselect-lens', lensKey);
      } catch {
        // ignore storage errors
      }
    }
    trackEvent({
      action: 'media_hub_booking_click',
      category: 'Conversion',
      label,
    });
    smoothScrollToElement('bottom-booking');
    updateUrlHash('bottom-booking');
  };

  return (
    <section
      id="vision"
      className="py-12 sm:py-16 lg:py-20 relative overflow-x-clip bg-section-physics border-t border-white/[0.05] scroll-mt-24 sm:scroll-mt-28 content-auto"
      aria-label="Interactive Lens and Laser Technology Showcase"
    >
      <div id="physics" className="sr-only" aria-hidden="true" />
      <div className="absolute top-0 inset-x-0 h-[260px] bg-gradient-to-b from-primary/[0.07] via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-7 sm:mb-9">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-primary mb-2.5">
            FDA-Approved Premium Lenses
          </p>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-medium text-white leading-tight mb-3">
            Choose How You Want to See{' '}
            <span className="font-semibold text-gradient-primary">For Life</span>
          </h2>
          <p className="text-base text-slate-200 leading-relaxed">
            {renderFootnoteText(
              'Each permanent acrylic lens resists clouding for life [4, 6]. Compare night driving, screen clarity, and reading range below, then test them side-by-side.'
            )}
          </p>
        </div>

        {/* Always-Visible Premium Lens Comparison Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 sm:gap-7 mb-10 sm:mb-12">
          {LENS_CARDS.map((lens) => (
            <div
              key={lens.key}
              className={`relative group rounded-[28px] overflow-hidden bg-gradient-to-b from-[#131724]/95 via-[#0c0f18]/98 to-[#080a11] border ${lens.accentBorder} ring-1 ring-white/[0.06] flex flex-col justify-between shadow-[0_20px_50px_rgba(0,0,0,0.7),inset_0_1px_0_rgba(255,244,218,0.1)] transition-transform duration-300 hover:-translate-y-1.5`}
            >
              {/* Luminous Top Specular Hairline */}
              <div
                className="absolute top-0 inset-x-8 h-[1.5px] bg-gradient-to-r from-transparent via-primary/70 to-transparent z-20 pointer-events-none"
                aria-hidden="true"
              />
              <div>
                <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-[#06080d]">
                  <AppImage
                    src={lens.image}
                    alt={lens.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0d1019] via-black/25 to-transparent" />
                  <span
                    className={`absolute top-3.5 left-3.5 right-3.5 w-fit max-w-[calc(100%-1.75rem)] px-3 py-1 rounded-full text-xs font-bold uppercase tracking-[0.08em] leading-snug shadow-lg ${lens.badgeClass}`}
                  >
                    {lens.badge}
                  </span>
                </div>

                <div className="px-5 sm:px-6 pt-5 sm:pt-6 pb-4">
                  <h3 className="font-display text-xl sm:text-2xl font-semibold text-white mb-1 tracking-tight">
                    {lens.name}
                  </h3>
                  <p className="text-xs font-bold uppercase tracking-[0.08em] sm:tracking-[0.11em] text-primary mb-2.5">
                    {lens.category}
                  </p>
                  <p className="text-sm sm:text-[15px] font-medium text-white leading-snug mb-2.5 lg:min-h-[40px]">
                    {renderFootnoteText(lens.tagline)}
                  </p>
                  <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed mb-4 lg:min-h-[112px]">
                    {renderFootnoteText(lens.summary)}
                  </p>

                  {/* Optical Range Clarity Bars */}
                  <div className="grid grid-cols-3 gap-2.5 mb-5 p-3 rounded-2xl bg-white/[0.035] border border-white/[0.08] shadow-inner">
                    {(
                      [
                        ['Distance', lens.range.distance],
                        ['Computer', lens.range.intermediate],
                        ['Reading', lens.range.near],
                      ] as const
                    ).map(([label, pct]) => (
                      <div key={label} className="text-center">
                        <span className="block text-xs font-bold uppercase tracking-[0.06em] text-slate-200 mb-1">
                          {label}
                        </span>
                        <div
                          role="progressbar"
                          aria-label={`${lens.name} ${label} clarity`}
                          aria-valuenow={pct}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          className="h-1.5 w-full rounded-full bg-white/10 overflow-hidden mb-1"
                        >
                          <div
                            className={`h-full rounded-full ${
                              pct >= 90
                                ? 'bg-gradient-to-r from-emerald-500 to-emerald-300 shadow-[0_0_8px_rgba(52,211,153,0.6)]'
                                : pct >= 75
                                  ? 'bg-gradient-to-r from-sky-500 to-sky-300 shadow-[0_0_8px_rgba(56,189,248,0.6)]'
                                  : 'bg-gradient-to-r from-[#C9A052] to-[#F6E2B3] shadow-[0_0_8px_rgba(197,160,89,0.6)]'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="block text-xs font-semibold text-slate-200">
                          {pct === 100 ? 'Full' : pct >= 75 ? 'Strong' : 'Functional'}
                        </span>
                      </div>
                    ))}
                  </div>

                  <ul className="space-y-2.5">
                    {lens.benefits.map((b) => (
                      <li
                        key={b.label}
                        className="flex items-start gap-2 text-sm sm:text-[15px] text-slate-200 leading-relaxed"
                      >
                        <Icon name="CheckIcon" size={15} className="text-primary shrink-0 mt-0.5" />
                        <span>
                          <strong className="font-semibold text-white">{b.label}</strong>{' '}
                          {renderFootnoteText(b.text)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-auto px-5 sm:px-6 pb-5 sm:pb-6">
                <div className="pt-4 border-t border-white/[0.08]">
                  <Link
                    href={lens.href}
                    onClick={() =>
                      trackEvent({
                        action: 'media_hub_lens_detail_click',
                        category: 'Navigation',
                        label: `Compare Card: ${lens.name}`,
                      })
                    }
                    className="btn-premium-primary group/cta w-full min-h-[52px] rounded-full px-2 py-2 flex items-center justify-between gap-2 text-sm font-extrabold leading-snug whitespace-normal touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#080a11] focus-visible:outline-none"
                  >
                    <span className="w-9 h-9 shrink-0" aria-hidden="true" />
                    <span className="text-center">Evaluate {lens.shortName}</span>
                    <span
                      className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
                      aria-hidden="true"
                    >
                      <Icon
                        name="ArrowRightIcon"
                        size={16}
                        className="transition-transform duration-300 group-hover/cta:translate-x-0.5"
                      />
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* The Marano Eye Care Standard — Included Toric Callout */}
        <div className="mb-10 sm:mb-12 rounded-2xl bg-gradient-to-r from-[#131724] via-[#0c0f18] to-[#131724] border border-primary/40 px-5 py-4 sm:px-6 sm:py-5 shadow-[0_14px_40px_rgba(0,0,0,0.5),inset_0_1px_0_rgba(255,244,218,0.08)] flex flex-col sm:flex-row items-start sm:items-center gap-3.5">
          <span className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/40 flex items-center justify-center shrink-0">
            <Icon name="ShieldCheckIcon" size={18} className="text-primary" />
          </span>
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary mb-0.5">
              The Marano Eye Care Standard
            </p>
            <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed">
              <strong className="font-semibold text-white">Included Astigmatism Correction:</strong>{' '}
              {renderFootnoteText(
                'Over 60% of cataract patients have astigmatism [7]. While most clinics charge extra per eye for Toric optics, we include custom Toric correction with every premium IOL at $0 additional fee.'
              )}
            </p>
          </div>
        </div>

        {/* Scannable 4-Lens Side-by-Side Comparison Matrix */}
        <LensComparisonMatrix />

        {/* Lazy-Loaded Interactive Day & Night Vision Simulator (click-activated to eliminate mid-scroll mount & layout-height jump jank) */}
        <div
          className="rounded-3xl overflow-hidden border border-white/[0.1] bg-[#0a0c13]"
          onMouseEnter={preloadVisionSimulator}
          onTouchStart={preloadVisionSimulator}
        >
          <LazySimulatorGate
            loadOnScroll={false}
            forceActivate={forceSimulatorActivate}
            placeholder={<VisionSimulatorPreviewPlaceholder />}
            render={() => <LensVisionComparisonSection embedded />}
          />
        </div>

        {/* Persistent Conversion CTA Bar Inside Hub */}
        <div className="mt-7 sm:mt-8 rounded-2xl bg-gradient-to-r from-primary/15 via-[#10131e] to-primary/10 border border-primary/35 px-5 py-4 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-[0_12px_36px_rgba(0,0,0,0.45)]">
          <div className="flex items-center gap-3 text-center sm:text-left">
            <span className="hidden sm:flex w-9 h-9 rounded-full bg-primary/20 border border-primary/40 items-center justify-center shrink-0">
              <Icon name="SparklesIcon" size={16} className="text-primary" />
            </span>
            <p className="text-sm sm:text-base font-semibold text-white">
              Not sure which lens fits your eyes?{' '}
              <span className="text-primary">
                Have Dr. Marano or Dr. Raouf map your cornea in 3D.
              </span>
            </p>
          </div>
          <button
            type="button"
            onClick={() => handleBookWithLens(undefined, 'Media Hub Persistent Bar')}
            className="btn-premium-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-5 py-3 bg-primary text-[#000000] rounded-full text-sm font-extrabold text-center leading-snug whitespace-normal sm:whitespace-nowrap min-h-[48px] shrink-0 touch-manipulation shadow-[0_4px_18px_rgba(197,160,89,0.3)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            <span>Reserve Your Evaluation</span>
            <Icon name="ArrowRightIcon" size={15} className="text-black" />
          </button>
        </div>
      </div>
    </section>
  );
}
