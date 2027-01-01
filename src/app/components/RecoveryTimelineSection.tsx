'use client';

import React, { useState, useRef, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import { getPreferredScrollBehavior } from '@/lib/ui';

const RECOVERY_STEPS = [
  {
    phase: '01',
    title: '3D Biometric Scan',
    timeframe: '1–2 Weeks Prior',
    icon: 'DocumentTextIcon',
    description:
      'Pause contact lenses before final 3D corneal and retinal mapping, and review medications like Flomax (tamsulosin) or blood thinners with your surgeon.',
    color: '#7dd3fc',
    rgb: '125, 211, 252',
  },
  {
    phase: '02',
    title: '10-Minute Procedure',
    timeframe: '~10 Min OR (~2–3 Hrs Total)',
    icon: 'ClockIcon',
    description:
      'Plan ~2–3 hours total at Ridgedale Surgery Center (~10 min in the suite). Follow fasting (NPO) instructions for light twilight sedation, enjoy numbing drops (zero needles or stitches), and bring an adult driver home.',
    color: '#bae6fd',
    rgb: '186, 230, 253',
  },
  {
    phase: '03',
    title: 'Rapid Brightening',
    timeframe: '24–48 Hours',
    icon: 'EyeIcon',
    description:
      'Colors brighten quickly and most patients resume light routines the next day. Wear your protective sleeping eye shield and avoid rubbing, swimming, hot tubs, eye makeup, and heavy lifting during early healing.',
    color: '#6ee7b7',
    rgb: '110, 231, 183',
  },
  {
    phase: '04',
    title: 'Crisp Stabilization',
    timeframe: 'Days 2–14',
    icon: 'SparklesIcon',
    description:
      'Use prescribed eye drops for ~3–4 weeks as clarity locks in. Eyes are staged 1–2 weeks apart; brief depth-perception adjustment between Eye #1 and Eye #2 is normal.',
    color: '#f8e4b4',
    rgb: '248, 228, 180',
  },
  {
    phase: '05',
    title: 'Full Visual Sync',
    timeframe: '4–6 Weeks',
    icon: 'BrainIcon',
    description:
      'Your brain adapts smoothly across near, screen, and distance focus for lasting binocular visual clarity.',
    color: '#e2c28a',
    rgb: '226, 194, 138',
  },
];

export default function RecoveryTimelineSection() {
  const [activeStep, setActiveStep] = useState<number>(0);
  const carouselRef = useRef<HTMLDivElement>(null);
  const scrollRafRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (scrollRafRef.current !== null) {
        cancelAnimationFrame(scrollRafRef.current);
      }
    };
  }, []);

  const handleCarouselScroll = () => {
    if (scrollRafRef.current !== null) return;
    scrollRafRef.current = window.requestAnimationFrame(() => {
      scrollRafRef.current = null;
      const container = carouselRef.current;
      if (!container || window.innerWidth >= 1280) return;
      const center = container.scrollLeft + container.clientWidth / 2;
      let closestIdx = 0;
      let minDistance = Number.POSITIVE_INFINITY;
      const children = container.children;
      for (let idx = 0; idx < children.length; idx++) {
        const el = children[idx] as HTMLElement;
        const cardCenter = el.offsetLeft + el.clientWidth / 2;
        const dist = Math.abs(cardCenter - center);
        if (dist < minDistance) {
          minDistance = dist;
          closestIdx = idx;
        }
      }
      setActiveStep((prev) => (prev !== closestIdx ? closestIdx : prev));
    });
  };

  const handleMobileStepSelect = (idx: number) => {
    setActiveStep(idx);
    const container = carouselRef.current;
    if (!container) return;
    const card = container.children[idx] as HTMLElement | undefined;
    if (card) {
      container.scrollTo({
        left: card.offsetLeft - (container.clientWidth - card.clientWidth) / 2,
        behavior: getPreferredScrollBehavior(),
      });
    }
  };

  return (
    <section
      id="recovery"
      className="py-16 sm:py-24 relative overflow-x-clip bg-section-recovery border-t border-white/[0.04] scroll-mt-24 sm:scroll-mt-28 content-auto"
    >
      {/* Restorative Progressive Horizon Lighting (Dawn progression from Day 1 to Day 30) */}
      <div className="absolute inset-0 bg-gradient-to-r from-sky-500/[0.05] via-indigo-500/[0.03] to-primary/[0.08] pointer-events-none" />
      <div className="absolute inset-x-0 bottom-0 h-[250px] bg-gradient-to-t from-primary/[0.07] via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-primary/25 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-primary mb-3">
            The Path to Clarity
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-5">
            Your Journey to{' '}
            <span className="font-semibold text-gradient-primary">Visual Freedom</span>
          </h2>
          <p className="text-foreground font-normal leading-relaxed text-base sm:text-lg md:text-xl max-w-2xl mx-auto">
            Feeling nervous about eye surgery is completely natural. Laser cataract care takes ~10
            minutes with gentle numbing drops, with zero needles, zero stitches, and most patients
            see clearly within 24–48 hours.
          </p>
        </div>

        {/* Timeline Interactive Layout */}
        <div className="relative max-w-6xl mx-auto mt-8">
          {/* Stepper Progress Bar (xl+ desktop matching 5-column grid) */}
          <div className="hidden xl:block relative w-[calc(100%-32px)] mx-auto h-[2px] bg-white/10 mb-12">
            {/* Active connecting line with color-gradient interpolation */}
            <div
              className="absolute inset-0 origin-left transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
              style={{
                transform: `scaleX(${activeStep / (RECOVERY_STEPS.length - 1)})`,
                background: `linear-gradient(to right, #7dd3fc, ${RECOVERY_STEPS[activeStep].color})`,
              }}
            />
            {/* Connection nodes */}
            <div className="absolute inset-0 flex justify-between items-center -mx-[16px]">
              {RECOVERY_STEPS.map((step, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-current={idx === activeStep ? 'step' : undefined}
                  onClick={() => setActiveStep(idx)}
                  className="relative after:content-[''] after:absolute after:-inset-2 w-8 h-8 rounded-full border-2 flex items-center justify-center transition-colors duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#070a14]"
                  style={{
                    borderColor: idx <= activeStep ? step.color : 'rgba(255,255,255,0.2)',
                    backgroundColor: idx <= activeStep ? step.color : '#0a0c10',
                    color: idx <= activeStep ? '#0a0c10' : '#e2e8f0',
                    boxShadow: idx <= activeStep ? `0 0 12px rgba(${step.rgb}, 0.45)` : 'none',
                  }}
                  aria-label={`Go to step ${step.phase}`}
                >
                  <span className="text-xs font-bold">{step.phase}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Mobile & Tablet Step Selector & Swipe Cue (<xl) */}
          <div className="xl:hidden mb-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div
                className="flex flex-wrap items-center gap-1.5"
                role="group"
                aria-label="Recovery steps"
              >
                {RECOVERY_STEPS.map((step, idx) => (
                  <button
                    key={step.phase}
                    type="button"
                    aria-pressed={idx === activeStep}
                    onClick={() => handleMobileStepSelect(idx)}
                    className={`min-w-[44px] min-h-[44px] rounded-xl text-xs font-bold font-mono border transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                      idx === activeStep
                        ? 'bg-primary text-black border-primary'
                        : 'bg-white/[0.04] text-slate-200 border-white/10'
                    }`}
                    aria-label={`Step ${step.phase}: ${step.title}`}
                  >
                    {step.phase}
                  </button>
                ))}
              </div>
              <span className="text-xs text-slate-200 font-medium shrink-0">Swipe &rarr;</span>
            </div>
          </div>

          {/* Cards Grid (snap-scroll through tablet/laptop, 5-column on xl+) */}
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex items-stretch xl:grid xl:grid-cols-5 gap-4 xl:gap-5 overflow-x-auto xl:overflow-visible snap-x snap-mandatory pb-6 scrollbar-none -mx-4 px-4 xl:mx-0 xl:px-0"
          >
            {RECOVERY_STEPS.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setActiveStep(idx)}
                  className={`flex-none w-[280px] sm:w-[320px] xl:w-auto snap-center group relative transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] h-full flex flex-col ${
                    isActive ? 'xl:scale-[1.02] xl:translate-y-[-4px]' : 'opacity-100'
                  }`}
                >
                  {/* Outer Bezel (Doppelrand) with dynamic color border & glow */}
                  <div
                    className="p-1.5 rounded-[2rem] transition-[border-color,background-color] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] border h-full flex flex-col"
                    style={{
                      borderColor: isActive ? `rgba(${step.rgb}, 0.25)` : 'rgba(255,255,255,0.05)',
                      background: isActive
                        ? `linear-gradient(135deg, rgba(${step.rgb}, 0.2) 0%, rgba(${step.rgb}, 0.03) 100%)`
                        : 'rgba(255,255,255,0.02)',
                      boxShadow: isActive ? `0 12px 30px -10px rgba(${step.rgb}, 0.15)` : 'none',
                    }}
                  >
                    {/* Inner Core */}
                    <div className="bg-[#0e1017] rounded-[calc(2rem-6px)] p-6 xl:p-5 min-h-[290px] xl:min-h-0 h-full flex flex-col justify-between border border-white/[0.03] shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)] relative overflow-hidden">
                      {/* Sub-bezel glow overlay using dynamic step color (zero-blur radial gradient) */}
                      <div
                        className="absolute -top-6 -right-6 w-36 h-36 rounded-full pointer-events-none transition-opacity duration-700"
                        style={{
                          background: `radial-gradient(circle, rgba(${step.rgb}, 0.14) 0%, transparent 70%)`,
                          opacity: isActive ? 1 : 0,
                        }}
                      />

                      <div>
                        {/* Card Header */}
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span
                            className="text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors duration-500"
                            style={{
                              color: isActive ? step.color : '#f1f5f9',
                            }}
                          >
                            {step.timeframe}
                          </span>
                          <div
                            className="w-8 h-8 rounded-full border flex items-center justify-center transition-colors duration-500 shrink-0"
                            style={{
                              borderColor: isActive
                                ? `rgba(${step.rgb}, 0.3)`
                                : 'rgba(255,255,255,0.1)',
                              backgroundColor: isActive ? `rgba(${step.rgb}, 0.1)` : 'transparent',
                              color: isActive ? step.color : '#cbd5e1',
                            }}
                          >
                            <Icon name={step.icon} size={16} />
                          </div>
                        </div>

                        {/* Title */}
                        <h3 className="text-lg sm:text-xl font-bold text-foreground mb-2 group-hover:text-primary transition-colors duration-300">
                          {step.title}
                        </h3>

                        {/* Description */}
                        <p className="text-sm sm:text-[15px] text-foreground/95 leading-relaxed font-normal">
                          {step.description}
                        </p>
                      </div>

                      {/* Phase Number Indicator */}
                      <div className="mt-4 pt-4 border-t border-white/[0.04] flex items-center justify-between">
                        <span className="text-xs font-mono tracking-widest text-slate-300 uppercase">
                          Step
                        </span>
                        <span
                          className="text-sm font-semibold font-mono transition-colors duration-500"
                          style={{
                            color: isActive ? step.color : '#cbd5e1',
                          }}
                        >
                          {step.phase}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Clinical Safety Panel: Pre-Op Prep & Post-Op Warning Signs */}
          <div className="mt-8 grid md:grid-cols-2 gap-5 sm:gap-6">
            <div className="luxury-glass-card rounded-3xl p-5 sm:p-6 border border-white/[0.09] overflow-hidden">
              <div className="specular-top-light" aria-hidden="true" />
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="w-8 h-8 rounded-xl bg-sky-500/15 border border-sky-400/30 flex items-center justify-center shrink-0 text-sky-300">
                  <Icon name="ClipboardDocumentCheckIcon" size={17} />
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white">
                  Pre-Op Prep &amp; Medication Disclosures
                </h3>
              </div>
              <ul className="space-y-2.5 text-sm text-slate-200 leading-relaxed">
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                  <span>
                    Pause contact lenses before final 3D biometry, follow surgery-day{' '}
                    <strong className="text-white">fasting (NPO)</strong> instructions, arrange a{' '}
                    <strong className="text-white">responsible adult driver</strong> home, and plan{' '}
                    <strong className="text-white">~2–3 hours total</strong> at Ridgedale Surgery
                    Center.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                  <span>
                    Tell your surgeon if you take—or have <em>ever</em> taken—prostate or urinary
                    alpha-blockers such as{' '}
                    <strong className="text-white">Flomax (tamsulosin)</strong>, which affect pupil
                    dilation during surgery (do not stop without asking).
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-sky-400 mt-2 shrink-0" />
                  <span>
                    Routine <strong className="text-white">blood thinners</strong> are typically
                    continued for topical cataract surgery, subject to surgeon and PCP confirmation.
                  </span>
                </li>
              </ul>
            </div>

            <div className="luxury-glass-card rounded-3xl p-5 sm:p-6 border border-amber-500/25 overflow-hidden">
              <div className="specular-top-light" aria-hidden="true" />
              <div className="flex items-center gap-2.5 mb-3.5">
                <span className="w-8 h-8 rounded-xl bg-amber-500/15 border border-amber-400/35 flex items-center justify-center shrink-0 text-amber-300">
                  <Icon name="ExclamationTriangleIcon" size={17} />
                </span>
                <h3 className="text-sm sm:text-base font-bold text-white">
                  When to Call Immediately (Post-Op Warning Signs)
                </h3>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed mb-3">
                Mild scratchiness, tearing, and light sensitivity are common in the first 24–48
                hours.
              </p>
              <p className="text-sm text-slate-100 leading-relaxed mb-3">
                Call your Marano Eye Care office right away if you notice any of the following:
              </p>
              <ul className="grid grid-cols-1 xs:grid-cols-2 gap-2 text-sm text-amber-100">
                {[
                  'Sudden drop in vision',
                  'Worsening or severe eye pain',
                  'Increasing redness or discharge',
                  'Sudden new flashes or floaters',
                ].map((flag) => (
                  <li key={flag} className="flex items-start gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                    <span className="font-medium">{flag}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="mt-6 flex justify-center">
            <a
              href="#candidacy"
              className="btn-premium-secondary inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full text-sm font-bold text-center min-h-[48px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <span>Check Your Lens Candidacy</span>
              <Icon name="ArrowDownIcon" size={14} className="text-primary shrink-0" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
