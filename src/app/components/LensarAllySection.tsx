'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import AppImage from '@/components/ui/AppImage';
import styles from './LensarAllySection.module.css';
import { trackEvent } from '@/lib/gtag';
import { handleHorizontalTabKeyDown, handleSpotlightMouseMove, renderFootnoteText } from '@/lib/ui';

const PATIENT_BENEFITS = [
  {
    icon: 'HeartIcon',
    title: 'Gentler on Delicate Tissue',
    desc: 'Cool femtosecond laser pulses pre-soften the cataract before removal, cutting ultrasound energy by up to 50% for calmer eyes and faster 24–48 hour clarity [7].',
    metric: 'Up to 50% less energy',
  },
  {
    icon: 'SparklesIcon',
    title: 'Pinpoint Lens Centering',
    desc: 'Handheld incisions vary by touch. ALLY creates a computer-guided circular opening so your multi-distance lens locks into exact optical center [7].',
    metric: 'Computer-guided centering',
  },
  {
    icon: 'BuildingOfficeIcon',
    title: 'Seamless Single-Suite Comfort',
    desc: 'No transferring between rooms or surgical beds. Imaging, laser softening, and lens placement happen smoothly in one quiet Ridgedale suite in ~10 minutes.',
    metric: 'Zero room transfers',
  },
];

const SURGEON_BENEFITS = [
  {
    icon: 'EyeIcon',
    title: 'Augmented Reality™ 3D Biometry',
    desc: 'Builds a live 3D reconstruction of your anterior chamber, giving Dr. Marano and Dr. Raouf micron-level depth guidance throughout every second of surgery [7].',
    metric: 'Live 3D anatomy map',
  },
  {
    icon: 'BoltIcon',
    title: 'Adaptive Cataract Density Profiling',
    desc: 'Quantifies cataract hardness in real time and tailors laser fragmentation patterns automatically for the gentlest possible removal [7].',
    metric: 'Real-time density scan',
  },
  {
    icon: 'ScaleIcon',
    title: 'Digital Toric Axis Lock',
    desc: 'Projects digital alignment guides directly onto your iris, compensating for natural eye rotation when you lie down so astigmatism correction lands on the exact degree [7].',
    metric: 'Exact-degree orientation',
  },
];

export default function LensarAllySection() {
  const [activeTab, setActiveTab] = useState<'patient' | 'surgeon'>('patient');

  const handleTabChange = (tab: 'patient' | 'surgeon') => {
    setActiveTab(tab);
    trackEvent({
      action: 'lensar_tab_click',
      category: 'Engagement',
      label: tab,
    });
  };

  const activeBenefits = activeTab === 'patient' ? PATIENT_BENEFITS : SURGEON_BENEFITS;

  return (
    <section
      id="lensar-ally"
      className="py-12 sm:py-20 lg:py-24 relative overflow-x-clip bg-section-lensar border-t border-white/[0.04] scroll-mt-24 sm:scroll-mt-28 content-auto"
    >
      {/* Robotic surgical suite femtosecond laser reticle texture */}
      <div className="absolute inset-0 texture-laser-reticle opacity-50 pointer-events-none" />

      {/* Surgical Laser Suite Directional Lighting & Horizontal Scan Horizon (Zero hard edges) */}
      <div className="absolute top-0 right-0 w-full h-[550px] bg-gradient-to-bl from-sky-500/[0.07] via-sky-500/[0.015] to-transparent pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-full h-[450px] bg-gradient-to-tr from-primary/[0.05] via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 top-1/3 h-[1px] bg-gradient-to-r from-transparent via-sky-400/20 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-10 sm:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-primary mb-3">
            Surgical Innovation
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal sm:font-medium text-foreground leading-tight mb-5">
            <span className="block font-extrabold mb-1">
              LENSAR ALLY<sup>®</sup>
            </span>
            <span className="block font-semibold text-gradient-primary pb-1.5 sm:pb-2.5">
              Adaptive Cataract Treatment System
            </span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-3xl mx-auto leading-relaxed">
            Standard surgery relies on handheld blades. LENSAR ALLY® replaces manual incisions with
            3D imaging and cool femtosecond laser pulses,{' '}
            <strong className="text-foreground">
              included on every premium lens procedure so Dr. Marano and Dr. Raouf lock your optic
              into exact focal center.
            </strong>
          </p>
        </div>

        {/* Dynamic perspective selector */}
        <div className="flex justify-center mb-8 sm:mb-14">
          <div
            role="tablist"
            aria-label="LENSAR ALLY perspective"
            className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex p-1.5 rounded-2xl bg-[#0d111d]/95 border border-white/[0.08] gap-1"
          >
            <button
              id="lensar-tab-patient"
              type="button"
              role="tab"
              aria-selected={activeTab === 'patient'}
              aria-controls="lensar-benefits-panel"
              tabIndex={activeTab === 'patient' ? 0 : -1}
              onKeyDown={(e) =>
                handleHorizontalTabKeyDown(
                  e,
                  0,
                  2,
                  (nextIdx) => handleTabChange(nextIdx === 0 ? 'patient' : 'surgeon'),
                  (i) => (i === 0 ? 'lensar-tab-patient' : 'lensar-tab-surgeon')
                )
              }
              onClick={() => handleTabChange('patient')}
              className={`px-3 sm:px-6 py-3 min-h-[48px] rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-colors duration-300 flex items-center justify-center gap-2 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                activeTab === 'patient'
                  ? 'bg-primary text-[#000000] shadow-[0_0_20px_rgba(197,160,89,0.25)]'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              <Icon
                name="UserIcon"
                size={16}
                variant={activeTab === 'patient' ? 'solid' : 'outline'}
                className={
                  activeTab === 'patient' ? 'text-black shrink-0' : 'text-primary shrink-0'
                }
              />
              <span>Patient Experience</span>
            </button>
            <button
              id="lensar-tab-surgeon"
              type="button"
              role="tab"
              aria-selected={activeTab === 'surgeon'}
              aria-controls="lensar-benefits-panel"
              tabIndex={activeTab === 'surgeon' ? 0 : -1}
              onKeyDown={(e) =>
                handleHorizontalTabKeyDown(
                  e,
                  1,
                  2,
                  (nextIdx) => handleTabChange(nextIdx === 0 ? 'patient' : 'surgeon'),
                  (i) => (i === 0 ? 'lensar-tab-patient' : 'lensar-tab-surgeon')
                )
              }
              onClick={() => handleTabChange('surgeon')}
              className={`px-3 sm:px-6 py-3 min-h-[48px] rounded-xl text-xs sm:text-sm font-bold tracking-wide transition-colors duration-300 flex items-center justify-center gap-2 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                activeTab === 'surgeon'
                  ? 'bg-primary text-[#000000] shadow-[0_0_20px_rgba(197,160,89,0.25)]'
                  : 'text-slate-200 hover:text-white'
              }`}
            >
              <Icon
                name="AcademicCapIcon"
                size={16}
                variant={activeTab === 'surgeon' ? 'solid' : 'outline'}
                className={
                  activeTab === 'surgeon' ? 'text-black shrink-0' : 'text-primary shrink-0'
                }
              />
              <span>Surgical Advantages</span>
            </button>
          </div>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
          {/* Left: Dynamic interactive benefits grid */}
          <div
            id="lensar-benefits-panel"
            role="tabpanel"
            aria-labelledby={activeTab === 'patient' ? 'lensar-tab-patient' : 'lensar-tab-surgeon'}
            className="lg:col-span-7 space-y-4 sm:space-y-6"
          >
            <h3 className="font-display text-xl sm:text-3xl font-semibold text-foreground mb-4">
              {activeTab === 'patient'
                ? 'Designed for Comfort and Faster Recovery'
                : 'Sub-Micron Guidance for Every Step of Surgery'}
            </h3>

            <div className="grid gap-4 sm:gap-6">
              {activeBenefits.map((benefit) => (
                <div
                  key={benefit.title}
                  onMouseMove={handleSpotlightMouseMove}
                  className={`group relative overflow-hidden rounded-3xl p-5 sm:p-6 transition-colors duration-300 ${styles.glassCard} ${
                    activeTab === 'surgeon' ? styles.glassCardDoctor : ''
                  }`}
                >
                  {/* Spotlight hover effect */}
                  <div
                    className={
                      activeTab === 'patient'
                        ? `${styles.spotlight} ${styles.spotlightPrimary} ${styles.blur60} group-hover:opacity-100`
                        : `${styles.spotlight} ${styles.spotlightSecondary} ${styles.blur60} group-hover:opacity-100`
                    }
                  />

                  <div className="relative z-10 flex items-start gap-4">
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 border transition-colors ${
                        activeTab === 'patient'
                          ? 'bg-primary/10 border-primary/20 text-primary'
                          : 'bg-accent/10 border-accent/20 text-accent'
                      }`}
                    >
                      <Icon name={benefit.icon} size={20} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 flex-wrap mb-1">
                        <h4 className="text-base sm:text-lg font-bold text-foreground group-hover:text-white transition-colors">
                          {benefit.title}
                        </h4>
                        <span
                          className={`text-xs font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full ${
                            activeTab === 'patient'
                              ? 'text-primary bg-primary/10'
                              : 'text-accent bg-accent/10'
                          }`}
                        >
                          {benefit.metric}
                        </span>
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed">
                        {renderFootnoteText(benefit.desc)}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Authentic LENSAR ALLY Hardware Showcase Vitrine */}
          <div className="lg:col-span-5 relative flex justify-center">
            <div className="relative w-full max-w-[430px] rounded-[36px] p-2.5 bg-gradient-to-b from-white/[0.1] via-primary/[0.12] to-white/[0.03] border border-white/[0.12] shadow-[0_30px_70px_-15px_rgba(0,0,0,0.85)] group">
              <div className="relative aspect-[4/5] sm:aspect-square w-full rounded-[28px] overflow-hidden bg-gradient-to-b from-[#151b29] via-[#0e121d] to-[#080a10] border border-white/[0.08] shadow-[inset_0_1px_0_rgba(255,244,218,0.16)]">
                {/* Specular top catchlight */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#F6E6C4]/55 to-transparent z-20"
                />

                {/* Soft studio radial illumination behind transparent ALLY console */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0"
                  style={{
                    background:
                      'radial-gradient(circle at 50% 44%, rgba(226,232,240,0.16) 0%, rgba(197,160,89,0.09) 42%, transparent 72%)',
                  }}
                />

                {/* Top Clinical Hardware Status Pill */}
                <div className="absolute top-4 left-4 z-20 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#090c14]/90 border border-primary/35 shadow-lg">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.85)] shrink-0"
                    aria-hidden="true"
                  />
                  <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#F5E4C3]">
                    FDA-Cleared Laser Cataract System
                  </span>
                </div>

                {/* Official LENSAR ALLY System Studio Cutout */}
                <AppImage
                  src="/assets/images/lensar_ally_system.png"
                  alt="LENSAR ALLY® Adaptive Cataract Treatment System robotic femtosecond laser console"
                  fill
                  transparent
                  sizes="(max-width: 640px) 88vw, 400px"
                  className="object-contain p-5 pt-14 pb-20 sm:p-7 sm:pt-14 sm:pb-20 relative z-10 transition-transform duration-700 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-[1.03]"
                />

                {/* Bottom Architectural Hardware Plaque */}
                <div className="absolute inset-x-3.5 bottom-3.5 z-20 rounded-2xl bg-[#090c14]/92 border border-white/[0.1] px-4 py-3 shadow-[0_10px_28px_rgba(0,0,0,0.65)]">
                  <div className="flex items-center justify-between gap-2">
                    <div className="min-w-0">
                      <p className="text-xs sm:text-[13px] font-bold text-white leading-snug">
                        LENSAR ALLY® Femtosecond Laser
                      </p>
                      <p className="text-xs text-slate-200 leading-snug mt-0.5">
                        Dual-Pulse Femtosecond · Ridgedale Surgery Center, NJ
                      </p>
                    </div>
                    <span className="w-7 h-7 rounded-full bg-primary/15 border border-primary/35 flex items-center justify-center shrink-0">
                      <Icon name="ShieldCheckIcon" size={14} className="text-primary" />
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Patient Sensation & Anatomical Candidacy Note */}
        <div className="mt-10 sm:mt-12 grid md:grid-cols-2 gap-4 sm:gap-6">
          <div className="luxury-glass-card rounded-2xl p-5 sm:p-6 border border-white/[0.08] overflow-hidden">
            <div className="specular-top-light" aria-hidden="true" />
            <div className="flex items-center gap-2.5 mb-2">
              <Icon name="SparklesIcon" size={18} className="text-primary shrink-0" />
              <h3 className="text-sm sm:text-base font-bold text-white">
                What the Laser Step Actually Feels Like (~1–2 Min)
              </h3>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              Completely painless under numbing drops—no heat, burning, or cutting sensation. A
              gentle liquid/suction dock creates brief mild pressure and temporary dimming or bright
              light patterns before lens placement finishes in the same suite.
            </p>
          </div>
          <div className="luxury-glass-card rounded-2xl p-5 sm:p-6 border border-white/[0.08] overflow-hidden">
            <div className="specular-top-light" aria-hidden="true" />
            <div className="flex items-center gap-2.5 mb-2">
              <Icon name="ShieldCheckIcon" size={18} className="text-sky-300 shrink-0" />
              <h3 className="text-sm sm:text-base font-bold text-white">
                When Conventional Manual Surgery Is Safer
              </h3>
            </div>
            <p className="text-sm text-slate-200 leading-relaxed">
              Certain eye anatomies—such as very small non-dilating pupils, dense corneal scarring,
              or deep-set orbits—cannot dock safely to a femtosecond laser. In those cases, Dr.
              Marano or Dr. Raouf recommends conventional ultrasonic surgery upfront.
            </p>
          </div>
        </div>

        {/* Laser Package Conversion Bar */}
        <div className="mt-6 sm:mt-8 rounded-2xl bg-gradient-to-r from-primary/12 via-[#101420] to-primary/10 border border-primary/35 px-5 py-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-sm sm:text-[15px] text-slate-100 text-center sm:text-left">
            <strong className="text-white">Included at $0 extra</strong> with every Clareon®
            Vivity®, PanOptix® Pro &amp; TECNIS PureSee™ package.
          </p>
          <a
            href="#bottom-booking"
            className="btn-premium-primary w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-extrabold min-h-[48px] shrink-0 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <span>Reserve 3D Laser Evaluation</span>
            <Icon name="ArrowRightIcon" size={15} className="text-black shrink-0" />
          </a>
        </div>
      </div>
    </section>
  );
}
