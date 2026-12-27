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
  puresee: string;
  vivity: string;
  panoptix: string;
}

const comparisonMetrics: ComparisonMetric[] = [
  {
    title: 'Optical Design',
    puresee: 'Proprietary Refractive EDOF Surface Zonal Optics [3]',
    vivity: 'X-WAVE™ Non-Diffractive Wavefront Shaping [2]',
    panoptix: 'ENLIGHTEN® NXT Diffractive Trifocal (Concentric Rings) [1, 5]',
  },
  {
    title: 'Light Transmission Efficiency',
    puresee:
      '~100% transmitted light (Pure continuous refractive focus, zero diffractive loss) [3]',
    vivity:
      '~100% transmitted light utilization (Non-diffractive wavefront shaping, zero light splitting) [2]',
    panoptix:
      '94% light utilization (6% light scatter, or 50% less scatter than original 88% PanOptix) [5]',
  },
  {
    title: 'FDA Contrast Sensitivity Status',
    puresee: 'Uncompromised Contrast Sensitivity (no FDA contrast loss warning) [3]',
    vivity: 'Statistically comparable to standard monofocal control [2]',
    panoptix: 'Slight reduction due to diffractive energy splitting [1]',
  },
  {
    title: 'Distance Clarity (Driving, Outdoor Views)',
    puresee: '20/20 Binocular Crisp Distance Vision [3]',
    vivity: '20/20 Binocular Crisp Distance Vision [2]',
    panoptix: '20/20 Binocular Crisp Distance Vision [1]',
  },
  {
    title: 'Intermediate Clarity (Computer, Dashboard, Cooking)',
    puresee: '20/20 – 20/25 Continuous Extended Focus (Arm’s length) [3]',
    vivity: '20/20 – 20/25 Continuous Arm’s-Length Focus (26 in / 66 cm) [2]',
    panoptix: 'Dedicated 20/20 Peak at Arm’s-Length Screen Distance (24 in / 60 cm) [1]',
  },
  {
    title: 'Near Vision (Smartphones, Menus, Books)',
    puresee: 'Functional Near (~20/32–20/40); readers for small fine print [3]',
    vivity: 'Functional Near (~20/32–20/40); readers for small fine print [2]',
    panoptix: 'High Glasses Freedom (20/20) at Natural Reading Distance (16 in / 40 cm) [1]',
  },
  {
    title: 'Night Glare & Halos Profile',
    puresee: 'Minimal glare & halos (Zero concentric rings) [3]',
    vivity: 'Exceptional night clarity (<2% severe halos in FDA trials) [2]',
    panoptix: 'Mild diffractive rings around oncoming headlights [1]',
  },
  {
    title: 'Material & Chromatic Aberration',
    puresee: 'High Abbe Number (55) patented hydrophobic acrylic [3]',
    vivity: 'Clareon 0.0 glistening hydrophobic acrylic [6]',
    panoptix: 'Clareon 0.0 glistening hydrophobic acrylic [6]',
  },
  {
    title: 'Neuroadaptation Timeline',
    puresee: 'Immediate to few days (Continuous refractive surface) [3]',
    vivity: 'Immediate to few days (Smooth wavefront channel) [2]',
    panoptix: '2 to 8 weeks as brain adapts to trifocal optics [1]',
  },
];

const faqs = [
  {
    question: 'What makes TECNIS PureSee different from other EDOF lenses?',
    answer:
      'Older extended-focus lenses relied on diffractive rings that scatter light. TECNIS PureSee uses smooth, continuous surface refraction to transmit ~100% of incoming light, making it the only FDA-approved EDOF lens in our lineup with no FDA contrast sensitivity loss warning [3].',
  },
  {
    question: 'How does night driving feel with TECNIS PureSee?',
    answer:
      'Because PureSee has zero diffractive rings, its night glare and halo profile matches a standard single-focus monofocal lens, giving you crisp confidence against oncoming headlights and rainy highways [3].',
  },
  {
    question: 'Will I still need reading glasses with TECNIS PureSee?',
    answer:
      'PureSee delivers sharp 20/20 distance clarity, continuous 20/20–20/25 focus across dashboards and desktop monitors, and reliable near vision for phones and menus [3]. Lightweight readers may occasionally be used for tiny print or prolonged novel reading in low light [3].',
  },
  {
    question: 'Does TECNIS PureSee correct astigmatism at no extra Toric fee?',
    answer:
      'Yes. Dr. Matthew Marano Jr. and Dr. Sherief Raouf pair the TECNIS PureSee Toric II IOL [3] with LENSAR ALLY® 3D laser iris registration for exact rotational stability [7], included at $0 extra upgrade fee.',
  },
  {
    question: 'What is Abbe 55, and why does it improve contrast?',
    answer:
      'The Abbe number measures how cleanly a lens focuses colors without rainbow fringing (chromatic aberration). PureSee’s proprietary Abbe 55 biomaterial preserves crisp edge contrast and vivid color fidelity in both bright sunlight and dimmed restaurants [3].',
  },
  {
    question: 'Can a cataract return, or will the TECNIS PureSee lens ever cloud?',
    answer:
      'Never. Your clouded biological lens is permanently replaced with high-purity hydrophobic acrylic that never yellows, ages, or develops a cataract again, locking in stable optical clarity for life [3, 4].',
  },
  {
    question: 'What does Medicare cover, and what is out of pocket?',
    answer:
      'Medicare Part B and commercial plans cover your core cataract surgery, surgical center facility fee, and anesthesia [8]. Your elective TECNIS PureSee package ALWAYS includes both the LENSAR ALLY® 3D robotic laser [7] and custom Toric astigmatism correction at $0 extra fee, with 100% HSA/FSA eligibility, 24-month 0% APR financing (from ~$170/mo per eye), and a written benefit breakdown upfront.',
  },
  {
    question: 'How fast is recovery after TECNIS PureSee laser surgery?',
    answer:
      'Performed in ~10 minutes under gentle numbing eye drops at Ridgedale Surgery Center (zero needles, zero stitches), most patients drive and return to screens within 24 to 48 hours.',
  },
];

export default function PureSeePageClient() {
  const [selectedDistanceTab, setSelectedDistanceTab] = useState<
    'near' | 'intermediate' | 'distance'
  >('intermediate');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  useEffect(() => {
    trackEvent({
      action: 'lens_guide_view',
      category: 'Lens Guide',
      label: 'tecnis_puresee',
    });
  }, []);

  const handleNavClick = (ctaName: string) => {
    trackEvent({
      action: 'puresee_page_cta_click',
      category: 'Engagement',
      label: ctaName,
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

  const handleFaqClick = (index: number, question: string) => {
    const isOpening = activeFaq !== index;
    setActiveFaq(isOpening ? index : null);
    if (isOpening) {
      trackEvent({
        action: 'puresee_faq_expand',
        category: 'Engagement',
        label: question.slice(0, 60),
      });
    }
  };

  return (
    <div className="flex flex-col w-full pt-[calc(5.25rem+env(safe-area-inset-top,0px))] sm:pt-[calc(6rem+env(safe-area-inset-top,0px))] lg:pt-24">
      {/* ── Top Breadcrumb & Back Navigation ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mb-4 sm:mb-6 w-full">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 sm:gap-4 pb-4 border-b border-white/[0.06]">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground"
          >
            <Link
              href="/"
              className="hover:text-[#7dd3fc] transition-colors inline-flex items-center gap-1.5 min-h-[44px] focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:outline-none rounded-full px-3.5 py-2 bg-white/[0.04] border border-white/10 touch-manipulation"
            >
              <Icon name="ArrowLeftIcon" size={13} className="shrink-0" />
              <span>All Premium Lens Options</span>
            </Link>
            <span className="text-white/20" aria-hidden="true">
              /
            </span>
            <span className="text-[#7dd3fc] font-medium tracking-wide">
              TECNIS PureSee™ Clinical Guide
            </span>
          </nav>
          <nav
            aria-label="Section jump links"
            className="flex flex-wrap items-center gap-2 md:gap-2.5 text-xs font-mono font-semibold md:font-medium py-0.5"
          >
            {[
              { id: 'optics', key: 'subnav_optics', label: 'Refractive Optics' },
              { id: 'simulator', key: 'subnav_simulator', label: '3-Distance Vision' },
              { id: 'comparison', key: 'subnav_comparison', label: '3-Way Compare' },
              { id: 'candidates', key: 'subnav_candidates', label: 'Candidacy' },
              { id: 'faq', key: 'subnav_faq', label: 'FAQs' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleAnchorClick(e, item.id, item.key)}
                className="inline-flex items-center min-h-[44px] whitespace-nowrap shrink-0 text-slate-200 md:text-white/75 hover:text-[#7dd3fc] transition-colors px-3.5 py-2 md:px-2.5 md:py-1.5 rounded-full md:rounded-lg bg-white/[0.04] md:bg-transparent border border-white/10 md:border-transparent hover:bg-white/[0.06] touch-manipulation focus-visible:ring-2 focus-visible:ring-[#38bdf8] focus-visible:outline-none"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* ── HERO SECTION: Clinical Authority & Doppelrand Physical Showcase ── */}
      <section className="relative overflow-hidden pt-6 pb-14 sm:pt-10 sm:pb-20 lg:pt-12 lg:pb-24 bg-[#08090e]">
        {/* Signature PureSee Crystalline Cyan & Violet Pattern */}
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[900px] h-[550px] bg-gradient-to-tr from-[#00a3ff]/[0.08] via-[#38bdf8]/[0.06] to-transparent rounded-full blur-[160px] pointer-events-none" />
        <div className="absolute inset-0 grid-lines-bg opacity-15 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-12 items-start">
            {/* Left Column: Clinical Positioning Copy */}
            <div className="lg:col-span-7 flex flex-col items-start text-left min-w-0">
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-2xl sm:rounded-full bg-[#00a3ff]/15 border border-[#38bdf8]/35 text-[#bae6fd] text-xs font-mono font-semibold uppercase tracking-[0.12em] sm:tracking-[0.16em] mb-4 shadow-[0_0_20px_rgba(0,163,255,0.2)] max-w-full">
                <span className="w-2 h-2 rounded-full bg-[#7dd3fc] shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-words">
                  Next-Generation Purely Refractive EDOF · FDA Approved
                </span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-[3.35rem] font-normal sm:font-medium text-foreground leading-[1.12] mb-4 tracking-tight">
                TECNIS PureSee™:{' '}
                <span className="font-semibold text-gradient-primary block mt-1">
                  Continuous Vision. Zero Contrast Compromise.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-slate-100 leading-[1.65] mb-6 max-w-2xl font-normal">
                {renderFootnoteText(
                  'Johnson & Johnson’s next-generation purely refractive EDOF lens, engineered for Uncompromised Contrast Sensitivity (no FDA contrast loss warning) [3]. PureSee shapes light across a smooth, ring-free surface for seamless highway, dashboard, and everyday phone clarity [3]. Custom PureSee Toric astigmatism correction is included at $0 extra.'
                )}
              </p>

              {/* 4 Clinical Benefit Badges (Doppelrand Architecture) */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full mb-6 max-w-xl">
                <div className="p-1 rounded-2xl bg-white/[0.02] border border-white/[0.08] shadow-sm">
                  <div className="p-3 rounded-[calc(1rem-2px)] bg-black/40 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#00a3ff]/10 border border-[#00a3ff]/20 flex items-center justify-center shrink-0 mt-0.5 text-[#7dd3fc]">
                      <Icon name="ShieldCheckIcon" size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">
                        Uncompromised Contrast
                      </p>
                      <p className="text-xs text-muted-foreground leading-tight mt-0.5">
                        {renderFootnoteText('No FDA contrast loss warning [3]')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-1 rounded-2xl bg-white/[0.02] border border-white/[0.08] shadow-sm">
                  <div className="p-3 rounded-[calc(1rem-2px)] bg-black/40 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 mt-0.5 text-primary">
                      <Icon name="BoltIcon" size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">
                        100% Light Energy
                      </p>
                      <p className="text-xs text-muted-foreground leading-tight mt-0.5">
                        {renderFootnoteText('Zero diffractive light scatter [3]')}
                      </p>
                    </div>
                  </div>
                </div>

                <div className="p-1 rounded-2xl bg-white/[0.02] border border-white/[0.08] shadow-sm">
                  <div className="p-3 rounded-[calc(1rem-2px)] bg-black/40 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0 mt-0.5 text-emerald-400">
                      <Icon name="EyeIcon" size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">
                        Rich Color &amp; Edge Clarity
                      </p>
                      <p className="text-xs text-muted-foreground leading-tight mt-0.5">
                        {renderFootnoteText('Abbe 55 low-dispersion optic [3]')}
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
              </div>

              {/* Action Buttons (Button-in-Button Island Architecture) */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 w-full sm:w-auto">
                <Link
                  href="#consultation"
                  onClick={(e) => {
                    handleNavClick('hero_book_cta');
                    window.dispatchEvent(new CustomEvent('select-lens', { detail: 'puresee' }));
                    try {
                      sessionStorage.setItem('preselect-lens', 'puresee');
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
                  <span>Book Your PureSee Consult</span>
                  <div className="ml-3.5 flex h-7 w-7 items-center justify-center rounded-full bg-black/10 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-x-1 group-hover:-translate-y-0.5">
                    <Icon name="ArrowRightIcon" size={14} className="text-black" />
                  </div>
                </Link>
                <a
                  href="#comparison"
                  onClick={(e) => handleAnchorClick(e, 'comparison', 'hero_compare_jump')}
                  className="group inline-flex items-center justify-between sm:justify-center rounded-full border border-white/20 bg-white/[0.04] px-6 py-3.5 text-sm font-bold text-white transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 hover:bg-white/[0.08] hover:border-[#00a3ff]/40 focus-visible:ring-2 focus-visible:ring-[#00a3ff] focus-visible:outline-none"
                >
                  <span>Compare with PanOptix &amp; Vivity</span>
                  <div className="ml-3 flex h-6 w-6 items-center justify-center rounded-full bg-white/10 transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-1">
                    <Icon name="ArrowDownIcon" size={14} />
                  </div>
                </a>
              </div>

              <div className="mt-5">
                <MedicalReviewBadge compact />
              </div>

              <SubpageHeroConversionStrip lensName="TECNIS PureSee" />
            </div>

            {/* Right Column: Double-Bezel Hardware Showcase */}
            <div className="lg:col-span-5 flex justify-center lg:pt-6">
              <div className="relative w-full max-w-[390px] sm:max-w-[440px] aspect-square rounded-[40px] bg-white/[0.03] p-2.5 ring-1 ring-white/10 shadow-[0_30px_70px_-20px_rgba(0,0,0,0.85)] overflow-hidden group">
                <div className="w-full h-full rounded-[calc(40px-10px)] bg-[#07080b] border border-white/[0.08] relative overflow-hidden flex items-center justify-center">
                  <AppImage
                    src="/assets/images/puresee_iol_real.jpg"
                    alt="TECNIS PureSee Refractive Extended Depth of Focus IOL with Frosted 360 Edge Barrier"
                    fill
                    priority={true}
                    sizes="(max-width: 640px) 90vw, 440px"
                    className="object-cover relative z-10 scale-100 group-hover:scale-105 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)]"
                  />

                  {/* Optical Feature Floating Glass Pills */}
                  <div className="absolute top-5 left-5 z-20 px-3.5 py-1.5 rounded-full bg-black/80 border border-[#00a3ff]/40 backdrop-blur-xl text-xs font-mono font-bold text-[#7dd3fc] tracking-widest uppercase shadow-lg">
                    Pure Refractive Zonal Optics
                  </div>
                  <div className="absolute bottom-5 right-5 z-20 px-3.5 py-1.5 rounded-full bg-black/80 border border-white/20 backdrop-blur-xl text-xs font-mono font-medium text-white/90 tracking-widest uppercase shadow-lg">
                    360° Clarity Edge Design
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 1: THE OPTICAL PHYSICS OF PURE REFRACTION ── */}
      <section
        id="optics"
        className="py-20 sm:py-28 lg:py-32 relative overflow-hidden bg-[#06070a] scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="absolute inset-0 dot-grid-bg opacity-25 pointer-events-none" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] bg-gradient-to-tr from-[#00a3ff]/[0.05] to-primary/[0.06] rounded-full blur-[170px] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00a3ff]/10 border border-[#00a3ff]/20 text-[#7dd3fc] text-xs font-mono font-semibold uppercase tracking-[0.25em] mb-4">
              Optical Physics &amp; Bio-Engineering
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
              How Pure Refraction Eliminates Diffractive Light Scatter
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              {renderFootnoteText(
                'Traditional multifocal and diffractive lenses divide incoming light with microscopic grooved concentric rings. TECNIS PureSee re-engineers the posterior surface with smooth, continuous refractive power progression, transmitting 100% of light energy to the retina with zero diffractive scatter [3].'
              )}
            </p>
          </div>

          {/* 3 Physics Pillars Grid (Doppelrand Nested Architecture) */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {/* Pillar 1 */}
            <div
              onMouseMove={handleSpotlightMouseMove}
              className="pointer-sheen-card p-1.5 rounded-[2rem] bg-white/[0.02] border border-white/[0.08] shadow-lg group hover:border-[#00a3ff]/40 transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-500"
            >
              <div className="h-full rounded-[calc(2rem-6px)] bg-[#0c0e16] p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="w-12 h-12 rounded-2xl bg-[#00a3ff]/10 border border-[#00a3ff]/20 flex items-center justify-center mb-6 text-[#7dd3fc]">
                  <Icon name="SparklesIcon" size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    1. Continuous Refractive Zonal Profile
                  </h3>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] font-normal">
                    {renderFootnoteText(
                      'A smoothly curved posterior refractive surface creates an extended depth of focus without sharp diffractive steps, delivering continuous distance and intermediate vision with crystal-clear night comfort [3].'
                    )}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/[0.06] text-xs font-mono font-bold text-[#7dd3fc] uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#00a3ff]" />
                  Zero Diffractive Rings
                </div>
              </div>
            </div>

            {/* Pillar 2 */}
            <div
              onMouseMove={handleSpotlightMouseMove}
              className="pointer-sheen-card p-1.5 rounded-[2rem] bg-white/[0.02] border border-white/[0.08] shadow-lg group hover:border-primary/40 transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-500"
            >
              <div className="h-full rounded-[calc(2rem-6px)] bg-[#0c0e16] p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-6 text-primary">
                  <Icon name="ShieldCheckIcon" size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    2. Abbe 55 Chromatic Clarity
                  </h3>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] font-normal">
                    {renderFootnoteText(
                      'Engineered with Johnson & Johnson’s patented hydrophobic acrylic material featuring an industry-leading Abbe number of 55 for minimum chromatic aberration and superior edge contrast in low-light settings [3].'
                    )}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/[0.06] text-xs font-mono font-bold text-primary uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  Full Contrast Preservation
                </div>
              </div>
            </div>

            {/* Pillar 3 */}
            <div
              onMouseMove={handleSpotlightMouseMove}
              className="pointer-sheen-card p-1.5 rounded-[2rem] bg-white/[0.02] border border-white/[0.08] shadow-lg group hover:border-emerald-500/40 transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-500"
            >
              <div className="h-full rounded-[calc(2rem-6px)] bg-[#0c0e16] p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center mb-6 text-emerald-400">
                  <Icon name="EyeIcon" size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    3. 360° Continuous Square Edge
                  </h3>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] font-normal">
                    {renderFootnoteText(
                      'A continuous 360-degree frosted posterior square edge acts as a physical barrier against lens epithelial cell migration, dramatically reducing long-term capsular opacification (PCO) rates [3].'
                    )}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/[0.06] text-xs font-mono font-bold text-emerald-400 uppercase tracking-widest flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Long-Term Capsular Stability
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 2: 3-DISTANCE VISION SIMULATOR (Doppelrand Lab Viewport) ── */}
      <section
        id="simulator"
        className="py-20 sm:py-28 lg:py-32 relative overflow-hidden bg-[#090b10] scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00a3ff]/10 border border-[#00a3ff]/20 text-[#7dd3fc] text-xs font-mono font-semibold uppercase tracking-[0.25em] mb-4">
              Real-World Vision Simulator
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
              Experience the Visual Clarity of TECNIS PureSee
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              Toggle across distances to preview the sharp, contrast-rich visual acuity delivered by
              TECNIS PureSee purely refractive optics.
            </p>
          </div>

          {/* Interactive Distance Tabs Container (Doppelrand Lab Apparatus) */}
          <div className="max-w-4xl mx-auto p-2 rounded-[2.5rem] bg-white/[0.02] border border-white/[0.08] shadow-2xl">
            <div className="rounded-[calc(2.5rem-8px)] bg-[#07090d] p-6 sm:p-10 border border-white/[0.04]">
              {/* Tab Navigation */}
              <div
                role="tablist"
                aria-label="Visual acuity by distance"
                className="grid grid-cols-3 md:flex items-stretch md:items-center justify-center gap-1 md:gap-2 mb-8 sm:mb-10 p-1.5 rounded-2xl md:rounded-full bg-black/60 border border-white/10 max-w-2xl mx-auto"
              >
                <button
                  type="button"
                  id="puresee-tab-distance"
                  role="tab"
                  aria-selected={selectedDistanceTab === 'distance'}
                  aria-controls="puresee-panel-distance"
                  tabIndex={selectedDistanceTab === 'distance' ? 0 : -1}
                  onKeyDown={(e) =>
                    handleHorizontalTabKeyDown(
                      e,
                      0,
                      3,
                      (nextIdx) => {
                        const nextTab = (['distance', 'intermediate', 'near'] as const)[nextIdx];
                        setSelectedDistanceTab(nextTab);
                        trackEvent({
                          action: 'puresee_simulator_tab',
                          category: 'Engagement',
                          label: nextTab,
                        });
                      },
                      (i) => `puresee-tab-${(['distance', 'intermediate', 'near'] as const)[i]}`
                    )
                  }
                  onClick={() => {
                    setSelectedDistanceTab('distance');
                    trackEvent({
                      action: 'puresee_simulator_tab',
                      category: 'Engagement',
                      label: 'distance',
                    });
                  }}
                  className={`md:flex-1 min-h-[48px] py-2.5 md:py-3 px-2 md:px-4 rounded-xl md:rounded-full text-xs font-mono font-bold uppercase tracking-wide md:tracking-wider whitespace-nowrap transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 touch-manipulation active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#00a3ff] focus-visible:outline-none ${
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
                  id="puresee-tab-intermediate"
                  role="tab"
                  aria-selected={selectedDistanceTab === 'intermediate'}
                  aria-controls="puresee-panel-intermediate"
                  tabIndex={selectedDistanceTab === 'intermediate' ? 0 : -1}
                  onKeyDown={(e) =>
                    handleHorizontalTabKeyDown(
                      e,
                      1,
                      3,
                      (nextIdx) => {
                        const nextTab = (['distance', 'intermediate', 'near'] as const)[nextIdx];
                        setSelectedDistanceTab(nextTab);
                        trackEvent({
                          action: 'puresee_simulator_tab',
                          category: 'Engagement',
                          label: nextTab,
                        });
                      },
                      (i) => `puresee-tab-${(['distance', 'intermediate', 'near'] as const)[i]}`
                    )
                  }
                  onClick={() => {
                    setSelectedDistanceTab('intermediate');
                    trackEvent({
                      action: 'puresee_simulator_tab',
                      category: 'Engagement',
                      label: 'intermediate',
                    });
                  }}
                  className={`md:flex-1 min-h-[48px] py-2.5 md:py-3 px-2 md:px-4 rounded-xl md:rounded-full text-xs font-mono font-bold uppercase tracking-wide md:tracking-wider whitespace-nowrap transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 touch-manipulation active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#00a3ff] focus-visible:outline-none ${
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
                  id="puresee-tab-near"
                  role="tab"
                  aria-selected={selectedDistanceTab === 'near'}
                  aria-controls="puresee-panel-near"
                  tabIndex={selectedDistanceTab === 'near' ? 0 : -1}
                  onKeyDown={(e) =>
                    handleHorizontalTabKeyDown(
                      e,
                      2,
                      3,
                      (nextIdx) => {
                        const nextTab = (['distance', 'intermediate', 'near'] as const)[nextIdx];
                        setSelectedDistanceTab(nextTab);
                        trackEvent({
                          action: 'puresee_simulator_tab',
                          category: 'Engagement',
                          label: nextTab,
                        });
                      },
                      (i) => `puresee-tab-${(['distance', 'intermediate', 'near'] as const)[i]}`
                    )
                  }
                  onClick={() => {
                    setSelectedDistanceTab('near');
                    trackEvent({
                      action: 'puresee_simulator_tab',
                      category: 'Engagement',
                      label: 'near',
                    });
                  }}
                  className={`md:flex-1 min-h-[48px] py-2.5 md:py-3 px-2 md:px-4 rounded-xl md:rounded-full text-xs font-mono font-bold uppercase tracking-wide md:tracking-wider whitespace-nowrap transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 touch-manipulation active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-[#00a3ff] focus-visible:outline-none ${
                    selectedDistanceTab === 'near'
                      ? 'btn-premium-primary text-black'
                      : 'text-slate-200 hover:text-foreground hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="md:hidden">Reading</span>
                  <span className="hidden md:inline">3. Reading (Functional)</span>
                </button>
              </div>

              {/* Active Distance Detail */}
              {selectedDistanceTab === 'distance' && (
                <div
                  id="puresee-panel-distance"
                  role="tabpanel"
                  aria-labelledby="puresee-tab-distance"
                  className="grid md:grid-cols-2 gap-8 items-center animate-fade-in"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00a3ff]/10 border border-[#00a3ff]/30 text-[#7dd3fc] text-xs font-mono font-bold uppercase tracking-wider mb-4">
                      Visual Acuity: 20/20 Crisp
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-foreground mb-4">
                      Distance Vision: Driving, Golf &amp; Outdoors
                    </h3>
                    <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base mb-6 font-normal">
                      {renderFootnoteText(
                        'TECNIS PureSee provides uncompromised 20/20 binocular distance vision. Driving on highways, reading street signs, enjoying golf ball trajectory, and scenic vistas remain crisp and vivid with maximum contrast [3].'
                      )}
                    </p>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-foreground/90 font-medium">
                      <li className="flex items-center gap-2.5">
                        <Icon
                          name="CheckCircleIcon"
                          size={16}
                          className="text-[#7dd3fc] shrink-0"
                        />
                        <span>Clear highway signs, traffic, and open-road driving</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Icon
                          name="CheckCircleIcon"
                          size={16}
                          className="text-[#7dd3fc] shrink-0"
                        />
                        <span>Outdoor sports, tennis, golf tracking, and panoramic views</span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                    <AppImage
                      src="/assets/images/day_driving_pro.jpg"
                      alt="TECNIS PureSee daytime crisp distance driving simulation"
                      fill
                      sizes="(max-width: 768px) 92vw, 560px"
                      className="object-cover"
                    />
                    <div className="absolute bottom-3 left-3 bg-black/80 backdrop-blur-md px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-[#7dd3fc] border border-white/10">
                      Distance: 20/20 Clarity
                    </div>
                  </div>
                </div>
              )}

              {selectedDistanceTab === 'intermediate' && (
                <div
                  id="puresee-panel-intermediate"
                  role="tabpanel"
                  aria-labelledby="puresee-tab-intermediate"
                  className="grid md:grid-cols-2 gap-8 items-center animate-fade-in"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-mono font-bold uppercase tracking-wider mb-4">
                      Visual Acuity: 20/20 to 20/25
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-foreground mb-4">
                      Intermediate: Computer Screens &amp; Dashboards
                    </h3>
                    <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base mb-6 font-normal">
                      {renderFootnoteText(
                        'PureSee delivers continuous, uninterrupted focus across the intermediate range. Enjoy hours on desktop monitors, laptops, car dashboards, and GPS navigation without eye strain or glasses [3].'
                      )}
                    </p>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-foreground/90 font-medium">
                      <li className="flex items-center gap-2.5">
                        <Icon name="CheckCircleIcon" size={16} className="text-primary shrink-0" />
                        <span>Full workday on laptops and monitors with natural posture</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Icon name="CheckCircleIcon" size={16} className="text-primary shrink-0" />
                        <span>GPS maps, speedometer, cooking, and grocery shopping</span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                    <AppImage
                      src="/assets/images/sharp_day_intermediate_pro.jpg"
                      alt="TECNIS PureSee daytime intermediate workspace and dashboard simulation"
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
                  id="puresee-panel-near"
                  role="tabpanel"
                  aria-labelledby="puresee-tab-near"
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
                        'PureSee provides solid functional near vision (~20/32–20/40) for quick glances at your phone, checking text messages, smartwatches, restaurant menus, and receipts [3]. For prolonged reading of fine novel print in dimmed lighting, lightweight readers remain helpful.'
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
                        <span className="text-muted-foreground">
                          Optional lightweight readers for prolonged fine novel reading in low light
                        </span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                    <AppImage
                      src="/assets/images/puresee_day_near_pro.jpg"
                      alt="TECNIS PureSee daytime near reading smartphone and menu clarity"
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

      {/* ── SECTION 3: 3-WAY HEAD-TO-HEAD COMPARISON (PURESEE vs PANOPTIX vs VIVITY) ── */}
      <section
        id="comparison"
        className="py-20 sm:py-28 lg:py-32 relative overflow-hidden bg-[#0c0e14] scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_0%,rgba(0,163,255,0.08)_0%,transparent_70%)] pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00a3ff]/10 border border-[#00a3ff]/20 text-[#7dd3fc] text-xs font-mono font-semibold uppercase tracking-[0.25em] mb-4">
              Head-to-Head Comparison
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
              TECNIS PureSee™ vs. PanOptix® Pro vs. Clareon® Vivity®
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              Explore how pure continuous refraction contrasts with wavefront shaping and
              diffractive trifocal optics to match your precise lifestyle demands.
            </p>
          </div>

          {/* 3 Summary Cards (Doppelrand Architecture with PureSee Spotlight) */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-14 pt-4">
            {/* PureSee Card (Featured Spotlight) */}
            <div className="p-1.5 rounded-[2rem] bg-gradient-to-b from-[#00a3ff]/30 via-[#00a3ff]/10 to-transparent border border-[#00a3ff]/40 shadow-[0_0_50px_rgba(0,163,255,0.2)] relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full bg-[#38bdf8] text-[#04080e] text-xs font-mono font-bold uppercase tracking-widest whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
                Latest EDOF
              </div>
              <div className="h-full rounded-[calc(2rem-6px)] bg-[#080d16] p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div>
                  <h3 className="text-xl font-bold text-[#7dd3fc] mt-2 mb-1">TECNIS PureSee™</h3>
                  <p className="text-xs font-semibold text-white/80 uppercase tracking-wider mb-4">
                    Latest Refractive Extended Depth
                  </p>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] mb-6 font-normal">
                    {renderFootnoteText(
                      'Johnson & Johnson’s next-generation purely refractive EDOF lens, ideal for patients who prize uncompromised low-light contrast, zero diffractive rings, and effortless clarity from dashboards to dark highways [3].'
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
                    <span className="text-muted-foreground">Intermediate Focus:</span>
                    <span className="font-bold text-primary font-mono">
                      {renderFootnoteText('20/20 to 20/25 [3]')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Vivity Card */}
            <div className="p-1.5 rounded-[2rem] bg-white/[0.02] border border-primary/30 shadow-lg relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full bg-primary text-[#060709] text-xs font-mono font-bold uppercase tracking-widest whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
                Non-Diffractive EDOF
              </div>
              <div className="h-full rounded-[calc(2rem-6px)] bg-[#0c0e16] p-7 sm:p-8 flex flex-col justify-between relative overflow-hidden">
                <div>
                  <h3 className="text-xl font-bold text-primary mt-2 mb-1">Clareon® Vivity®</h3>
                  <p className="text-xs font-semibold text-white/80 uppercase tracking-wider mb-4">
                    Extended Depth of Focus (EDOF)
                  </p>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] mb-6 font-normal">
                    Best for active drivers and screen workers wanting smooth wavefront-extended
                    focus with an exceptional low-halo safety record.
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
                    <span className="font-medium text-white/80 font-mono">Occasional readers</span>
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
                    Best for patients who prioritize reading novels and fine print without glasses
                    and are comfortable with minor night halos.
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
                    <span className="font-bold text-emerald-400 font-mono text-right">
                      {renderFootnoteText('20/20 (16" / 40 cm) [1]')}
                    </span>
                  </div>
                  <div className="flex justify-between gap-3 py-1">
                    <span className="text-muted-foreground shrink-0">Spectacle Freedom:</span>
                    <span className="font-bold text-[#c4b5fd] font-mono text-right">
                      {renderFootnoteText('91.6% Complete Glasses Freedom (Meta-analysis) [1]')}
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
                  <div className="rounded-xl bg-[#00a3ff]/[0.12] border border-[#38bdf8]/40 p-2.5">
                    <span className="block text-xs font-mono font-bold uppercase tracking-wider text-[#bae6fd] mb-0.5">
                      TECNIS PureSee™
                    </span>
                    <span className="text-white font-medium leading-snug block">
                      {renderFootnoteText(row.puresee)}
                    </span>
                  </div>
                  <div className="rounded-xl bg-white/[0.025] border border-white/[0.07] p-2.5">
                    <span className="block text-xs font-mono font-bold uppercase tracking-wider text-primary mb-0.5">
                      Clareon® Vivity®
                    </span>
                    <span className="text-slate-200 leading-snug block">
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
                </div>
              </div>
            ))}
          </div>

          {/* Desktop Full Side-by-Side Specifications Matrix Table (Luxury Glass Container) */}
          <div className="hidden md:block w-full overflow-x-auto rounded-[2rem] border border-white/10 bg-[#07090d] backdrop-blur-xl shadow-2xl p-1">
            <table className="w-full text-left border-collapse min-w-[720px]">
              <caption className="sr-only">
                Clinical comparison of TECNIS PureSee, Clareon Vivity, and PanOptix Pro intraocular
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
                    className="p-5 text-xs font-mono font-bold uppercase tracking-wider text-[#7dd3fc] w-1/4 bg-[#00a3ff]/[0.08] border-x border-[#00a3ff]/30"
                  >
                    TECNIS PureSee™
                  </th>
                  <th
                    scope="col"
                    className="p-5 text-xs font-mono font-bold uppercase tracking-wider text-primary w-1/4"
                  >
                    Clareon® Vivity®
                  </th>
                  <th
                    scope="col"
                    className="p-5 text-xs font-mono font-bold uppercase tracking-wider text-[#c4b5fd] w-1/4"
                  >
                    PanOptix® Pro
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-xs sm:text-sm">
                {comparisonMetrics.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <td className="p-5 font-semibold text-white/90">
                      {renderFootnoteText(row.title)}
                    </td>
                    <td className="p-5 text-[#7dd3fc] font-medium bg-[#00a3ff]/[0.03] border-x border-[#00a3ff]/20 font-mono text-xs sm:text-[13px]">
                      {renderFootnoteText(row.puresee)}
                    </td>
                    <td className="p-5 text-slate-100 font-normal text-sm sm:text-[13px]">
                      {renderFootnoteText(row.vivity)}
                    </td>
                    <td className="p-5 text-slate-100 font-normal text-sm sm:text-[13px]">
                      {renderFootnoteText(row.panoptix)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <VivityPureSeeCallout />
          <LensContextualLinks lensName="TECNIS PureSee" />
        </div>
      </section>

      {/* ── SECTION 4: CANDIDATE PROFILES & LIFESTYLE SUITABILITY (Double-Bezel Dual Cards) ── */}
      <section
        id="candidates"
        className="py-20 sm:py-28 lg:py-32 relative overflow-hidden bg-[#08090d] scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00a3ff]/10 border border-[#00a3ff]/20 text-[#7dd3fc] text-xs font-mono font-semibold uppercase tracking-[0.25em] mb-4">
              Patient Matching
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
              Is TECNIS PureSee the Right Choice for You?
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              Dr. Matthew Marano Jr. and Dr. Sherief Raouf examine your corneal curvature, lifestyle
              habits, and visual needs before personalizing your IOL recommendation.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
            {/* Left: When PureSee is Ideal */}
            <div className="p-1.5 rounded-[2rem] bg-[#00a3ff]/[0.04] border border-[#00a3ff]/30 shadow-xl">
              <div className="h-full rounded-[calc(2rem-6px)] bg-[#080d16] p-7 sm:p-9 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3.5 mb-8">
                    <div className="w-11 h-11 rounded-2xl bg-[#00a3ff]/10 border border-[#00a3ff]/20 flex items-center justify-center shrink-0 text-[#7dd3fc]">
                      <Icon name="CheckCircleIcon" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">
                        You Are an Ideal PureSee Candidate If:
                      </h3>
                      <p className="text-xs text-[#7dd3fc]/90 font-mono uppercase tracking-wider">
                        High contrast &amp; glare-sensitive
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-4 text-sm sm:text-[15px] text-slate-100 font-normal leading-relaxed">
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">Frequent Night Driver:</strong>{' '}
                        You drive regularly after dusk and want zero diffractive rings with
                        crystal-clear headlight clarity.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">
                          Demand Superior Low-Light Contrast:
                        </strong>{' '}
                        You enjoy restaurants, stargazing, twilight walks, and want maximum contrast
                        sensitivity.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">Digital Professional:</strong>{' '}
                        You spend hours working across desktop displays, laptops, and tablets.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#38bdf8] mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">Mild Corneal Nuances:</strong>{' '}
                        Patients with mild ocular surface irregularities who cannot tolerate
                        diffractive rings thrive with PureSee.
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
                        Alternative clinical pathways
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-4 text-sm sm:text-[15px] text-slate-100 font-normal leading-relaxed">
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">
                          Need 100% Near Reading Independence:
                        </strong>{' '}
                        {renderFootnoteText(
                          'If your goal is reading fine novel print in bed with zero reading glasses, Clareon PanOptix Pro is preferred [1].'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">
                          Prefer Wavefront-Shaping Optics:
                        </strong>{' '}
                        {renderFootnoteText(
                          'Patients seeking Alcon’s non-diffractive X-WAVE plateau technology can choose Clareon Vivity [2].'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">Severe Retinal Disease:</strong>{' '}
                        Patients with advanced maculopathy are best served by standard monofocal
                        lenses.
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
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00a3ff]/10 border border-[#00a3ff]/20 text-[#7dd3fc] text-xs font-mono font-semibold uppercase tracking-[0.25em] mb-4">
                Precision Astigmatism Alignment
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
                TECNIS PureSee™ Toric II +{' '}
                <span className="font-semibold text-gradient-primary">
                  LENSAR ALLY<sup>®</sup> Laser
                </span>
              </h2>
              <p className="text-base text-slate-100 leading-[1.7] mb-8 font-normal max-w-xl">
                {renderFootnoteText(
                  'Corneal astigmatism distorts incoming light and diminishes low-light sharpness when left unaddressed. Dr. Marano and Dr. Raouf pair the TECNIS PureSee Toric II lens [3] with the LENSAR ALLY® Femtosecond Laser to create micro-precise arcuate incisions and align the lens with exact-degree rotational accuracy [7].'
                )}
              </p>
              <div className="p-1 rounded-2xl bg-gradient-to-r from-[#00a3ff]/30 to-transparent border border-[#00a3ff]/30 shadow-lg mb-4 max-w-xl">
                <div className="p-4 rounded-[calc(1rem-2px)] bg-[#0a0c12] flex items-center gap-3.5">
                  <Icon name="SparklesIcon" size={24} className="text-[#7dd3fc] shrink-0" />
                  <p className="text-sm font-medium text-white leading-relaxed">
                    <strong className="text-[#7dd3fc] font-bold">
                      Laser &amp; Astigmatism Included ($0 Extra):
                    </strong>{' '}
                    {renderFootnoteText(
                      'Every TECNIS PureSee™ package includes both the LENSAR ALLY® 3D robotic laser and custom Toric astigmatism correction (over 60% of patients qualify) [7] at $0 additional fee.'
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="p-1.5 rounded-[1.75rem] bg-white/[0.02] border border-white/10 shadow-lg">
                <div className="p-5 rounded-[calc(1.75rem-6px)] bg-[#07090d] flex items-start gap-4">
                  <div className="w-11 h-11 rounded-xl bg-[#00a3ff]/10 border border-[#00a3ff]/20 flex items-center justify-center shrink-0 text-[#7dd3fc] font-mono font-bold text-sm">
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
                  <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 text-primary">
                    <Icon name="SparklesIcon" size={20} />
                  </div>
                  <div>
                    <h3 className="text-sm font-bold text-white mb-1">
                      Zero-Needle Topical Comfort
                    </h3>
                    <p className="text-sm text-slate-200 leading-relaxed font-normal">
                      Gentle numbing eye drops make the 10-minute outpatient procedure completely
                      comfortable without injections.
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
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#00a3ff]/10 border border-[#00a3ff]/20 text-[#7dd3fc] text-xs font-mono font-semibold uppercase tracking-[0.25em] mb-4">
              Clinical Questions Answered
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-5 tracking-tight">
              Frequently Asked Questions About TECNIS PureSee
            </h2>
            <p className="text-slate-100 text-[15.5px] sm:text-base max-w-xl mx-auto leading-[1.7] font-normal">
              Clear clinical guidance from Board-Certified Surgeons Matthew Marano Jr., MD &amp;
              Sherief Raouf, MD.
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
                      id={`puresee-faq-button-${index}`}
                      aria-controls={`puresee-faq-answer-${index}`}
                      onClick={() => handleFaqClick(index, faq.question)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] focus-visible:ring-2 focus-visible:ring-[#00a3ff] focus-visible:outline-none transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="text-base sm:text-lg font-medium text-foreground">
                        {faq.question}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full border border-white/10 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? 'rotate-180 bg-[#38bdf8] text-[#04080e] font-bold border-[#38bdf8]'
                            : 'text-muted-foreground bg-white/[0.03]'
                        }`}
                      >
                        <Icon name="ChevronDownIcon" size={14} />
                      </div>
                    </button>

                    <div
                      id={`puresee-faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`puresee-faq-button-${index}`}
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
