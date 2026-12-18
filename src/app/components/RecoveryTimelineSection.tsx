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
      'Your surgeon maps your cornea and retina in 3D, programming your exact optical power into the LENSAR ALLY® laser.',
    color: '#00A3FF',
    rgb: '0, 163, 255',
  },
  {
    phase: '02',
    title: '10-Minute Procedure',
    timeframe: '~10 Minutes',
    icon: 'ClockIcon',
    description:
      'Gentle numbing eye drops and light relaxation keep you completely comfortable. Zero needles, zero stitches, and home the same morning.',
    color: '#8B5CF6',
    rgb: '139, 92, 246',
  },
  {
    phase: '03',
    title: 'Rapid Brightening',
    timeframe: '24–48 Hours',
    icon: 'EyeIcon',
    description:
      'Colors immediately brighten and cataract haze lifts. Most patients drive, use screens, and resume normal routines the very next day.',
    color: '#10B981',
    rgb: '16, 185, 129',
  },
  {
    phase: '04',
    title: 'Crisp Stabilization',
    timeframe: 'Days 2–7',
    icon: 'SparklesIcon',
    description:
      'Prescribed eye drops calm the eye as distance sharpness locks in and contrast deepens.',
    color: '#EC4899',
    rgb: '236, 72, 153',
  },
  {
    phase: '05',
    title: 'Full Visual Sync',
    timeframe: '4–6 Weeks',
    icon: 'BrainIcon',
    description:
      'Your brain adapts smoothly across near, screen, and distance focus for lasting visual clarity.',
    color: '#C5A059',
    rgb: '197, 160, 89',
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
      if (!container || window.innerWidth >= 768) return;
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
        <div className="max-w-3xl mx-auto text-center mb-16">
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
          {/* Stepper Progress Bar (Desktop only) */}
          <div className="hidden md:block relative w-[calc(100%-24px)] mx-auto h-[2px] bg-white/10 mb-12">
            {/* Active connecting line with color-gradient interpolation */}
            <div
              className="absolute inset-0 origin-left transition-transform duration-700 ease-[cubic-bezier(0.32,0.72,0,1)]"
              style={{
                transform: `scaleX(${activeStep / (RECOVERY_STEPS.length - 1)})`,
                background: `linear-gradient(to right, #00A3FF, ${RECOVERY_STEPS[activeStep].color})`,
              }}
            />
            {/* Connection nodes */}
            <div className="absolute inset-0 flex justify-between items-center -mx-[12px]">
              {RECOVERY_STEPS.map((step, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-current={idx === activeStep ? 'step' : undefined}
                  onClick={() => setActiveStep(idx)}
                  className="relative after:content-[''] after:absolute after:-inset-2.5 w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-500 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#070a14]"
                  style={{
                    borderColor: idx <= activeStep ? step.color : 'rgba(255,255,255,0.2)',
                    backgroundColor: idx <= activeStep ? step.color : '#0a0c10',
                    color: idx <= activeStep ? '#0a0c10' : '#94a3b8',
                    boxShadow: idx <= activeStep ? `0 0 12px rgba(${step.rgb}, 0.5)` : 'none',
                  }}
                  aria-label={`Go to step ${step.phase}`}
                >
                  <span className="text-[9px] font-bold">{step.phase}</span>
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Step Selector & Swipe Cue */}
          <div className="md:hidden mb-4">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2.5">
              <div
                className="flex items-center gap-1 xs:gap-1.5"
                role="group"
                aria-label="Recovery steps"
              >
                {RECOVERY_STEPS.map((step, idx) => (
                  <button
                    key={step.phase}
                    type="button"
                    aria-pressed={idx === activeStep}
                    onClick={() => handleMobileStepSelect(idx)}
                    className={`min-w-[44px] min-h-[44px] rounded-xl text-xs font-bold font-mono border transition-all touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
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
              <span className="text-[11px] text-white/75 font-medium shrink-0">Swipe &rarr;</span>
            </div>
          </div>

          {/* Cards Grid */}
          <div
            ref={carouselRef}
            onScroll={handleCarouselScroll}
            className="flex items-stretch md:grid md:grid-cols-5 gap-4 md:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory pb-6 md:pb-6 scrollbar-none -mx-4 px-4 md:mx-0 md:px-0"
          >
            {RECOVERY_STEPS.map((step, idx) => {
              const isActive = idx === activeStep;
              return (
                <div
                  key={idx}
                  onMouseEnter={() => setActiveStep(idx)}
                  onClick={() => setActiveStep(idx)}
                  className={`flex-none w-[280px] sm:w-[320px] md:w-auto md:cursor-pointer snap-center group relative transition-transform duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] h-full flex flex-col ${
                    isActive ? 'md:scale-[1.02] md:translate-y-[-4px]' : 'opacity-100'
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
                    <div className="bg-[#0e1017] rounded-[calc(2rem-6px)] p-6 min-h-[300px] md:min-h-0 h-full flex flex-col justify-between border border-white/[0.03] shadow-[inset_0_1px_1px_rgba(255,255,255,0.06)] relative overflow-hidden">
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
                        <div className="flex items-center justify-between mb-4">
                          <span
                            className="text-xs sm:text-sm font-bold uppercase tracking-wider transition-colors duration-500"
                            style={{
                              color: isActive ? step.color : '#f1f5f9',
                            }}
                          >
                            {step.timeframe}
                          </span>
                          <div
                            className="w-8 h-8 rounded-full border flex items-center justify-center transition-all duration-500"
                            style={{
                              borderColor: isActive
                                ? `rgba(${step.rgb}, 0.3)`
                                : 'rgba(255,255,255,0.1)',
                              backgroundColor: isActive ? `rgba(${step.rgb}, 0.1)` : 'transparent',
                              color: isActive ? step.color : '#94a3b8',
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
                        <p className="text-sm sm:text-base text-foreground/95 leading-relaxed font-normal">
                          {step.description}
                        </p>
                      </div>

                      {/* Phase Number Indicator */}
                      <div className="mt-4 pt-4 border-t border-white/[0.04] flex items-center justify-between">
                        <span className="text-[10px] font-mono tracking-widest text-muted-foreground/50 uppercase">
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
        </div>
      </div>
    </section>
  );
}
