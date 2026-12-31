'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import VivityPureSeeCallout from '@/components/VivityPureSeeCallout';
import LensContextualLinks from '@/components/seo/LensContextualLinks';
import MedicalReviewBadge from '@/components/seo/MedicalReviewBadge';
import HeroConsultationForm from '@/app/components/HeroConsultationForm';
import { trackEvent } from '@/lib/gtag';
import { handleHorizontalTabKeyDown, handleSpotlightMouseMove, renderFootnoteText } from '@/lib/ui';

interface ComparisonMetric {
  title: string;
  panoptix: string;
  vivity: string;
  puresee: string;
}

const comparisonMetrics: ComparisonMetric[] = [
  {
    title: 'Optical Technology',
    panoptix: 'ENLIGHTEN® NXT Diffractive Trifocal (Concentric Rings) [1, 5]',
    vivity: 'X-WAVE™ Non-Diffractive Wavefront Shaping [2]',
    puresee: 'Proprietary Refractive EDOF Surface Zonal Optics [3]',
  },
  {
    title: 'Light Transmission Efficiency',
    panoptix:
      '94% light utilization (6% light scatter, or 50% less scatter than original 88% PanOptix) [5]',
    vivity: '~100% transmitted light utilization (Non-diffractive, zero light splitting) [2]',
    puresee: '~100% transmitted light (Pure refractive focus, zero diffractive loss) [3]',
  },
  {
    title: 'Near Vision (Reading Books, Menus, Smartwatches)',
    panoptix: 'Dedicated 20/20 Peak at Natural Reading Distance (16 in / 40 cm) [1]',
    vivity: 'Functional Near (~20/32–20/40); readers for fine print [2]',
    puresee: 'Functional Near (~20/32–20/40); readers for fine print [3]',
  },
  {
    title: 'Intermediate Clarity (Computer Screens & Dashboards)',
    panoptix: 'Dedicated 20/20 Peak at Arm’s-Length Screen Distance (24 in / 60 cm) [1]',
    vivity: '20/20 – 20/25 Continuous Arm’s-Length Focus (26 in / 66 cm) [2]',
    puresee: '20/20 – 20/25 Continuous Extended Focus [3]',
  },
  {
    title: 'Distance Clarity (Driving, Outdoor Landscapes)',
    panoptix: '20/20 Binocular Crisp Distance Vision [1]',
    vivity: '20/20 Binocular Crisp Distance Vision [2]',
    puresee: '20/20 Binocular Crisp Distance Vision [3]',
  },
  {
    title: 'Night Glare & Halos Profile',
    panoptix: 'Noticeable diffractive concentric rings during neuroadaptation [1]',
    vivity: 'Exceptional night clarity (<2% severe halos in FDA trials) [2]',
    puresee: 'Minimal glare & halo profile [3]',
  },
  {
    title: 'Neuroadaptation Timeline',
    panoptix: '2 to 8 weeks as visual cortex adapts to trifocal optics [1]',
    vivity: 'Immediate to few days (Continuous wavefront) [2]',
    puresee: 'Immediate to few days (Refractive profile) [3]',
  },
  {
    title: 'Spectacle Independence Rate',
    panoptix: 'Over 85–90%+ complete freedom from reading glasses [1]',
    vivity: 'High freedom for distance/screens; readers for fine print [2]',
    puresee: 'High freedom for distance/screens; readers for fine print [3]',
  },
  {
    title: 'Overall Patient Satisfaction',
    panoptix:
      '99.2% of patients would choose PanOptix again (original PanOptix US FDA PMA questionnaire; Pro studies maturing) [5]',
    vivity: '94%+ high satisfaction in clinical registries [2]',
    puresee: 'High satisfaction in international clinical trials [3]',
  },
];

const faqs = [
  {
    question: 'What makes Clareon PanOptix Pro unique among trifocal lenses?',
    answer:
      'Older trifocals placed screen focus at an awkward 32-inch (80 cm) reach. PanOptix Pro uses ENLIGHTEN® NXT optics (94% light utilization, 50% less scatter than original PanOptix) [5] tuned for natural arm’s-length screen distance (24 in / 60 cm), natural reading distance (16 in / 40 cm), and crisp 20/20 distance [1].',
  },
  {
    question: 'What is the difference between Alcon PanOptix and PanOptix Pro?',
    answer:
      'PanOptix Pro is the next-generation upgrade on Alcon’s Clareon® platform. Using ENLIGHTEN® NXT optics, it delivers 94% light utilization and 50% less light scatter than the original PanOptix trifocal [5] while maintaining the same reading (16 in / 40 cm), screen (24 in / 60 cm), and distance focal points [1].',
  },
  {
    question: 'Will I be able to read books, menus, and phones without glasses?',
    answer:
      'Yes. PanOptix Pro delivers the highest reading independence among FDA-approved IOLs. Over 91% of patients in global meta-analyses achieved complete freedom from glasses across books, menus, labels, and phones (registry data primarily reflects the original PanOptix platform while Pro studies mature) [1].',
  },
  {
    question: 'What is neuroadaptation, and how quickly do night halos fade?',
    answer:
      'Because trifocal optics present near, screen, and distance focus simultaneously, your visual cortex takes 2 to 8 weeks to tune out subtle background rings around headlights [1]. Most patients find night halos mild and effortlessly filtered within weeks.',
  },
  {
    question: 'Does PanOptix Pro correct astigmatism without an extra Toric fee?',
    answer:
      'Yes. Dr. Matthew Marano Jr. and Dr. Sherief Raouf align the Clareon PanOptix Toric IOL [1] using LENSAR ALLY® 3D laser iris registration [7], and include custom Toric correction at $0 extra upgrade fee.',
  },
  {
    question: 'How do I choose between PanOptix Pro and Clareon Vivity?',
    answer:
      'Choose PanOptix Pro if retiring reading glasses for novels, menus, and fine print (16 in / 40 cm) is your #1 goal [1]. Choose Clareon Vivity if you prefer ring-free, crystal-clear night highway vision and don’t mind occasional readers for tiny print [2].',
  },
  {
    question: 'Can a cataract return, or will my PanOptix Pro prescription ever shift?',
    answer:
      'Never. Your clouded biological lens is permanently replaced with Alcon’s 0.0-glistening Clareon® acrylic, an optical polymer that never yellows, clouds, or shifts power for the rest of your life [4, 6].',
  },
  {
    question: 'What does Medicare cover, and what is out of pocket?',
    answer:
      'Medicare Part B and commercial plans cover your core cataract surgery, surgical center facility fee, and anesthesia [8]. Your elective Clareon PanOptix Pro package is $4,100 per eye and ALWAYS includes both the LENSAR ALLY® 3D robotic laser [7] and custom Toric astigmatism correction at $0 extra fee, with 100% HSA/FSA eligibility, 24-month 0% APR financing (~$171/mo per eye), and a written benefit breakdown upfront.',
  },
  {
    question: 'How fast is recovery after PanOptix Pro laser surgery?',
    answer:
      'Performed in ~10 minutes under gentle numbing drops at Ridgedale Surgery Center (zero needles, zero stitches), most patients see vivid brightness within 24 to 48 hours and resume normal daily routines the next day.',
  },
];

export default function PanOptixPageClient() {
  const [selectedDistanceTab, setSelectedDistanceTab] = useState<
    'near' | 'intermediate' | 'distance'
  >('near');
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  useEffect(() => {
    trackEvent({
      action: 'lens_guide_view',
      category: 'Lens Guide',
      label: 'panoptix_pro',
    });
  }, []);

  const handleFaqClick = (index: number, question: string) => {
    const isOpening = activeFaq !== index;
    setActiveFaq(isOpening ? index : null);
    if (isOpening) {
      trackEvent({
        action: 'panoptix_faq_expand',
        category: 'Engagement',
        label: question.slice(0, 60),
      });
    }
  };

  return (
    <div className="flex flex-col w-full">
      {/* ── HERO SECTION: Clinical Authority & Doppelrand Physical Showcase ── */}
      <section
        className="atelier-page-hero relative overflow-hidden pt-[calc(4.6rem+env(safe-area-inset-top,0px))] sm:pt-28 lg:pt-32 pb-12 sm:pb-20 lg:pb-24 border-b border-white/[0.06]"
        style={{ '--hero-aura-rgb': '139, 92, 246' } as React.CSSProperties}
      >
        <div
          className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/35 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {/* Integrated Breadcrumb */}
          <div className="flex items-center pb-2.5 mb-3.5 sm:pb-3.5 sm:mb-8 border-b border-white/[0.06]">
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
              <span className="text-[#ddd6fe] font-medium tracking-wide">
                Clareon® PanOptix® Pro Clinical Guide
              </span>
            </nav>
          </div>

          <div className="grid lg:grid-cols-12 gap-5 sm:gap-12 lg:gap-12 items-start">
            {/* Left Column: Clinical Positioning Copy */}
            <div className="lg:col-span-7 flex flex-col items-start text-left min-w-0">
              {/* Badge */}
              <div className="inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-1.5 rounded-2xl sm:rounded-full bg-[#8b5cf6]/14 border border-[#c4b5fd]/40 text-[#ddd6fe] text-xs font-bold uppercase tracking-[0.12em] sm:tracking-[0.15em] mb-3 sm:mb-4 shadow-[inset_0_1px_0_rgba(221,214,254,0.18)] max-w-full">
                <span className="w-2 h-2 rounded-full bg-[#c4b5fd] shrink-0" aria-hidden="true" />
                <span className="min-w-0 break-words">
                  FDA-Approved Trifocal Optical Innovation
                </span>
              </div>

              <h1 className="font-display text-[clamp(1.85rem,1.25rem+3vw,3.55rem)] font-medium text-foreground leading-[1.08] mb-3 sm:mb-4 tracking-display-tight">
                Clareon<sup className="text-[0.38em] align-super font-normal opacity-80">®</sup>{' '}
                PanOptix<sup className="text-[0.38em] align-super font-normal opacity-80">®</sup>{' '}
                Pro:{' '}
                <span className="font-semibold hero-display-gold block mt-1 pb-0.5">
                  Full-Range Trifocal Clarity
                </span>
              </h1>

              <p className="text-[15px] sm:text-lg text-slate-100 leading-[1.52] sm:leading-[1.65] mb-4 sm:mb-6 max-w-2xl font-normal">
                {renderFootnoteText(
                  'Built for patients ready to leave reading glasses behind [1]. Alcon’s next-generation ENLIGHTEN® NXT trifocal delivers 94% light utilization, cutting scatter in half [5] while putting reading (16 in), screens (24 in), and distant horizons sharply in focus [1]. Custom PanOptix Toric astigmatism correction is included at $0 extra.'
                )}
              </p>

              {/* Mobile Above-the-Fold Primary CTA */}
              <div className="flex lg:hidden w-full mb-4">
                <a
                  href="#booking"
                  onClick={(e) => {
                    e.preventDefault();
                    document.getElementById('booking')?.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="btn-premium-primary w-full inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-extrabold min-h-[48px] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Book PanOptix® Pro Consult</span>
                  <Icon name="ArrowDownIcon" size={14} className="text-black shrink-0" />
                </a>
              </div>

              {/* 4 Clinical Benefit Badges (Laser-Engraved Metric Matrix) */}
              <div className="hero-metric-matrix w-full max-w-xl mb-4 sm:mb-6">
                <div className="grid grid-cols-2 gap-[1px] rounded-[calc(1.125rem-1px)] overflow-hidden bg-white/[0.08]">
                  <div className="hero-metric-cell p-3.5 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-[#8b5cf6]/10 border border-[#8b5cf6]/25 flex items-center justify-center shrink-0 mt-0.5 text-[#c4b5fd]">
                      <Icon name="BoltIcon" size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">
                        94% Light Utilization
                      </p>
                      <p className="text-xs text-slate-200 leading-tight mt-0.5">
                        {renderFootnoteText('50% less scatter vs. original [5]')}
                      </p>
                    </div>
                  </div>

                  <div className="hero-metric-cell p-3.5 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 mt-0.5 text-primary">
                      <Icon name="BookOpenIcon" size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">
                        Natural Reading Peak
                      </p>
                      <p className="text-xs text-slate-200 leading-tight mt-0.5">
                        {renderFootnoteText('Crisp 16 in books, phones & menus [1]')}
                      </p>
                    </div>
                  </div>

                  <div className="hero-metric-cell p-3.5 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center shrink-0 mt-0.5 text-emerald-400">
                      <Icon name="TrophyIcon" size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">
                        99% Patient Satisfaction
                      </p>
                      <p className="text-xs text-slate-200 leading-tight mt-0.5">
                        {renderFootnoteText('US FDA PMA patient survey [5]')}
                      </p>
                    </div>
                  </div>

                  <div className="hero-metric-cell p-3.5 flex items-start gap-3">
                    <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 mt-0.5 text-primary">
                      <Icon name="SparklesIcon" size={16} />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white uppercase tracking-wider">
                        Toric Astigmatism Included
                      </p>
                      <p className="text-xs text-slate-200 leading-tight mt-0.5">
                        $0 extra fee on premium IOLs
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Compact Real Lens Visual & Medicare Inclusion Strip */}
              <div className="luxury-glass-card w-full max-w-xl mb-5 rounded-2xl p-3.5 flex items-center gap-3.5 overflow-hidden">
                <div className="specular-top-light" aria-hidden="true" />
                <div className="relative w-16 h-16 rounded-2xl overflow-hidden border border-[#8b5cf6]/40 bg-[#07080b] shrink-0">
                  <AppImage
                    src="/assets/images/panoptix_iol_real.jpg"
                    alt="Clareon PanOptix Pro Trifocal IOL with real ENLIGHTEN NXT optical rings and STABLEFORCE haptics"
                    fill
                    priority={true}
                    sizes="64px"
                    className="object-cover"
                  />
                </div>
                <p className="text-xs sm:text-[13px] text-slate-200 leading-snug">
                  <strong className="text-white font-semibold">Medicare Covers Core Surgery</strong>{' '}
                  · $4,100/eye all-inclusive (LENSAR ALLY® Laser &amp; Toric included, ~$171/mo 0%
                  APR) · Written quote upfront
                </p>
              </div>

              <MedicalReviewBadge compact />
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
                    externalLensKey="panoptix"
                    heading="Book Your PanOptix® Pro Consult"
                    submitLabel="Book My PanOptix Consult"
                    sourceTag="PanOptix Hero Form"
                    idPrefix="panoptix-hero"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── SECTION 1: THE OPTICAL PHYSICS OF ENLIGHTEN® NXT TECHNOLOGY ── */}
      <section
        id="enlighten"
        className="py-20 sm:py-28 lg:py-32 relative overflow-x-clip bg-section-physics scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="absolute inset-0 texture-ray-grid opacity-30 pointer-events-none" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] rounded-full pointer-events-none"
          style={{
            background:
              'radial-gradient(ellipse at center, rgba(139, 92, 246, 0.06) 0%, rgba(197, 160, 89, 0.05) 45%, transparent 70%)',
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
            <div className="atelier-kicker mb-4 border-[#c4b5fd]/35 text-[#ddd6fe]">
              Optical Physics &amp; Bio-Engineering
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
              How ENLIGHTEN® NXT Delivers 94% Light Utilization
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              {renderFootnoteText(
                'While purely refractive lenses like TECNIS PureSee transmit ~100% of light by avoiding diffractive rings, the original AcrySof/Clareon PanOptix delivered 88% light utilization (12% scatter). Launched in the US in May 2025, Alcon’s proprietary ENLIGHTEN® NXT optical system delivers 94% light utilization with just 6% light scatter (50% less scatter than the original PanOptix) while distributing sharp focus seamlessly across distance, arm’s-length screens (24 inches / 60 cm), and natural reading distance (16 inches / 40 cm) [5].'
              )}
            </p>
          </div>

          {/* 3 Physics Pillars Grid (Doppelrand Nested Architecture) */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12">
            {/* Pillar 1 */}
            <div
              onMouseMove={handleSpotlightMouseMove}
              className="pointer-sheen-card atelier-vitrine group"
            >
              <div className="atelier-vitrine-core h-full p-7 sm:p-8 flex flex-col justify-between overflow-hidden">
                <div className="specular-top-light" aria-hidden="true" />
                <div className="w-12 h-12 rounded-2xl bg-[#8b5cf6]/10 border border-[#8b5cf6]/25 flex items-center justify-center mb-6 text-[#c4b5fd]">
                  <Icon name="ComputerDesktopIcon" size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    1. Arm’s-Length Screen Focus (24 in / 60 cm)
                  </h3>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] font-normal">
                    {renderFootnoteText(
                      'Unlike older trifocals set for an awkward 32-inch (80 cm) reach, PanOptix Pro places intermediate focus at natural arm’s-length screen distance (24 inches / 60 cm), ideal for computer monitors, tablets, and car instrument panels [1].'
                    )}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/[0.06] text-xs font-bold text-[#c4b5fd] uppercase tracking-[0.14em] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#8b5cf6]" />
                  Natural Ergonomic Comfort
                </div>
              </div>
            </div>

            {/* Pillar 2 */}
            <div
              onMouseMove={handleSpotlightMouseMove}
              className="pointer-sheen-card atelier-vitrine group"
            >
              <div className="atelier-vitrine-core h-full p-7 sm:p-8 flex flex-col justify-between overflow-hidden">
                <div className="specular-top-light" aria-hidden="true" />
                <div className="w-12 h-12 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center mb-6 text-primary">
                  <Icon name="BookOpenIcon" size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    2. Natural Reading Focus (16 in / 40 cm)
                  </h3>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] font-normal">
                    {renderFootnoteText(
                      'A dedicated focal point at natural reading distance (16 inches / 40 cm) delivers crisp 20/20 to 20/25 vision for paperback books, smartwatches, text messages, and menus without reading glasses [1].'
                    )}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/[0.06] text-xs font-bold text-primary uppercase tracking-[0.14em] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-primary" />
                  High Spectacle Independence
                </div>
              </div>
            </div>

            {/* Pillar 3 */}
            <div
              onMouseMove={handleSpotlightMouseMove}
              className="pointer-sheen-card atelier-vitrine group"
            >
              <div className="atelier-vitrine-core h-full p-7 sm:p-8 flex flex-col justify-between overflow-hidden">
                <div className="specular-top-light" aria-hidden="true" />
                <div className="w-12 h-12 rounded-2xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center mb-6 text-emerald-400">
                  <Icon name="SparklesIcon" size={22} />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground mb-3">
                    3. Clareon® 0.0 Glistening Acrylic
                  </h3>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] font-normal">
                    {renderFootnoteText(
                      'Cast from Alcon’s purest hydrophobic acrylic polymer. Tested to yield a 0.0 glistening grade for lifelong optical clarity with blue-light filtering chromophores [6].'
                    )}
                  </p>
                </div>
                <div className="mt-8 pt-4 border-t border-white/[0.06] text-xs font-bold text-emerald-400 uppercase tracking-[0.14em] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  Permanent Clarity Guarantee
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" aria-hidden="true" />

      {/* ── SECTION 2: 3-DISTANCE VISION SIMULATOR (Doppelrand Lab Viewport) ── */}
      <section
        id="simulator"
        className="py-20 sm:py-28 lg:py-32 relative overflow-x-clip bg-section-simulator scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
            <div className="atelier-kicker mb-4 border-[#c4b5fd]/35 text-[#ddd6fe]">
              Real-World Vision Simulator
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
              Experience the Full Visual Range of PanOptix Pro
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              Toggle between near, intermediate, and distance focal points to preview the visual
              acuity achieved with Clareon PanOptix Pro trifocal optics.
            </p>
          </div>

          {/* Interactive Distance Tabs Container (Doppelrand Lab Apparatus) */}
          <div className="max-w-4xl mx-auto atelier-vitrine-featured">
            <div className="atelier-vitrine-core p-6 sm:p-10 overflow-hidden">
              <div className="specular-top-light" aria-hidden="true" />
              {/* Tab Navigation */}
              <div
                role="tablist"
                aria-label="Visual acuity by distance"
                className="grid grid-cols-3 md:flex items-stretch md:items-center justify-center gap-1 md:gap-2 mb-8 sm:mb-10 p-1.5 rounded-2xl md:rounded-full bg-black/60 border border-white/10 max-w-2xl mx-auto"
              >
                <button
                  type="button"
                  id="panoptix-tab-near"
                  role="tab"
                  aria-selected={selectedDistanceTab === 'near'}
                  aria-controls="panoptix-panel-near"
                  tabIndex={selectedDistanceTab === 'near' ? 0 : -1}
                  onKeyDown={(e) =>
                    handleHorizontalTabKeyDown(
                      e,
                      0,
                      3,
                      (nextIdx) => {
                        const nextTab = (['near', 'intermediate', 'distance'] as const)[nextIdx];
                        setSelectedDistanceTab(nextTab);
                        trackEvent({
                          action: 'panoptix_simulator_tab',
                          category: 'Engagement',
                          label: nextTab,
                        });
                      },
                      (i) => `panoptix-tab-${(['near', 'intermediate', 'distance'] as const)[i]}`
                    )
                  }
                  onClick={() => {
                    setSelectedDistanceTab('near');
                    trackEvent({
                      action: 'panoptix_simulator_tab',
                      category: 'Engagement',
                      label: 'near',
                    });
                  }}
                  className={`md:flex-1 min-h-[48px] py-2.5 md:py-3 px-2 md:px-4 rounded-xl md:rounded-full text-xs font-mono font-bold uppercase tracking-wide md:tracking-wider whitespace-nowrap transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 touch-manipulation active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                    selectedDistanceTab === 'near'
                      ? 'btn-premium-primary text-black'
                      : 'text-slate-200 hover:text-foreground hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="md:hidden">Reading</span>
                  <span className="hidden md:inline">1. Reading (16&quot; / 40 cm)</span>
                </button>
                <button
                  type="button"
                  id="panoptix-tab-intermediate"
                  role="tab"
                  aria-selected={selectedDistanceTab === 'intermediate'}
                  aria-controls="panoptix-panel-intermediate"
                  tabIndex={selectedDistanceTab === 'intermediate' ? 0 : -1}
                  onKeyDown={(e) =>
                    handleHorizontalTabKeyDown(
                      e,
                      1,
                      3,
                      (nextIdx) => {
                        const nextTab = (['near', 'intermediate', 'distance'] as const)[nextIdx];
                        setSelectedDistanceTab(nextTab);
                        trackEvent({
                          action: 'panoptix_simulator_tab',
                          category: 'Engagement',
                          label: nextTab,
                        });
                      },
                      (i) => `panoptix-tab-${(['near', 'intermediate', 'distance'] as const)[i]}`
                    )
                  }
                  onClick={() => {
                    setSelectedDistanceTab('intermediate');
                    trackEvent({
                      action: 'panoptix_simulator_tab',
                      category: 'Engagement',
                      label: 'intermediate',
                    });
                  }}
                  className={`md:flex-1 min-h-[48px] py-2.5 md:py-3 px-2 md:px-4 rounded-xl md:rounded-full text-xs font-mono font-bold uppercase tracking-wide md:tracking-wider whitespace-nowrap transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 touch-manipulation active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                    selectedDistanceTab === 'intermediate'
                      ? 'btn-premium-primary text-black'
                      : 'text-slate-200 hover:text-foreground hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="md:hidden">Screens</span>
                  <span className="hidden md:inline">2. Screens (24&quot; / 60 cm)</span>
                </button>
                <button
                  type="button"
                  id="panoptix-tab-distance"
                  role="tab"
                  aria-selected={selectedDistanceTab === 'distance'}
                  aria-controls="panoptix-panel-distance"
                  tabIndex={selectedDistanceTab === 'distance' ? 0 : -1}
                  onKeyDown={(e) =>
                    handleHorizontalTabKeyDown(
                      e,
                      2,
                      3,
                      (nextIdx) => {
                        const nextTab = (['near', 'intermediate', 'distance'] as const)[nextIdx];
                        setSelectedDistanceTab(nextTab);
                        trackEvent({
                          action: 'panoptix_simulator_tab',
                          category: 'Engagement',
                          label: nextTab,
                        });
                      },
                      (i) => `panoptix-tab-${(['near', 'intermediate', 'distance'] as const)[i]}`
                    )
                  }
                  onClick={() => {
                    setSelectedDistanceTab('distance');
                    trackEvent({
                      action: 'panoptix_simulator_tab',
                      category: 'Engagement',
                      label: 'distance',
                    });
                  }}
                  className={`md:flex-1 min-h-[48px] py-2.5 md:py-3 px-2 md:px-4 rounded-xl md:rounded-full text-xs font-mono font-bold uppercase tracking-wide md:tracking-wider whitespace-nowrap transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 touch-manipulation active:scale-[0.98] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                    selectedDistanceTab === 'distance'
                      ? 'btn-premium-primary text-black'
                      : 'text-slate-200 hover:text-foreground hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="md:hidden">Distance</span>
                  <span className="hidden md:inline">3. Distance (20 ft+)</span>
                </button>
              </div>

              {/* Active Distance Detail */}
              {selectedDistanceTab === 'near' && (
                <div
                  id="panoptix-panel-near"
                  role="tabpanel"
                  aria-labelledby="panoptix-tab-near"
                  className="grid md:grid-cols-2 gap-8 items-center animate-fade-in"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-mono font-bold uppercase tracking-wider mb-4">
                      20/20 at Natural Reading Distance (16 in / 40 cm)
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-foreground mb-4">
                      Near Vision: Novels, Smartphones &amp; Menus
                    </h3>
                    <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base mb-6 font-normal">
                      {renderFootnoteText(
                        'PanOptix Pro provides a dedicated focal peak at natural reading distance (16 inches / 40 cm). Over 85–90% of patients report never needing reading glasses for paperback books, restaurant menus, medication labels, or texting on smart devices [1].'
                      )}
                    </p>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-foreground/90 font-medium">
                      <li className="flex items-center gap-2.5">
                        <Icon name="CheckCircleIcon" size={16} className="text-primary shrink-0" />
                        <span>Comfortable prolonged reading in bed without reading glasses</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Icon name="CheckCircleIcon" size={16} className="text-primary shrink-0" />
                        <span>Smartphones, smartwatches, sewing, and close hobby work</span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                    <AppImage
                      src="/assets/images/panoptix_day_near_pro.jpg"
                      alt="Clareon PanOptix Pro crisp daytime near reading simulation"
                      fill
                      sizes="(max-width: 768px) 92vw, 560px"
                      className="object-cover"
                    />
                    <div className="absolute bottom-3 left-3 bg-[#05070c]/90 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-primary border border-white/10">
                      Reading: 20/20 (16 in / 40 cm)
                    </div>
                  </div>
                </div>
              )}

              {selectedDistanceTab === 'intermediate' && (
                <div
                  id="panoptix-panel-intermediate"
                  role="tabpanel"
                  aria-labelledby="panoptix-tab-intermediate"
                  className="grid md:grid-cols-2 gap-8 items-center animate-fade-in"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-[#8b5cf6]/10 border border-[#8b5cf6]/30 text-[#c4b5fd] text-xs font-mono font-bold uppercase tracking-wider mb-4">
                      20/20 at Arm’s-Length Distance (24 in / 60 cm)
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-foreground mb-4">
                      Intermediate: Laptop Screens &amp; Car Dashboards
                    </h3>
                    <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base mb-6 font-normal">
                      {renderFootnoteText(
                        'Tuned for natural arm’s-length screen distance (24 inches / 60 cm), PanOptix Pro lets you work comfortably on laptops and desktop monitors and read GPS maps and car speedometers without eye strain [1].'
                      )}
                    </p>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-foreground/90 font-medium">
                      <li className="flex items-center gap-2.5">
                        <Icon
                          name="CheckCircleIcon"
                          size={16}
                          className="text-[#c4b5fd] shrink-0"
                        />
                        <span>All-day computer work, zoom meetings, and spreadsheets</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Icon
                          name="CheckCircleIcon"
                          size={16}
                          className="text-[#c4b5fd] shrink-0"
                        />
                        <span>Automotive dashboard instruments and GPS navigation</span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                    <AppImage
                      src="/assets/images/sharp_day_intermediate_pro.jpg"
                      alt="Clareon PanOptix Pro daytime intermediate computer and dashboard simulation"
                      fill
                      sizes="(max-width: 768px) 92vw, 560px"
                      className="object-cover"
                    />
                    <div className="absolute bottom-3 left-3 bg-[#05070c]/90 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-[#c4b5fd] border border-white/10">
                      Screens: 20/20 (24 in / 60 cm)
                    </div>
                  </div>
                </div>
              )}

              {selectedDistanceTab === 'distance' && (
                <div
                  id="panoptix-panel-distance"
                  role="tabpanel"
                  aria-labelledby="panoptix-tab-distance"
                  className="grid md:grid-cols-2 gap-8 items-center animate-fade-in"
                >
                  <div>
                    <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-xs font-mono font-bold uppercase tracking-wider mb-4">
                      Visual Acuity: 20/20 Crisp
                    </div>
                    <h3 className="font-display text-2xl sm:text-3xl font-medium text-foreground mb-4">
                      Distance Vision: Driving, Golf &amp; Landscapes
                    </h3>
                    <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base mb-6 font-normal">
                      {renderFootnoteText(
                        'PanOptix delivers crisp 20/20 distance clarity for daytime highway driving, theater, watching sports, and tracking golf ball flight [1].'
                      )}
                    </p>
                    <ul className="space-y-2.5 text-xs sm:text-sm text-foreground/90 font-medium">
                      <li className="flex items-center gap-2.5">
                        <Icon
                          name="CheckCircleIcon"
                          size={16}
                          className="text-emerald-400 shrink-0"
                        />
                        <span>Daytime highway navigation, road signs, and scenery</span>
                      </li>
                      <li className="flex items-center gap-2.5">
                        <Icon
                          name="CheckCircleIcon"
                          size={16}
                          className="text-emerald-400 shrink-0"
                        />
                        <span>Golf ball trajectory, tennis, and spectator sports</span>
                      </li>
                    </ul>
                  </div>
                  <div className="relative aspect-video rounded-2xl overflow-hidden border border-white/10 shadow-xl">
                    <AppImage
                      src="/assets/images/day_driving_pro.jpg"
                      alt="Clareon PanOptix Pro daytime clear distance driving simulation"
                      fill
                      sizes="(max-width: 768px) 92vw, 560px"
                      className="object-cover"
                    />
                    <div className="absolute bottom-3 left-3 bg-[#05070c]/90 px-3.5 py-1.5 rounded-full text-xs font-mono font-bold text-emerald-400 border border-white/10">
                      Distance: 20/20 Clarity
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" aria-hidden="true" />

      {/* ── SECTION 3: 3-WAY HEAD-TO-HEAD COMPARISON (PANOPTIX vs VIVITY vs PURESEE) ── */}
      <section
        id="comparison"
        className="py-20 sm:py-28 lg:py-32 relative overflow-x-clip bg-section-education scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="absolute inset-0 texture-fresnel-rings opacity-35 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
            <div className="atelier-kicker mb-4 border-[#c4b5fd]/35 text-[#ddd6fe]">
              Head-to-Head Comparison
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
              PanOptix® Pro vs. Clareon® Vivity® vs. TECNIS PureSee™
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              Explore how trifocal diffractive optics differ from non-diffractive EDOF and pure
              refractive designs so you choose with complete clinical confidence.
            </p>
          </div>

          {/* 3 Summary Cards (Doppelrand Architecture with PanOptix Spotlight) */}
          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-14 pt-4">
            {/* PanOptix Card (Featured Spotlight) */}
            <div className="atelier-vitrine-featured relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full bg-[#c4b5fd] text-[#090714] text-xs font-bold uppercase tracking-[0.14em] whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
                Full Trifocal Range
              </div>
              <div className="atelier-vitrine-core h-full p-7 sm:p-8 flex flex-col justify-between overflow-hidden">
                <div className="specular-top-light" aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-bold text-[#c4b5fd] mt-2 mb-1">PanOptix® Pro</h3>
                  <p className="text-xs font-semibold text-white/80 uppercase tracking-wider mb-4">
                    Trifocal Diffractive IOL
                  </p>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] mb-6 font-normal">
                    Best for patients whose highest priority is reading novels, menus, and
                    smartphones without glasses, and are comfortable with brief neuroadaptation.
                  </p>
                </div>
                <div className="space-y-2 pt-4 border-t border-white/[0.08] text-xs">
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
                  <div className="flex justify-between py-1">
                    <span className="text-muted-foreground">Night Glare Profile:</span>
                    <span className="font-medium text-amber-400 font-mono">
                      {renderFootnoteText('Diffractive rings [1]')}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Vivity Card */}
            <div className="atelier-vitrine relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full bg-primary text-[#060709] text-xs font-bold uppercase tracking-[0.14em] whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
                Non-Diffractive EDOF
              </div>
              <div className="atelier-vitrine-core h-full p-7 sm:p-8 flex flex-col justify-between overflow-hidden">
                <div className="specular-top-light" aria-hidden="true" />
                <div>
                  <h3 className="text-xl font-bold text-primary mt-2 mb-1">Clareon® Vivity®</h3>
                  <p className="text-xs font-semibold text-white/80 uppercase tracking-wider mb-4">
                    Extended Depth of Focus (EDOF)
                  </p>
                  <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] mb-6 font-normal">
                    Best for frequent night drivers and screen workers wanting continuous
                    intermediate focus with an exceptional low-glare night safety profile.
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

            {/* PureSee Card */}
            <div className="atelier-vitrine relative">
              <div className="absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full bg-[#38bdf8] text-[#04080e] text-xs font-bold uppercase tracking-[0.14em] whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.6)]">
                Latest EDOF
              </div>
              <div className="atelier-vitrine-core h-full p-7 sm:p-8 flex flex-col justify-between overflow-hidden">
                <div className="specular-top-light" aria-hidden="true" />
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
                    <span className="text-muted-foreground">Intermediate Focus:</span>
                    <span className="font-bold text-primary font-mono">
                      {renderFootnoteText('20/20 to 20/25 [3]')}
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
                  <div className="rounded-xl bg-[#8b5cf6]/[0.12] border border-[#a78bfa]/40 p-2.5">
                    <span className="block text-xs font-mono font-bold uppercase tracking-wider text-[#ddd6fe] mb-0.5">
                      Clareon® PanOptix® Pro
                    </span>
                    <span className="text-white font-medium leading-snug block">
                      {renderFootnoteText(row.panoptix)}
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
          <div className="hidden md:block atelier-table-shell">
            <div className="atelier-table-core">
              <div className="specular-top-light" aria-hidden="true" />
              <table className="w-full text-left border-collapse min-w-[720px]">
                <caption className="sr-only">
                  Clinical comparison of PanOptix Pro, Clareon Vivity, and TECNIS PureSee
                  intraocular lenses
                </caption>
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    <th
                      scope="col"
                      className="p-5 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground w-1/4"
                    >
                      Comparison Parameter
                    </th>
                    <th
                      scope="col"
                      className="p-5 text-xs font-bold uppercase tracking-[0.12em] text-[#ddd6fe] w-1/4 bg-[#8b5cf6]/[0.1] border-x border-[#c4b5fd]/35"
                    >
                      PanOptix® Pro
                    </th>
                    <th
                      scope="col"
                      className="p-5 text-xs font-bold uppercase tracking-[0.12em] text-primary w-1/4"
                    >
                      Clareon® Vivity®
                    </th>
                    <th
                      scope="col"
                      className="p-5 text-xs font-bold uppercase tracking-[0.12em] text-[#7dd3fc] w-1/4"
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
                      <td className="p-5 text-[#c4b5fd] font-medium bg-[#8b5cf6]/[0.03] border-x border-[#8b5cf6]/20 text-xs sm:text-[13px]">
                        {renderFootnoteText(row.panoptix)}
                      </td>
                      <td className="p-5 text-slate-100 font-normal text-sm sm:text-[13px]">
                        {renderFootnoteText(row.vivity)}
                      </td>
                      <td className="p-5 text-slate-100 font-normal text-sm sm:text-[13px]">
                        {renderFootnoteText(row.puresee)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <VivityPureSeeCallout />
          <LensContextualLinks lensName="PanOptix Pro" />
        </div>
      </section>

      <hr className="section-divider" aria-hidden="true" />

      {/* ── SECTION 4: CANDIDATE PROFILES & LIFESTYLE SUITABILITY (Double-Bezel Dual Cards) ── */}
      <section
        id="candidates"
        className="py-20 sm:py-28 lg:py-32 relative overflow-x-clip bg-section-candidacy scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="absolute inset-0 texture-integrity-mesh opacity-35 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
            <div className="atelier-kicker mb-4 border-[#c4b5fd]/35 text-[#ddd6fe]">
              Patient Matching
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
              Is Clareon PanOptix Pro the Right Choice for You?
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              Dr. Matthew Marano Jr. and Dr. Sherief Raouf evaluate your lifestyle habits, hobbies,
              and corneal measurements before recommending an advanced intraocular lens.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
            {/* Left: When PanOptix is Ideal */}
            <div className="atelier-vitrine">
              <div className="atelier-vitrine-core h-full p-7 sm:p-9 flex flex-col justify-between overflow-hidden">
                <div className="specular-top-light" aria-hidden="true" />
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-[#a78bfa]/75 via-[#8b5cf6]/40 to-transparent pointer-events-none"
                />
                <div>
                  <div className="flex items-center gap-3.5 mb-8">
                    <div className="w-11 h-11 rounded-2xl bg-[#8b5cf6]/10 border border-[#8b5cf6]/20 flex items-center justify-center shrink-0 text-[#c4b5fd]">
                      <Icon name="CheckCircleIcon" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">
                        You Are an Ideal PanOptix Candidate If:
                      </h3>
                      <p className="text-xs text-[#c4b5fd]/90 font-mono uppercase tracking-wider">
                        Maximum reading independence
                      </p>
                    </div>
                  </div>

                  <ul className="space-y-4 text-sm sm:text-[15px] text-slate-100 font-normal leading-relaxed">
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#a78bfa] mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">
                          Avid Reader &amp; Mobile User:
                        </strong>{' '}
                        You read books in bed, review documents, text on smartphones, and want to
                        discard reading glasses.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#a78bfa] mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">Close Hobbyist:</strong> You
                        enjoy cooking, baking, sewing, crafts, woodworking, or card games that
                        demand sharp near detail.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#a78bfa] mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">
                          Office &amp; Multi-Screen Professional:
                        </strong>{' '}
                        You work across desktop monitors, laptops, and tablets throughout the day.
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#a78bfa] mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">
                          Healthy Cornea &amp; Retina:
                        </strong>{' '}
                        Normal macular health with desire for full-range trifocal visual freedom.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>

            {/* Right: When Another Lens is Better */}
            <div className="atelier-vitrine">
              <div className="atelier-vitrine-core h-full p-7 sm:p-9 flex flex-col justify-between overflow-hidden">
                <div className="specular-top-light" aria-hidden="true" />
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-primary/70 via-primary/35 to-transparent pointer-events-none"
                />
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
                          Professional Night Driver:
                        </strong>{' '}
                        {renderFootnoteText(
                          'If you are a commercial driver, pilot, or highly sensitive to night halos, Clareon Vivity is typically recommended [2].'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">Prefer Refractive EDOF:</strong>{' '}
                        {renderFootnoteText(
                          'Patients interested in Johnson & Johnson’s refractive EDOF design can evaluate the TECNIS PureSee [3].'
                        )}
                      </span>
                    </li>
                    <li className="flex items-start gap-3">
                      <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                      <span>
                        <strong className="text-white font-medium">
                          Advanced Macular Disease:
                        </strong>{' '}
                        Patients with significant macular degeneration or diabetic retinopathy are
                        best served by standard monofocal IOLs.
                      </span>
                    </li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" aria-hidden="true" />

      {/* ── SECTION 5: ASTIGMATISM & TORIC CORRECTION WITH LENSAR ALLY ── */}
      <section className="py-20 sm:py-28 lg:py-32 relative overflow-x-clip bg-section-lensar">
        <div className="absolute inset-0 texture-laser-reticle opacity-35 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <div className="atelier-kicker mb-4 border-[#c4b5fd]/35 text-[#ddd6fe]">
                Precision Astigmatism Alignment
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
                Clareon<sup>®</sup> PanOptix<sup>®</sup> Toric +{' '}
                <span className="font-semibold text-gradient-primary">
                  LENSAR ALLY<sup>®</sup> Laser
                </span>
              </h2>
              <p className="text-base text-slate-100 leading-[1.7] mb-8 font-normal max-w-xl">
                {renderFootnoteText(
                  'Corneal astigmatism blurs incoming light focus and softens visual detail if left uncorrected. Dr. Marano and Dr. Raouf combine the Clareon PanOptix Toric IOL [1] with the LENSAR ALLY® Femtosecond Laser to create micro-precise arcuate incisions and position the lens precisely along your eye’s steep axis [7].'
                )}
              </p>
              <div className="p-1 rounded-2xl bg-gradient-to-r from-[#8b5cf6]/30 to-transparent border border-[#8b5cf6]/30 shadow-lg mb-4 max-w-xl">
                <div className="p-4 rounded-[calc(1rem-2px)] bg-[#0a0c12] flex items-center gap-3.5">
                  <Icon name="SparklesIcon" size={24} className="text-[#c4b5fd] shrink-0" />
                  <p className="text-sm font-medium text-white leading-relaxed">
                    <strong className="text-[#c4b5fd] font-bold">
                      Laser &amp; Astigmatism Included ($0 Extra):
                    </strong>{' '}
                    {renderFootnoteText(
                      'Every Clareon® PanOptix® Pro package includes both the LENSAR ALLY® 3D robotic laser and custom Toric astigmatism correction (over 60% of patients qualify) [7] at $0 additional fee.'
                    )}
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              <div className="atelier-vitrine">
                <div className="atelier-vitrine-core p-5 flex items-start gap-4 overflow-hidden">
                  <div className="specular-top-light" aria-hidden="true" />
                  <div className="w-11 h-11 rounded-xl bg-[#8b5cf6]/15 border border-[#c4b5fd]/30 flex items-center justify-center shrink-0 text-[#ddd6fe] font-bold text-sm">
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

              <div className="atelier-vitrine">
                <div className="atelier-vitrine-core p-5 flex items-start gap-4 overflow-hidden">
                  <div className="specular-top-light" aria-hidden="true" />
                  <div className="w-11 h-11 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 text-primary">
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

      <hr className="section-divider" aria-hidden="true" />

      {/* ── SECTION 6: FREQUENTLY ASKED QUESTIONS (Double-Bezel Accordions) ── */}
      <section
        id="faq"
        className="py-20 sm:py-28 lg:py-32 relative overflow-x-clip bg-section-faq scroll-mt-24 sm:scroll-mt-28"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 texture-architectural-columns opacity-40 pointer-events-none"
        />
        <span id="faqs" className="sr-only top-0 left-0" aria-hidden="true" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 sm:mb-20">
            <div className="atelier-kicker mb-4 border-[#c4b5fd]/35 text-[#ddd6fe]">
              Clinical Questions Answered
            </div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-5 tracking-tight">
              Frequently Asked Questions About PanOptix Pro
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
                  className={isOpen ? 'atelier-vitrine-featured' : 'atelier-vitrine'}
                >
                  <div className="atelier-vitrine-core overflow-hidden">
                    <div className="specular-top-light" aria-hidden="true" />
                    {isOpen && (
                      <div
                        aria-hidden="true"
                        className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-gradient-to-b from-[#ddd6fe] via-[#8b5cf6] to-[#c4b5fd]"
                      />
                    )}
                    <button
                      type="button"
                      id={`panoptix-faq-button-${index}`}
                      aria-controls={`panoptix-faq-answer-${index}`}
                      onClick={() => handleFaqClick(index, faq.question)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] focus-visible:ring-2 focus-visible:ring-[#8b5cf6] focus-visible:outline-none transition-colors"
                      aria-expanded={isOpen}
                    >
                      <span className="text-base sm:text-lg font-medium text-foreground">
                        {faq.question}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full border border-white/10 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? 'rotate-180 bg-[#c4b5fd] text-[#090714] font-bold border-[#c4b5fd]'
                            : 'text-muted-foreground bg-white/[0.03]'
                        }`}
                      >
                        <Icon name="ChevronDownIcon" size={14} />
                      </div>
                    </button>

                    <div
                      id={`panoptix-faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`panoptix-faq-button-${index}`}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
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
