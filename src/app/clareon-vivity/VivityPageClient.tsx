'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import VivityPureSeeCallout from '@/components/VivityPureSeeCallout';
import LensContextualLinks from '@/components/seo/LensContextualLinks';
import MedicalReviewBadge from '@/components/seo/MedicalReviewBadge';
import SubpageHeroConversionStrip from '@/components/SubpageHeroConversionStrip';
import { trackEvent } from '@/lib/gtag';
import { updateUrlHash } from '@/lib/tracking-params';
import {
  handleHorizontalTabKeyDown,
  handleSpotlightMouseMove,
  renderFootnoteText,
  smoothScrollToElement,
} from '@/lib/ui';

interface ComparisonMetric {
  title: string;
  vivity: string;
  panoptix: string;
  puresee: string;
}

const comparisonMetrics: ComparisonMetric[] = [
  {
    title: 'Optical Technology',
    vivity: 'X-WAVE™ Non-Diffractive Wavefront Shaping [2]',
    panoptix: 'ENLIGHTEN® NXT Diffractive Trifocal (Concentric Rings) [1, 5]',
    puresee: 'Proprietary Refractive EDOF Surface Zonal Optics [3]',
  },
  {
    title: 'Light Transmission Efficiency',
    vivity:
      '~100% transmitted light utilization (Non-diffractive wavefront shaping, zero light splitting) [2]',
    panoptix:
      '94% light utilization (6% light scatter, or 50% less scatter than original 88% PanOptix) [5]',
    puresee: '~100% transmitted light (Pure refractive focus, zero diffractive loss) [3]',
  },
  {
    title: 'Distance Clarity (Driving, Outdoor)',
    vivity: '20/20 Binocular Crisp Distance Vision [2]',
    panoptix: '20/20 Binocular Crisp Distance Vision [1]',
    puresee: '20/20 Binocular Crisp Distance Vision [3]',
  },
  {
    title: 'Intermediate Clarity (Computer, Dashboard, Cooking)',
    vivity: '20/20 – 20/25 Continuous Extended Focus (Arm’s length) [2]',
    panoptix: 'Dedicated 20/20 Peak at Arm’s-Length Screen Distance (24 in / 60 cm) [1]',
    puresee: '20/20 – 20/25 Continuous Extended Focus [3]',
  },
  {
    title: 'Near Vision (Smartphones, Menus, Books)',
    vivity: 'Functional Near (~20/32–20/40); readers for small fine print [2]',
    panoptix: 'High Glasses Freedom (~20/20–20/25) at Natural Reading Distance (16 in / 40 cm) [1]',
    puresee: 'Functional Near (~20/32–20/40); readers for small fine print [3]',
  },
  {
    title: 'Night Glare & Halos Profile',
    vivity: 'Exceptional night clarity (<2% severe halos in FDA trials) [2]',
    panoptix: 'Mild diffractive rings/halos during neuroadaptation [1]',
    puresee: 'Minimal glare & halo profile [3]',
  },
  {
    title: 'Contrast Sensitivity in Low Light',
    vivity: 'Statistically comparable to standard monofocal control [2]',
    panoptix: 'Slight reduction due to diffractive energy splitting [1]',
    puresee: 'Uncompromised Contrast Sensitivity (no FDA contrast loss warning) [3]',
  },
  {
    title: 'Neuroadaptation Speed',
    vivity: 'Immediate to few days; natural single-wavefront focus [2]',
    panoptix: '2–8 weeks as visual cortex adapts to 3 simultaneous images [1]',
    puresee: 'Immediate to few days; smooth refractive transition [3]',
  },
  {
    title: 'Toric Astigmatism Correction',
    vivity: 'Available (Included with No Extra Charge at Marano Eye Care)',
    panoptix: 'Available (Included with No Extra Charge at Marano Eye Care)',
    puresee: 'Available (Included with No Extra Charge at Marano Eye Care)',
  },
];

const faqs = [
  {
    question: 'How does Clareon Vivity differ from a standard monofocal lens?',
    answer:
      'A standard Medicare-covered monofocal lens focuses at only one fixed distance, leaving dashboards, computers, and phones blurry without glasses [4, 8]. Clareon Vivity stretches incoming light into one continuous corridor, restoring crisp distance, sharp arm’s-length screen vision, and functional near clarity without adding night glare [2].',
  },
  {
    question: 'Why is Clareon Vivity favored by frequent night drivers?',
    answer:
      'Traditional multifocal lenses split light across concentric rings, which can create starbursts around oncoming headlights [1]. Clareon Vivity uses ring-free X-WAVE™ wavefront shaping, delivering exceptional night clarity (<2% severe halos in FDA clinical trials) [2].',
  },
  {
    question: 'Will I still need reading glasses after Clareon Vivity surgery?',
    answer:
      'Most Vivity patients drive, play golf, cook, work on laptops, and check texts completely glasses-free [2]. Because Vivity prioritizes pristine night contrast over extreme close magnification, lightweight readers (+1.25D to +1.50D) are occasionally used for tiny pill labels or prolonged novel reading in low light [2].',
  },
  {
    question: 'How does Vivity compare to the PanOptix Pro trifocal lens?',
    answer:
      'PanOptix Pro uses trifocal optics to maximize glasses-free reading of fine print (16 in / 40 cm), paired with mild temporary headlight rings as your brain adapts [1, 5]. Vivity eliminates diffractive rings altogether, trading tiny-print magnification for crystal-clear night driving comfort [2].',
  },
  {
    question: 'Can Clareon Vivity correct my corneal astigmatism?',
    answer:
      'Yes. Dr. Marano and Dr. Raouf pair the Clareon Vivity Toric II IOL [2] with LENSAR ALLY® 3D laser iris registration for exact-degree alignment [7], and include custom Toric correction at $0 extra upgrade fee.',
  },
  {
    question: 'What does Medicare cover, and what is out of pocket?',
    answer:
      'Medicare Part B and commercial plans cover your core cataract procedure, surgical center, and anesthesia [8]. Your elective premium lens package covers the Clareon Vivity optic and ALWAYS includes both LENSAR ALLY® 3D robotic laser precision [7] and custom Toric astigmatism correction at $0 extra fee. 100% HSA/FSA eligibility, 24-month 0% APR financing (~$170/mo per eye), and a written benefit breakdown are provided upfront.',
  },
  {
    question: 'How fast is recovery after Clareon Vivity laser surgery?',
    answer:
      'The gentle, needle-free procedure takes ~10 minutes under numbing eye drops at Ridgedale Surgery Center in Cedar Knolls. Most patients drive, read screens, and return to everyday routines within 24 to 48 hours.',
  },
];

export default function VivityPageClient() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [selectedDistanceTab, setSelectedDistanceTab] = useState<
    'distance' | 'intermediate' | 'near'
  >('intermediate');

  useEffect(() => {
    trackEvent({
      action: 'lens_guide_view',
      category: 'Lens Guide',
      label: 'clareon_vivity',
    });
  }, []);

  const handleNavClick = (section: string) => {
    trackEvent({
      action: 'vivity_page_nav_click',
      category: 'Engagement',
      label: section,
    });
  };

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
    label: string
  ) => {
    e.preventDefault();
    handleNavClick(label);
    smoothScrollToElement(targetId);
    updateUrlHash(targetId);
  };

  const handleSimulatorTabClick = (tab: 'distance' | 'intermediate' | 'near') => {
    setSelectedDistanceTab(tab);
    trackEvent({
      action: 'vivity_simulator_tab',
      category: 'Engagement',
      label: tab,
    });
  };

  const handleFaqClick = (index: number, question: string) => {
    const isOpening = activeFaq !== index;
    setActiveFaq(isOpening ? index : null);
    if (isOpening) {
      trackEvent({
        action: 'vivity_faq_expand',
        category: 'Engagement',
        label: question.slice(0, 60),
      });
    }
  };

  return (
    <div className="pt-[calc(5.25rem+env(safe-area-inset-top,0px))] sm:pt-[calc(6rem+env(safe-area-inset-top,0px))] lg:pt-24">
      {/* ── Top Breadcrumb & In-Page Navigation ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mb-4 sm:mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 pb-4 border-b border-white/[0.06]">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground"
          >
            <Link
              href="/"
              className="hover:text-primary transition-colors inline-flex items-center gap-1.5 min-h-[44px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none rounded-full px-3.5 py-2 bg-white/[0.04] border border-white/10 touch-manipulation"
            >
              <Icon name="ArrowLeftIcon" size={13} className="shrink-0" />
              <span>All Premium Lens Options</span>
            </Link>
            <span className="text-white/20" aria-hidden="true">
              /
            </span>
            <span className="text-primary font-medium tracking-wide">
              Clareon® Vivity® Clinical Guide
            </span>
          </nav>
          <nav
            aria-label="Section jump links"
            className="flex flex-wrap items-center gap-2 md:gap-2.5 text-xs font-mono font-semibold md:font-medium py-0.5"
          >
            {[
              { id: 'physics', key: 'subnav_physics', label: 'X-WAVE™ Optics' },
              { id: 'outcomes', key: 'subnav_outcomes', label: 'Everyday Vision' },
              { id: 'comparison', key: 'subnav_comparison', label: '3-Way Compare' },
              { id: 'candidates', key: 'subnav_candidates', label: 'Candidacy' },
              { id: 'faq', key: 'subnav_faq', label: 'FAQs' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleAnchorClick(e, item.id, item.key)}
                className="inline-flex items-center min-h-[44px] whitespace-nowrap shrink-0 text-slate-200 md:text-white/75 hover:text-primary transition-colors px-3.5 py-2 md:px-2.5 md:py-1.5 rounded-full md:rounded-lg bg-white/[0.04] md:bg-transparent border border-white/10 md:border-transparent hover:bg-white/[0.06] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* ── HERO SECTION: Clinical Authority & Doppelrand Physical Showcase ── */}
      <section className="relative overflow-hidden pt-6 pb-14 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24 bg-[#080a0e]">
        {/* Signature Vivity Wavefront Emerald & Gold Ambient Aura */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-gradient-to-tr from-emerald-500/[0.07] via-primary/[0.09] to-transparent rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute inset-0 grid-lines-bg opacity-15 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-12 items-start">
            {/* Left Column: Clinical Positioning */}
            <div className="lg:col-span-7 flex flex-col items-start min-w-0">
              <div className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-2xl sm:rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] mb-4 shadow-[0_0_20px_rgba(16,185,129,0.15)] max-w-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-words">
                  Alcon X-WAVE™ Wavefront Shaping · FDA Approved
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-normal sm:font-medium text-foreground leading-[1.12] mb-4 tracking-tight">
                Clareon<sup className="text-[0.38em] align-super font-normal opacity-80">®</sup>{' '}
                Vivity<sup className="text-[0.38em] align-super font-normal opacity-80">®</sup> IOL:{' '}
                <span className="font-semibold text-gradient-primary block mt-1">
                  Continuous Vision with Optimal Night Clarity
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-100 leading-[1.65] mb-6 max-w-2xl font-normal">
                {renderFootnoteText(
                  'Built for active adults and frequent night drivers. America’s #1 implanted EDOF lens shapes incoming light without diffractive rings, delivering effortless clarity from highway signs to dashboards and laptops with minimal night glare [2]. Custom Vivity Toric astigmatism correction is included at $0 extra.'
                )}
              </p>

              {/* 4 Clinical Benefit Badges (Double-Bezel Micro-Architecture) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-6 max-w-xl">
                <div className="p-1 rounded-2xl bg-white/[0.02] border border-white/[0.08] shadow-sm">
                  <div className="p-3 rounded-[calc(1rem-2px)] bg-black/40 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5 text-emerald-400">
                      <Icon name="ShieldCheckIcon" size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">
                        Monofocal Glare Profile
                      </p>
                      <p className="text-xs text-muted-foreground leading-tight mt-0.5">
                        {renderFootnoteText('<2% severe halos (FDA PMA) [2]')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-1 rounded-2xl bg-white/[0.02] border border-white/[0.08] shadow-sm">
                  <div className="p-3 rounded-[calc(1rem-2px)] bg-black/40 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5 text-primary">
                      <Icon name="ComputerDesktopIcon" size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">
                        20/20 Intermediate Acuity
                      </p>
                      <p className="text-xs text-muted-foreground leading-tight mt-0.5">
                        {renderFootnoteText('Dash, laptops & tablets (26 in) [2]')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-1 rounded-2xl bg-white/[0.02] border border-white/[0.08] shadow-sm">
                  <div className="p-3 rounded-[calc(1rem-2px)] bg-black/40 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5 text-primary">
                      <Icon name="SparklesIcon" size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">
                        Toric Astigmatism Included
                      </p>
                      <p className="text-xs text-muted-foreground leading-tight mt-0.5">
                        $0 extra fee on premium IOLs
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-1 rounded-2xl bg-white/[0.02] border border-white/[0.08] shadow-sm">
                  <div className="p-3 rounded-[calc(1rem-2px)] bg-black/40 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5 text-primary">
                      <Icon name="ClockIcon" size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">
                        10-Minute Procedure
                      </p>
                      <p className="text-xs text-muted-foreground leading-tight mt-0.5">
                        Zero needles, numbing drops only
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons (Button-in-Button Island Architecture) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
                <Link
                  href="#consultation"
                  onClick={(e) => {
                    handleNavClick('hero_book_cta');
                    window.dispatchEvent(new CustomEvent('select-lens', { detail: 'vivity' }));
                    try {
                      sessionStorage.setItem('preselect-lens', 'vivity');
                    } catch {
                      // Ignore storage write issues
                    }
                    const bookingEl =
                      document.getElementById('booking') || document.getElementById('consultation');
                    if (bookingEl) {
                      e.preventDefault();
                      smoothScrollToElement(bookingEl.id);
                      updateUrlHash(bookingEl.id);
                    } else {
                      try {
                        sessionStorage.setItem('pending-scroll-hash', 'booking');
                      } catch {
                        // Ignore storage write issues
                      }
                    }
                  }}
                  className="group relative inline-flex items-center justify-between sm:justify-center rounded-full btn-premium-primary px-7 py-3.5 text-sm font-bold text-black transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Book Your Vivity Consult</span>
                  <div className="ml-3.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/10 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-0.5">
                    <Icon name="ArrowRightIcon" size={14} className="text-black" />
                  </div>
                </Link>
                <a
                  href="#comparison"
                  onClick={(e) => handleAnchorClick(e, 'comparison', 'hero_compare_jump')}
                  className="group inline-flex items-center justify-between sm:justify-center rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm font-bold text-white transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 hover:bg-white/[0.08] hover:border-primary/40 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <span>Compare with PanOptix &amp; PureSee</span>
                  <div className="ml-3 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-1">
                    <Icon name="ArrowDownIcon" size={14} />
                  </div>
                </a>
              </div>

              <div className="mt-5">
                <MedicalReviewBadge compact />
              </div>

              <SubpageHeroConversionStrip lensName="Clareon Vivity" />
            </div>

            {/* Right Column: Double-Bezel Hardware Showcase */}
            <div className="lg:col-span-5 flex justify-center lg:pt-6">
              <div className="relative w-full max-w-[390px] sm:max-w-[440px] aspect-square rounded-[40px] bg-white/[0.03] p-2.5 ring-1 ring-white/10 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)] overflow-hidden group">
                <div className="w-full h-full rounded-[calc(40px-10px)] bg-[#07080b] border border-white/[0.08] relative overflow-hidden flex items-center justify-center">
                  <AppImage
                    src="/assets/images/vivity_iol_real.jpg"
                    alt="Clareon Vivity IOL with X-WAVE optical plateau and STABLEFORCE haptics"
                    fill
                    priority={true}
                    sizes="(max-width: 640px) 90vw, 440px"
                    className="object-cover relative z-10 scale-100 group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />

                  {/* Optical Feature Floating Glass Pills */}
                  <div className="absolute top-5 left-5 z-20 px-3.5 py-1.5 rounded-full bg-black/80 border border-emerald-500/40 backdrop-blur-xl text-xs font-mono font-bold text-emerald-400 tracking-widest uppercase shadow-lg">
                    Non-Diffractive Plateau
                  </div>
                  <div className="absolute bottom-5 right-5 z-20 px-3.5 py-1.5 rounded-full bg-black/80 border border-white/20 backdrop-blur-xl text-xs font-mono font-medium text-white/90 tracking-widest uppercase shadow-lg">
                    STABLEFORCE® Haptics
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 1: THE OPTICAL PHYSICS OF X-WAVE™ WAVEFRONT SHAPING ── */}
      <section
        id="physics"
        className="py-20 sm:py-28 lg:py-32 relative overflow-hidden bg-[#06070a] scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="absolute inset-0 dot-grid-bg opacity-25 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-gradient-to-tr from-emerald-500/[0.04] to-primary/[0.06] rounded-full blur-[170px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-semibold uppercase tracking-[0.25em] mb-4">
              Optical Physics &amp; Bio-Engineering
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
              How X-WAVE™ Eliminates Diffractive Glare Rings
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              {renderFootnoteText(
                'Traditional multifocal lenses split incoming light into multiple distinct focal points using sharp microscopic concentric rings. This light-splitting creates visual disturbances like halos and starbursts around light sources. Vivity replaces rings with a continuous wavefront transition [2].'
              )}
            </p>
          </div>

          {/* 3 Physics Pillars Grid (Doppelrand Nested Architecture) */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {/* Pillar 1 */}
            <div
              onMouseMove={handleSpotlightMouseMove}
              className="pointer-sheen-card p-1.5 rounded-[2rem] bg-white/[0.02] border border-white/[0.08] shadow-lg group hover:border-emerald-500/30 transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-500"
            >
              <div className="h-full rounded-[calc(2rem-6px)] bg-[#0c0e14] p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 text-emerald-400">
                  <Icon name="EyeIcon" size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    1. Wavefront Plateau (No Rings)
                  </h3>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] font-normal">
                    {renderFootnoteText(
                      'A microscopic surface contour gently stretches incoming light into one continuous range of focus, bridging distance and arm’s-length vision without splitting light into harsh rings [2].'
                    )}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/[0.06] text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Continuous Light Channel
                </div>
              </div>
            </div>

            {/* Pillar 2 */}
            <div
              onMouseMove={handleSpotlightMouseMove}
              className="pointer-sheen-card p-1.5 rounded-[2rem] bg-white/[0.02] border border-white/[0.08] shadow-lg group hover:border-primary/30 transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-500"
            >
              <div className="h-full rounded-[calc(2rem-6px)] bg-[#0c0e14] p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 text-primary">
                  <Icon name="BoltIcon" size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    2. Arm’s-Length Screen Focus
                  </h3>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] font-normal">
                    {renderFootnoteText(
                      'A second smooth curvature transition gently extends sharp focus across arm’s-length computer, dashboard, and kitchen distances (26 inches / 66 cm), without sacrificing crisp distance vision [2].'
                    )}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/[0.06] text-xs font-mono font-bold text-primary uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Zero Diffractive Light Splitting
                </div>
              </div>
            </div>

            {/* Pillar 3 */}
            <div
              onMouseMove={handleSpotlightMouseMove}
              className="pointer-sheen-card p-1.5 rounded-[2rem] bg-white/[0.02] border border-white/[0.08] shadow-lg group hover:border-primary/30 transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-500"
            >
              <div className="h-full rounded-[calc(2rem-6px)] bg-[#0c0e14] p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 text-primary">
                  <Icon name="SparklesIcon" size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    3. Clareon® Lifelong Optical Polymer
                  </h3>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] font-normal">
                    {renderFootnoteText(
                      'Manufactured from Alcon’s purest hydrophobic acrylic polymer. Tested to yield a 0.0 glistening grade for permanent optical clarity that never degrades over your lifetime [6].'
                    )}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/[0.06] text-xs font-mono font-bold text-primary uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Zero Glistening Grade
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: DEFOCUS CURVE & VISUAL ACUITY RANGE (Double-Bezel Lab Viewport) ── */}
      <section
        id="outcomes"
        className="py-20 sm:py-28 lg:py-32 relative overflow-hidden bg-[#090a0d] scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_50%,rgba(197,160,89,0.06)_0%,transparent_70%)] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-semibold uppercase tracking-[0.25em] mb-4">
              Defocus Curve &amp; Daily Vision
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
              Your Everyday Range of Vision with Vivity
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              The clinical defocus curve shows how clearly you see across various distances. Explore
              how Clareon Vivity performs across your active day.
            </p>
          </div>

          {/* Interactive Distance Simulator Tabs (Doppelrand Lab Apparatus) */}
          <div className="max-w-4xl mx-auto p-2 rounded-[2.5rem] bg-white/[0.02] border border-white/[0.08] shadow-2xl">
            <div className="rounded-[calc(2.5rem-8px)] bg-[#07090d] p-6 sm:p-10 border border-white/[0.04]">
              <div
                role="tablist"
                aria-label="Visual acuity by distance"
                className="grid grid-cols-3 md:flex items-stretch md:items-center justify-center gap-1 md:gap-2 mb-8 sm:mb-10 p-1.5 rounded-2xl md:rounded-full bg-black/60 border border-white/10 max-w-2xl mx-auto"
              >
                <button
                  type="button"
                  id="vivity-tab-distance"
                  role="tab"
                  aria-selected={selectedDistanceTab === 'distance'}
                  aria-controls="vivity-panel-distance"
                  tabIndex={selectedDistanceTab === 'distance' ? 0 : -1}
                  onKeyDown={(e) =>
                    handleHorizontalTabKeyDown(
                      e,
                      0,
                      3,
                      (nextIdx) =>
                        handleSimulatorTabClick(
                          (['distance', 'intermediate', 'near'] as const)[nextIdx]
                        ),
                      (i) => `vivity-tab-${(['distance', 'intermediate', 'near'] as const)[i]}`
                    )
                  }
                  onClick={() => handleSimulatorTabClick('distance')}
                  className={`md:flex-1 min-h-[48px] py-2.5 md:py-3 px-2 md:px-4 rounded-xl md:rounded-full text-xs font-mono font-bold uppercase tracking-wide md:tracking-wider whitespace-nowrap transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 touch-manipulation active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                    selectedDistanceTab === 'distance'
                      ? 'btn-premium-primary text-black'
                      : 'text-slate-200 hover:text-foreground hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="md:hidden">Distance</span>
                  <span className="hidden md:inline">1. Distance (20 ft+)</span>
                </button>
                <button
                  type="button"
                  id="vivity-tab-intermediate"
                  role="tab"
                  aria-selected={selectedDistanceTab === 'intermediate'}
                  aria-controls="vivity-panel-intermediate"
                  tabIndex={selectedDistanceTab === 'intermediate' ? 0 : -1}
                  onKeyDown={(e) =>
                    handleHorizontalTabKeyDown(
                      e,
                      1,
                      3,
                      (nextIdx) =>
                        handleSimulatorTabClick(
                          (['distance', 'intermediate', 'near'] as const)[nextIdx]
                        ),
                      (i) => `vivity-tab-${(['distance', 'intermediate', 'near'] as const)[i]}`
                    )
                  }
                  onClick={() => handleSimulatorTabClick('intermediate')}
                  className={`md:flex-1 min-h-[48px] py-2.5 md:py-3 px-2 md:px-4 rounded-xl md:rounded-full text-xs font-mono font-bold uppercase tracking-wide md:tracking-wider whitespace-nowrap transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 touch-manipulation active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                    selectedDistanceTab === 'intermediate'
                      ? 'btn-premium-primary text-black'
                      : 'text-slate-200 hover:text-foreground hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="md:hidden">Screens</span>
                  <span className="hidden md:inline">2. Screens (26&quot; / 66 cm)</span>
                </button>
                <button
                  type="button"
                  id="vivity-tab-near"
                  role="tab"
                  aria-selected={selectedDistanceTab === 'near'}
                  aria-controls="vivity-panel-near"
                  tabIndex={selectedDistanceTab === 'near' ? 0 : -1}
                  onKeyDown={(e) =>
                    handleHorizontalTabKeyDown(
                      e,
                      2,
                      3,
                      (nextIdx) =>
                        handleSimulatorTabClick(
                          (['distance', 'intermediate', 'near'] as const)[nextIdx]
                        ),
                      (i) => `vivity-tab-${(['distance', 'intermediate', 'near'] as const)[i]}`
                    )
                  }
                  onClick={() => handleSimulatorTabClick('near')}
                  className={`md:flex-1 min-h-[48px] py-2.5 md:py-3 px-2 md:px-4 rounded-xl md:rounded-full text-xs font-mono font-bold uppercase tracking-wide md:tracking-wider whitespace-nowrap transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 touch-manipulation active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                    selectedDistanceTab === 'near'
                      ? 'btn-premium-primary text-black'
                      : 'text-slate-200 hover:text-foreground hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="md:hidden">Reading</span>
                  <span className="hidden md:inline">3. Reading (16&quot; / 40 cm)</span>
                </button>
              </div>

              {/* Active Distance Detail */}
              {selectedDistanceTab === 'distance' && (
                <div
                  id="vivity-panel-distance"
                  role="tabpanel"
                  aria-labelledby="vivity-tab-distance"
                  className="grid md:grid-cols-2 gap-8 items-center animate-fade-in"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider mb-4">
                      Visual Acuity: 20/20 Crisp
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-foreground mb-4">
                      Distance Vision: Driving, Golf &amp; Outdoors
                    </h3>
                    <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base mb-6 font-normal">
                      {renderFootnoteText(
                        'In FDA trials, binocular uncorrected distance visual acuity with Clareon Vivity matched standard monofocal lenses (20/20 or better) [2]. Road signs, street navigation, movies, and golf ball trajectory remain crisp and sharp.'
                      )}
                    </p>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-foreground/90 font-medium">
                      <li className="flex items-center gap-2.5">
                        <Icon
                          name="CheckCircleIcon"
                          size={16}
                          className="text-emerald-400 shrink-0"
                        />
                        <span>Clear highway road signs, traffic, and open-road driving</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Icon
                          name="CheckCircleIcon"
                          size={16}
                          className="text-emerald-400 shrink-0"
                        />
                        <span>Sports, tennis, golf ball tracking, and outdoor panoramas</span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                    <AppImage
                      src="/assets/images/day_driving_pro.jpg"
                      alt="Clareon Vivity daytime clear distance highway driving simulation"
                      fill
                      sizes="(max-width: 768px) 92vw, 560px"
                      className="object-cover"
                    />
                    <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-emerald-400 border border-white/10">
                      Distance: 20/20 Clarity
                    </div>
                  </div>
                </div>
              )}

              {selectedDistanceTab === 'intermediate' && (
                <div
                  id="vivity-panel-intermediate"
                  role="tabpanel"
                  aria-labelledby="vivity-tab-intermediate"
                  className="grid md:grid-cols-2 gap-8 items-center animate-fade-in"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-mono font-bold uppercase tracking-wider mb-4">
                      Visual Acuity: 20/20 to 20/25
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-foreground mb-4">
                      Intermediate: Computers, Dashboards &amp; Cooking
                    </h3>
                    <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base mb-6 font-normal">
                      {renderFootnoteText(
                        'This is Vivity’s greatest everyday strength. While monofocal patients must reach for glasses to see their car speedometer, laptop, or grocery prices, Vivity maintains continuous focus across the entire arm’s-length corridor [2].'
                      )}
                    </p>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-foreground/90 font-medium">
                      <li className="flex items-center gap-2.5">
                        <Icon name="CheckCircleIcon" size={16} className="text-primary shrink-0" />
                        <span>
                          Full workday on computer monitors and laptops without eye strain
                        </span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Icon name="CheckCircleIcon" size={16} className="text-primary shrink-0" />
                        <span>
                          GPS navigation, car speedometer, grocery shopping &amp; food prep
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                    <AppImage
                      src="/assets/images/sharp_day_intermediate_pro.jpg"
                      alt="Clareon Vivity daytime intermediate workspace and dashboard simulation"
                      fill
                      sizes="(max-width: 768px) 92vw, 560px"
                      className="object-cover"
                    />
                    <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-primary border border-white/10">
                      Intermediate: Screens &amp; Dashboard
                    </div>
                  </div>
                </div>
              )}

              {selectedDistanceTab === 'near' && (
                <div
                  id="vivity-panel-near"
                  role="tabpanel"
                  aria-labelledby="vivity-tab-near"
                  className="grid md:grid-cols-2 gap-8 items-center animate-fade-in"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-400 text-xs font-mono font-bold uppercase tracking-wider mb-4">
                      Visual Acuity: ~20/32 to 20/40 (Functional Near)
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-foreground mb-4">
                      Near Vision: Smartphones, Menus &amp; Daily Tasks
                    </h3>
                    <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base mb-6 font-normal">
                      {renderFootnoteText(
                        'Vivity provides reliable functional near vision (~20/32–20/40) for quick glances at your phone, checking texts, reading menus, and signing receipts [2]. For prolonged reading of small book font in low light, lightweight readers remain a helpful companion.'
                      )}
                    </p>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-foreground/90 font-medium">
                      <li className="flex items-center gap-2.5">
                        <Icon name="CheckCircleIcon" size={16} className="text-primary shrink-0" />
                        <span>
                          Casual smartphone use, texting, and smartwatches without glasses
                        </span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Icon
                          name="InformationCircleIcon"
                          size={16}
                          className="text-muted-foreground shrink-0"
                        />
                        <span>
                          Optional +1.25 to +1.50D readers for fine medicine print or paperback
                          books
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                    <AppImage
                      src="/assets/images/vivity_day_near_pro.jpg"
                      alt="Clareon Vivity daytime near reading smartphone and menu clarity"
                      fill
                      sizes="(max-width: 768px) 92vw, 560px"
                      className="object-cover"
                    />
                    <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-amber-400 border border-white/10">
                      Near: Smartphone &amp; Menus
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 3: 3-WAY HEAD-TO-HEAD COMPARISON (VIVITY vs PANOPTIX vs PURESEE) ── */}
      <section
        id="comparison"
        className="py-20 sm:py-28 lg:py-32 relative overflow-hidden bg-[#0c0e14] scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(197,160,89,0.06)_0%,transparent_70%)] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-semibold uppercase tracking-[0.25em] mb-4">
              Head-to-Head Comparison
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
              Clareon Vivity vs. PanOptix Pro vs. TECNIS PureSee
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              Every eye is unique. Dr. Matthew Marano Jr. and Dr. Sherief Raouf offer all three
              premier FDA-approved advanced optics so you receive the exact lens engineered for your
              visual priorities.
            </p>
          </div>

          {/* 3 Summary Cards (Doppelrand Architecture with Spotlight Column) */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-14 pt-4">
            {/* Vivity Card (Featured Spotlight) */}
            <div className="p-1.5 rounded-[2rem] bg-gradient-to-b from-primary/30 via-primary/10 to-transparent border border-primary/40 shadow-[0_0_50px_rgba(197,160,89,0.18)] relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full bg-primary text-[#060709] text-xs font-mono font-bold uppercase tracking-widest whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
                Non-Diffractive Leader
              </div>
              <div className="h-full rounded-[calc(2rem-6px)] bg-[#090b10] p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div>
                  <h3 className="text-xl font-bold text-primary mt-2 mb-1">Clareon® Vivity®</h3>
                  <p className="text-xs font-semibold text-white/80 uppercase tracking-wider mb-4">
                    Extended Depth of Focus (EDOF)
                  </p>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] mb-6 font-normal">
                    Best for active drivers, computer professionals, and patients sensitive to
                    glare. Stretches light smoothly without diffractive rings.
                  </p>
                </div>
                <div className="space-y-2 pt-4 border-t border-white/[0.08] text-xs">
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Night Glare Profile:</span>
                    <span className="font-bold text-emerald-400 font-mono">
                      {renderFootnoteText('Minimal glare (<2%) [2]')}
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Intermediate Focus:</span>
                    <span className="font-bold text-primary font-mono">
                      {renderFootnoteText('20/20 to 20/25 [2]')}
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Fine Print Readers:</span>
                    <span className="font-medium text-white/80 font-mono">
                      Occasional fine print
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* PanOptix Card */}
            <div className="p-1.5 rounded-[2rem] bg-white/[0.02] border border-[#8b5cf6]/30 shadow-lg relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full bg-[#c4b5fd] text-[#090714] text-xs font-mono font-bold uppercase tracking-widest whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
                Full Trifocal Range
              </div>
              <div className="h-full rounded-[calc(2rem-6px)] bg-[#0c0e16] p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div>
                  <h3 className="text-xl font-bold text-[#c4b5fd] mt-2 mb-1">PanOptix® Pro</h3>
                  <p className="text-xs font-semibold text-white/80 uppercase tracking-wider mb-4">
                    Trifocal Diffractive IOL
                  </p>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] mb-6 font-normal">
                    Best for patients who want maximum near reading independence for books and fine
                    print, and are comfortable with minor night halos.
                  </p>
                </div>
                <div className="space-y-2 pt-4 border-t border-white/[0.08] text-xs">
                  <div className="flex justify-between gap-2 py-1">
                    <span className="text-muted-foreground">Night Glare Profile:</span>
                    <span className="font-bold text-amber-400 font-mono text-right">
                      {renderFootnoteText('Mild rings (adapts) [1]')}
                    </span>
                  </div>
                  <div className="flex justify-between gap-2 py-1">
                    <span className="text-muted-foreground">Near Reading Focus:</span>
                    <span className="font-bold text-[#c4b5fd] font-mono text-right">
                      {renderFootnoteText('20/20 (16" / 40 cm) [1]')}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3 py-1">
                    <span className="text-muted-foreground shrink-0">Spectacle Freedom:</span>
                    <span className="font-bold text-emerald-400 font-mono text-right">
                      {renderFootnoteText('91.6% Complete Glasses Freedom (Meta-analysis) [1]')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* PureSee Card */}
            <div className="p-1.5 rounded-[2rem] bg-white/[0.02] border border-[#00a3ff]/30 shadow-lg relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full bg-[#38bdf8] text-[#04080e] text-xs font-mono font-bold uppercase tracking-widest whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
                Latest EDOF
              </div>
              <div className="h-full rounded-[calc(2rem-6px)] bg-[#0c0e16] p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div>
                  <h3 className="text-xl font-bold text-[#7dd3fc] mt-2 mb-1">TECNIS PureSee™</h3>
                  <p className="text-xs font-semibold text-white/80 uppercase tracking-wider mb-4">
                    Latest Refractive Extended Depth
                  </p>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] mb-6 font-normal">
                    {renderFootnoteText(
                      'Best for patients seeking Johnson & Johnson’s next-generation purely refractive EDOF lens, offering uncompromised contrast sensitivity (no FDA contrast loss warning) and crisp night clarity [3].'
                    )}
                  </p>
                </div>
                <div className="space-y-2 pt-4 border-t border-white/[0.08] text-xs">
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Night Glare Profile:</span>
                    <span className="font-bold text-emerald-400 font-mono">
                      {renderFootnoteText('Minimal glare [3]')}
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Contrast Sensitivity:</span>
                    <span className="font-bold text-[#7dd3fc] font-mono">
                      {renderFootnoteText('No FDA warning [3]')}
                    </span>
                  </div>
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Fine Print Readers:</span>
                    <span className="font-medium text-white/80 font-mono">
                      Occasional fine print
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Mobile Zero-Overflow Parameter Comparison Cards */}
          <div className="md:hidden space-y-3.5">
            {comparisonMetrics.map((row, idx) => (
              <div
                key={`m-comp-${idx}`}
                className="rounded-2xl border border-white/10 bg-[#07090d] p-4 space-y-2.5 shadow-lg"
              >
                <h4 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/[0.08] pb-2">
                  {renderFootnoteText(row.title)}
                </h4>
                <div className="space-y-2 text-xs">
                  <div className="rounded-xl bg-primary/[0.09] border border-primary/35 p-2.5">
                    <span className="block text-xs font-mono font-bold uppercase tracking-wider text-primary mb-0.5">
                      Clareon® Vivity®
                    </span>
                    <span className="text-white font-medium leading-snug block">
                      {renderFootnoteText(row.vivity)}
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/[0.025] border border-white/[0.07] p-2.5">
                    <span className="block text-xs font-mono font-bold uppercase tracking-wider text-[#ddd6fe] mb-0.5">
                      PanOptix® Pro
                    </span>
                    <span className="text-slate-200 leading-snug block">
                      {renderFootnoteText(row.panoptix)}
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/[0.025] border border-white/[0.07] p-2.5">
                    <span className="block text-xs font-mono font-bold uppercase tracking-wider text-[#bae6fd] mb-0.5">
                      TECNIS PureSee™
                    </span>
                    <span className="text-slate-200 leading-snug block">
                      {renderFootnoteText(row.puresee)}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Full Side-by-Side Specifications Matrix Table (Luxury Glass Container) */}
          <div className="hidden md:block w-full overflow-x-auto rounded-[2rem] border border-white/10 bg-[#07090d] backdrop-blur-xl shadow-2xl p-1">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <caption className="sr-only">
                Clinical comparison of Clareon Vivity, PanOptix Pro, and TECNIS PureSee intraocular
                lenses
              </caption>
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th
                    scope="col"
                    className="p-5 text-xs font-mono font-bold uppercase tracking-wider text-muted-foreground w-1/4"
                  >
                    Comparison Parameter
                  </th>
                  <th
                    scope="col"
                    className="p-5 text-xs font-mono font-bold uppercase tracking-wider text-primary w-1/4 bg-primary/[0.08] border-x border-primary/30"
                  >
                    Clareon® Vivity®
                  </th>
                  <th
                    scope="col"
                    className="p-5 text-xs font-mono font-bold uppercase tracking-wider text-[#c4b5fd] w-1/4"
                  >
                    PanOptix® Pro
                  </th>
                  <th
                    scope="col"
                    className="p-5 text-xs font-mono font-bold uppercase tracking-wider text-[#7dd3fc] w-1/4"
                  >
                    TECNIS PureSee™
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {comparisonMetrics.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <th scope="row" className="p-5 font-semibold text-white/95">
                      {renderFootnoteText(row.title)}
                    </th>
                    <td className="p-5 text-primary font-medium bg-primary/[0.03] border-x border-primary/20 font-mono text-xs sm:text-[13px]">
                      {renderFootnoteText(row.vivity)}
                    </td>
                    <td className="p-5 text-slate-100 font-normal text-sm sm:text-[13px]">
                      {renderFootnoteText(row.panoptix)}
                    </td>
                    <td className="p-5 text-slate-100 font-normal text-sm sm:text-[13px]">
                      {renderFootnoteText(row.puresee)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <VivityPureSeeCallout />
          <LensContextualLinks lensName="Clareon Vivity" />
        </div>
      </section>

      {/* ── SECTION 4: CANDIDATE PROFILES & LIFESTYLE SUITABILITY (Double-Bezel Dual Cards) ── */}
      <section
        id="candidates"
        className="py-20 sm:py-28 lg:py-32 relative overflow-hidden bg-[#08090d] scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-semibold uppercase tracking-[0.25em] mb-4">
              Patient Matching
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
              Is Clareon Vivity the Right Choice for You?
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              Dr. Matthew Marano Jr. and Dr. Sherief Raouf evaluate each patient’s corneal
              topography, lifestyle habits, and visual expectations before recommending an
              intraocular lens.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
            {/* Left: When Vivity is Ideal */}
            <div className="p-1.5 rounded-[2rem] bg-emerald-500/[0.04] border border-emerald-500/30 shadow-xl">
              <div className="h-full rounded-[calc(2rem-6px)] bg-[#070d0b] p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3.5 mb-8">
                    <div className="w-11 h-11 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 text-emerald-400">
                      <Icon name="CheckCircleIcon" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">
                        You Are an Ideal Vivity Candidate If:
                      </h3>
                      <p className="text-xs text-emerald-400/90 font-mono uppercase tracking-wider">
                        High satisfaction match profile
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-4 text-sm sm:text-[15px] text-slate-100 font-normal leading-relaxed">
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">Frequent Night Driver:</strong>{' '}
                        You regularly drive on highways like Route 24, I-80, or the Parkway and
                        cannot tolerate distracting glare rings.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">
                          Computer &amp; Office Professional:
                        </strong>{' '}
                        You spend hours on laptops, desktop screens, Zoom calls, and tablets.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">
                          Active Outdoor Lifestyle:
                        </strong>{' '}
                        You play golf, tennis, hike, or travel and value continuous visual freedom.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">
                          Mild Corneal or Retinal Nuances:
                        </strong>{' '}
                        Patients with mild dry eye or early maculopathy where diffractive lenses are
                        not recommended often qualify for Vivity.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right: When Another Lens is Better */}
            <div className="p-1.5 rounded-[2rem] bg-white/[0.02] border border-white/[0.08] shadow-xl">
              <div className="h-full rounded-[calc(2rem-6px)] bg-[#0a0c10] p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3.5 mb-8">
                    <div className="w-11 h-11 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 text-primary">
                      <Icon name="InformationCircleIcon" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">
                        When Our Surgeons Suggest Alternatives:
                      </h3>
                      <p className="text-xs text-primary/90 font-mono uppercase tracking-wider">
                        Alternative clinical considerations
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-4 text-sm sm:text-[15px] text-slate-100 font-normal leading-relaxed">
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">
                          Need 100% Near Independence:
                        </strong>{' '}
                        {renderFootnoteText(
                          'If your highest priority is reading fine novels in bed without ever touching reading glasses, Clareon PanOptix Pro is typically preferred [1].'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">
                          Interested in Refractive EDOF:
                        </strong>{' '}
                        {renderFootnoteText(
                          'Patients wanting Johnson & Johnson’s newest refractive zonal optics can evaluate the TECNIS PureSee [3].'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">
                          Significant Retinal Disease:
                        </strong>{' '}
                        Patients with advanced macular degeneration or diabetic retinopathy will be
                        guided toward a standard monofocal lens for maximum safety.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 5: ASTIGMATISM & TORIC CORRECTION WITH LENSAR ALLY ── */}
      <section className="py-20 sm:py-28 lg:py-32 relative overflow-hidden bg-[#0a0c12]">
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-semibold uppercase tracking-[0.25em] mb-4">
                Precision Astigmatism Alignment
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
                Clareon<sup>®</sup> Vivity<sup>®</sup> Toric +{' '}
                <span className="font-semibold text-gradient-primary">
                  LENSAR ALLY<sup>®</sup> Laser
                </span>
              </h2>
              <p className="text-base text-slate-100 leading-[1.7] mb-8 font-normal max-w-xl">
                {renderFootnoteText(
                  'Corneal astigmatism scatters incoming light and softens even the finest optic if left unaddressed. Dr. Marano and Dr. Raouf pair the Clareon Vivity Toric IOL [2] with the LENSAR ALLY® Femtosecond Laser to create micro-precise arcuate incisions and align the lens along your eye’s exact steep axis [7].'
                )}
              </p>
              <div className="p-1 rounded-2xl bg-gradient-to-r from-primary/30 to-transparent border border-primary/30 shadow-lg mb-4 max-w-xl">
                <div className="p-4 rounded-[calc(1rem-2px)] bg-[#0a0c12] flex items-center gap-3.5">
                  <Icon name="SparklesIcon" size={24} className="text-primary shrink-0" />
                  <p className="text-sm font-medium text-white leading-relaxed">
                    <strong className="text-primary font-bold">
                      Laser &amp; Astigmatism Included ($0 Extra):
                    </strong>{' '}
                    {renderFootnoteText(
                      'Every Clareon® Vivity® package includes both the LENSAR ALLY® 3D robotic laser and custom Toric astigmatism correction (over 60% of patients qualify) [7] at $0 additional fee.'
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="p-1.5 rounded-[1.75rem] bg-white/[0.02] border border-white/10 shadow-lg">
                <div className="p-5 rounded-[calc(1.75rem-6px)] bg-[#07090d] flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 text-primary font-mono font-bold text-sm">
                    3D
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1">
                      3D Corneal &amp; Rotation Mapping
                    </h3>
                    <p className="text-sm text-slate-200 leading-relaxed font-normal">
                      Automated iris tracking accounts for natural eye rotation when you lie flat so
                      astigmatism correction aligns to the exact degree.
                    </p>
                  </div>
                </div>
              </div>

              <div className="p-1.5 rounded-[1.75rem] bg-white/[0.02] border border-white/10 shadow-lg">
                <div className="p-5 rounded-[calc(1.75rem-6px)] bg-[#07090d] flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 text-emerald-400">
                    <Icon name="ShieldCheckIcon" size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1">
                      Zero-Needle Topical Anesthesia
                    </h3>
                    <p className="text-sm text-slate-200 leading-relaxed font-normal">
                      Gentle numbing eye drops make the 10-minute outpatient procedure completely
                      comfortable without needle injections.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 6: FREQUENTLY ASKED QUESTIONS (Double-Bezel Accordions) ── */}
      <section
        id="faq"
        className="py-20 sm:py-28 lg:py-32 relative overflow-hidden bg-[#07080c] scroll-mt-24 sm:scroll-mt-28"
      >
        <span id="faqs" className="sr-only top-0 left-0" aria-hidden="true" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-semibold uppercase tracking-[0.25em] mb-4">
              Clinical Questions Answered
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-5 tracking-tight">
              Frequently Asked Questions About Clareon Vivity
            </h2>
            <p className="text-slate-100 text-[15.5px] sm:text-base max-w-xl mx-auto leading-[1.7] font-normal">
              Clear, transparent clinical guidance from Board-Certified Surgeons Matthew Marano Jr.,
              MD &amp; Sherief Raouf, MD.
            </p>
          </div>

          <div className="space-y-4">
            {faqs.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={index}
                  className="p-1 rounded-[1.75rem] bg-white/[0.02] border border-white/[0.08] transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 shadow-md"
                >
                  <div className="rounded-[calc(1.75rem-4px)] bg-[#090b10] overflow-hidden">
                    <button
                      type="button"
                      id={`vivity-faq-button-${index}`}
                      aria-controls={`vivity-faq-answer-${index}`}
                      onClick={() => handleFaqClick(index, faq.question)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="text-base sm:text-lg font-medium text-foreground">
                        {faq.question}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full border border-white/10 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? 'rotate-180 bg-primary text-black font-bold border-primary'
                            : 'text-muted-foreground bg-white/[0.03]'
                        }`}
                      >
                        <Icon name="ChevronDownIcon" size={14} />
                      </div>
                    </button>

                    <div
                      id={`vivity-faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`vivity-faq-button-${index}`}
                      aria-hidden={!isOpen}
                      className={`grid transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100 visible'
                          : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-[15.5px] sm:text-base text-slate-100 leading-[1.7] border-t border-white/[0.05] pt-4 font-normal">
                          {renderFootnoteText(faq.answer)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
