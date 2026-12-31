'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import { trackEvent } from '@/lib/gtag';
import { renderFootnoteText } from '@/lib/ui';
import { INSURANCE_PLAN_PROFILES, type InsurancePlanId } from './costData';

interface CostCoverageEstimatorProps {
  onRequestBreakdown: (label: string) => void;
}

export default function CostCoverageEstimator({ onRequestBreakdown }: CostCoverageEstimatorProps) {
  const [selectedPlan, setSelectedPlan] = useState<InsurancePlanId>('medigap');
  const [addRoboticLaser, setAddRoboticLaser] = useState(false);
  const [addPremiumLens, setAddPremiumLens] = useState(true);
  const [usePreTax, setUsePreTax] = useState(true);

  const activePlan =
    INSURANCE_PLAN_PROFILES.find((plan) => plan.id === selectedPlan) ?? INSURANCE_PLAN_PROFILES[0];

  const hasNonCoveredFee = addRoboticLaser || addPremiumLens;

  const handlePlanChange = (planId: InsurancePlanId) => {
    setSelectedPlan(planId);
    trackEvent({
      action: 'cost_estimator_plan_select',
      category: 'Engagement',
      label: planId,
    });
  };

  const handleLaserToggle = (enabled: boolean) => {
    setAddRoboticLaser(enabled);
    trackEvent({
      action: 'cost_estimator_laser_toggle',
      category: 'Engagement',
      label: enabled ? 'robotic_laser_on' : 'manual_standard',
    });
  };

  const handleLensToggle = (enabled: boolean) => {
    setAddPremiumLens(enabled);
    trackEvent({
      action: 'cost_estimator_lens_toggle',
      category: 'Engagement',
      label: enabled ? 'premium_multifocal_on' : 'monofocal_standard',
    });
  };

  const getOutOfPocketSummary = () => {
    if (addPremiumLens) {
      return {
        label: 'Premium Multifocal / EDOF Package (Robotic Laser Included)',
        headline: 'From ~$171 / month',
        sub: '~$5.62/day over 24 months at 0% APR via CareCredit®. At Marano Eye Care, premium multifocal procedures are exclusively performed with the LENSAR ALLY® 3D Robotic Laser—the laser is fully included in the package price ($0 extra laser fee).',
        items: [
          'LENSAR ALLY® 3D Robotic Laser capsulotomy & lens pre-softening included ($0 extra) [7]',
          'Clareon® PanOptix® Pro, Clareon® Vivity®, or TECNIS PureSee™ optic [1, 2, 3]',
          'Custom Toric astigmatism correction included ($0 extra Toric fee)',
          'Specialized refractive biometry & high-resolution corneal calculations',
        ],
      };
    }
    if (addRoboticLaser) {
      return {
        label: 'Robotic Laser-Assisted Surgery (with Standard Monofocal Lens)',
        headline: 'From ~$66 / month',
        sub: '24-month 0% APR CareCredit® laser-only option. Adds computer-guided 3D robotic femtosecond laser precision to your Medicare-covered single-focus monofocal lens [7, 8].',
        items: [
          'LENSAR ALLY® 3D femtosecond laser capsulotomy & pre-softening [7]',
          'Iris-registered eye mapping & laser astigmatism refinement (when indicated)',
          'Medicare continues to cover the baseline single-focus monofocal lens [4, 8]',
        ],
      };
    }
    return {
      label: 'Standard Non-Laser Surgery (No Elective Upgrade)',
      headline: '$0 Non-Covered Fees',
      sub: 'Conventional manual ultrasound surgery with a baseline single-focus monofocal lens. Subject only to your annual medical deductible and applicable coinsurance [8].',
      items: [
        'Conventional manual cataract removal covered by Medicare Part B [8]',
        'Baseline single-focus distance monofocal lens included [4, 8]',
        'Reading or progressive glasses are typically still needed afterward',
      ],
    };
  };

  const outOfPocket = getOutOfPocketSummary();

  const handleSubmitClick = () => {
    const laserMode = addPremiumLens || addRoboticLaser ? 'laser' : 'manual';
    const combo = `${selectedPlan}_${laserMode}_${addPremiumLens ? 'multifocal' : 'monofocal'}`;
    onRequestBreakdown(`Bill Split Tool CTA: ${combo}`);
  };

  return (
    <section
      id="cost-estimator"
      className="py-16 sm:py-24 relative overflow-hidden bg-section-education border-t border-white/[0.06] scroll-mt-24 sm:scroll-mt-28"
      aria-label="Interactive Medicare and Out-of-Pocket Bill Split Tool"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-6 h-[1px] bg-primary shrink-0" aria-hidden="true" />
            <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#e5c98c]">
              Part 3 · Interactive Bill Split Tool
            </p>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-foreground tracking-tight leading-[1.15] mb-3.5">
            Preview How Your Bill{' '}
            <span className="italic font-normal text-[#f2d69b]">Actually Splits</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            Select your insurance plan and lens type to see which charges bill to Medicare versus
            out-of-pocket. Choosing a Premium Multifocal/EDOF package automatically includes the
            LENSAR ALLY® robotic laser ($0 extra).
          </p>
        </div>

        {/* 2-Column Interactive Split Frame */}
        <div className="luxury-rim-card rounded-3xl p-5 sm:p-7 lg:p-9 border border-primary/30 overflow-hidden">
          <div className="specular-top-light" aria-hidden="true" />
          <div className="grid lg:grid-cols-12 gap-7 lg:gap-9 items-start">
            {/* Left Column: Controls */}
            <div className="lg:col-span-5 space-y-6">
              {/* Control 1: Insurance Plan */}
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-[0.12em] text-slate-200 mb-2.5">
                  1. Your Insurance Coverage
                </p>
                <div
                  role="radiogroup"
                  aria-label="Select your insurance plan"
                  className="bg-[#070a12] border border-white/[0.09] p-1 rounded-xl grid grid-cols-1 xs:grid-cols-3 gap-1"
                >
                  {INSURANCE_PLAN_PROFILES.map((plan) => {
                    const isSelected = plan.id === selectedPlan;
                    return (
                      <button
                        key={plan.id}
                        type="button"
                        role="radio"
                        aria-checked={isSelected}
                        onClick={() => handlePlanChange(plan.id)}
                        className={`min-h-[46px] px-2 py-2 rounded-lg text-xs font-semibold leading-tight transition-colors duration-200 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                          isSelected
                            ? 'bg-emerald-500/20 text-emerald-200 border border-emerald-500/50'
                            : 'text-slate-300 hover:text-white border border-transparent hover:bg-white/[0.04]'
                        }`}
                      >
                        {plan.shortLabel}
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Control 2: Intraocular Lens Selection */}
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-[0.12em] text-slate-200 mb-2.5">
                  2. Intraocular Lens Selection
                </p>
                <div
                  role="radiogroup"
                  aria-label="Select intraocular lens type"
                  className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                >
                  <button
                    type="button"
                    role="radio"
                    aria-checked={!addPremiumLens}
                    onClick={() => handleLensToggle(false)}
                    className={`min-h-[60px] rounded-xl p-3 text-left border transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-200 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                      !addPremiumLens
                        ? 'border-emerald-500/55 bg-emerald-500/[0.10]'
                        : 'border-white/[0.09] bg-white/[0.02] hover:bg-white/[0.05]'
                    }`}
                  >
                    <span className="block text-sm font-bold text-white leading-snug">
                      Standard Monofocal
                    </span>
                    <span className="block text-xs text-emerald-300 mt-0.5">Medicare-Covered</span>
                  </button>

                  <button
                    type="button"
                    role="radio"
                    aria-checked={addPremiumLens}
                    onClick={() => handleLensToggle(true)}
                    className={`min-h-[60px] rounded-xl p-3 text-left border transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-200 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                      addPremiumLens
                        ? 'border-primary/65 bg-primary/[0.12]'
                        : 'border-white/[0.09] bg-white/[0.02] hover:bg-white/[0.05]'
                    }`}
                  >
                    <span className="block text-sm font-bold text-white leading-snug">
                      Premium Multifocal / EDOF
                    </span>
                    <span className="block text-xs text-[#f2d69b] mt-0.5">Out-of-Pocket</span>
                  </button>
                </div>
              </div>

              {/* Control 3: Robotic Laser-Assisted Surgery */}
              <div>
                <p className="text-xs font-mono font-bold uppercase tracking-[0.12em] text-slate-200 mb-2.5">
                  3. Robotic Laser-Assisted Surgery (LENSAR ALLY®)
                </p>
                {addPremiumLens ? (
                  <div className="rounded-xl border border-primary/45 bg-primary/[0.10] p-3 sm:p-3.5 flex items-center justify-between gap-3">
                    <div className="flex items-start gap-2.5 min-w-0">
                      <Icon
                        name="CheckCircleIcon"
                        size={18}
                        className="text-primary shrink-0 mt-0.5"
                      />
                      <div className="min-w-0">
                        <span className="block text-xs sm:text-[13px] font-bold text-white leading-tight">
                          Robotic Laser Included in Package
                        </span>
                        <span className="block text-xs text-[#f2d69b] mt-0.5 leading-snug">
                          We only perform Premium Multifocal surgery with the LENSAR ALLY®
                          laser—included in price ($0 extra).
                        </span>
                      </div>
                    </div>
                    <span className="rounded-full px-2.5 py-1 bg-primary/20 border border-primary/40 text-xs font-mono font-bold text-primary uppercase whitespace-nowrap shrink-0">
                      $0 Extra
                    </span>
                  </div>
                ) : (
                  <div
                    role="radiogroup"
                    aria-label="Select surgical technique"
                    className="grid grid-cols-1 sm:grid-cols-2 gap-2.5"
                  >
                    <button
                      type="button"
                      role="radio"
                      aria-checked={!addRoboticLaser}
                      onClick={() => handleLaserToggle(false)}
                      className={`min-h-[60px] rounded-xl p-3 text-left border transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-200 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                        !addRoboticLaser
                          ? 'border-emerald-500/55 bg-emerald-500/[0.10]'
                          : 'border-white/[0.09] bg-white/[0.02] hover:bg-white/[0.05]'
                      }`}
                    >
                      <span className="block text-sm font-bold text-white leading-snug">
                        Standard Manual
                      </span>
                      <span className="block text-xs text-emerald-300 mt-0.5">
                        Medicare-Covered
                      </span>
                    </button>

                    <button
                      type="button"
                      role="radio"
                      aria-checked={addRoboticLaser}
                      onClick={() => handleLaserToggle(true)}
                      className={`min-h-[60px] rounded-xl p-3 text-left border transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-200 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                        addRoboticLaser
                          ? 'border-primary/65 bg-primary/[0.12]'
                          : 'border-white/[0.09] bg-white/[0.02] hover:bg-white/[0.05]'
                      }`}
                    >
                      <span className="block text-sm font-bold text-white leading-snug">
                        Add Robotic Laser
                      </span>
                      <span className="block text-xs text-[#f2d69b] mt-0.5">
                        Out-of-Pocket (~$66/mo per eye)
                      </span>
                    </button>
                  </div>
                )}
              </div>

              {/* Control 4: Pre-Tax HSA / FSA Switch */}
              {hasNonCoveredFee && (
                <button
                  type="button"
                  role="switch"
                  aria-checked={usePreTax}
                  onClick={() => setUsePreTax((prev) => !prev)}
                  className={`w-full min-h-[48px] rounded-xl px-4 py-3 border flex items-center justify-between gap-3 text-left transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                    usePreTax
                      ? 'border-emerald-500/45 bg-emerald-500/[0.08]'
                      : 'border-white/[0.09] bg-white/[0.02] hover:bg-white/[0.04]'
                  }`}
                >
                  <span className="text-xs sm:text-[13px] font-medium text-slate-100 leading-snug">
                    Include <strong className="text-white">pre-tax HSA / FSA</strong> eligibility
                    (typical 20%–35% savings)
                  </span>
                  <span
                    aria-hidden="true"
                    className={`relative w-10 h-5 rounded-full shrink-0 transition-colors ${
                      usePreTax ? 'bg-emerald-500/85' : 'bg-white/20'
                    }`}
                  >
                    <span
                      className={`absolute top-0.5 w-4 h-4 rounded-full bg-white shadow transition-transform duration-200 ${
                        usePreTax ? 'translate-x-[22px]' : 'translate-x-0.5'
                      }`}
                    />
                  </span>
                </button>
              )}
            </div>

            {/* Right Column: Live Itemized Bill-Split Output */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <p role="status" aria-live="polite" className="sr-only">
                {activePlan.shortLabel}, {outOfPocket.label}, estimated out-of-pocket{' '}
                {outOfPocket.headline}.
              </p>
              {/* Bucket A: Billed to Medicare / Medical Insurance */}
              <div className="relative rounded-2xl bg-[#080d14] border border-emerald-500/35 p-5 sm:p-6 overflow-hidden">
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-500/80 via-emerald-400/45 to-transparent pointer-events-none"
                />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-white/[0.08]">
                  <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.12em] text-emerald-300">
                    <Icon name="ShieldCheckIcon" size={16} className="text-emerald-400 shrink-0" />
                    <span>Bucket A · Billed to Medicare / Medical Insurance</span>
                  </span>
                  <span className="text-xs font-mono font-semibold text-emerald-300">
                    {activePlan.coverageStatus}
                  </span>
                </div>
                <p className="text-sm font-semibold text-white mb-1.5">
                  Core Cataract Surgery (Always Covered When Medically Necessary)
                </p>
                <p className="text-xs sm:text-[13.5px] text-slate-200 leading-relaxed mb-3">
                  {renderFootnoteText(activePlan.summary, { withoutLink: true })}
                </p>
                <div className="flex flex-wrap gap-2 text-xs text-emerald-200">
                  {[
                    'Surgeon Fee (CPT 66984)',
                    'Ridgedale Facility Fee',
                    'Anesthesia',
                    'Standard Equipment',
                    'Baseline Monofocal Allowance',
                    '90-Day Post-Op',
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full px-2.5 py-1 bg-emerald-500/10 border border-emerald-500/25"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Bucket B: Exclusively Out-of-Pocket Non-Covered Fees */}
              <div
                className={`relative rounded-2xl p-5 sm:p-6 border overflow-hidden ${
                  hasNonCoveredFee
                    ? 'bg-gradient-to-b from-primary/[0.09] to-[#080a12] border-primary/50'
                    : 'bg-[#080a12] border-white/[0.12]'
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`absolute top-0 inset-x-0 h-[2px] pointer-events-none ${
                    hasNonCoveredFee
                      ? 'bg-gradient-to-r from-primary/90 via-accent/55 to-transparent'
                      : 'bg-gradient-to-r from-white/25 via-white/10 to-transparent'
                  }`}
                />
                <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-white/[0.08]">
                  <span className="inline-flex items-center gap-2 text-xs font-mono font-bold uppercase tracking-[0.12em] text-[#e5c98c]">
                    <Icon name="BanknotesIcon" size={16} className="text-primary shrink-0" />
                    <span>Bucket B · Exclusively Out-of-Pocket Non-Covered Fees</span>
                  </span>
                  <span className="font-display text-lg sm:text-xl font-bold text-[#f2d69b] leading-none">
                    {outOfPocket.headline}
                  </span>
                </div>

                <p className="text-sm font-semibold text-white mb-1">{outOfPocket.label}</p>
                <p className="text-xs sm:text-[13.5px] text-slate-200 leading-relaxed mb-4">
                  {renderFootnoteText(outOfPocket.sub, { withoutLink: true })}
                </p>

                <ul className="space-y-2 text-xs sm:text-[13px] mb-4">
                  {outOfPocket.items.map((item) => (
                    <li key={item} className="flex items-start gap-2">
                      <Icon
                        name="CheckCircleIcon"
                        size={15}
                        className={`shrink-0 mt-0.5 ${
                          hasNonCoveredFee ? 'text-primary' : 'text-emerald-400'
                        }`}
                      />
                      <span className="text-slate-100 leading-snug">
                        {renderFootnoteText(item, { withoutLink: true })}
                      </span>
                    </li>
                  ))}
                </ul>

                {hasNonCoveredFee && usePreTax && (
                  <div className="rounded-xl bg-emerald-500/[0.08] border border-emerald-500/30 px-3.5 py-2.5 text-xs text-emerald-200 font-medium leading-snug">
                    100% HSA &amp; FSA eligible: paying with pre-tax dollars typically saves 20%–35%
                    on qualifying out-of-pocket fees.
                  </div>
                )}
              </div>

              {/* Action Footer */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <p className="text-xs text-slate-300 leading-snug max-w-sm">
                  Illustrative bill-split preview only. Exact dollar amounts verified in writing
                  before scheduling.
                </p>
                <button
                  type="button"
                  onClick={handleSubmitClick}
                  className="btn-premium-primary min-h-[50px] px-6 py-3 rounded-full text-sm font-extrabold inline-flex items-center justify-center gap-2 shrink-0 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0e17] focus-visible:outline-none"
                >
                  <span>Get My Written Line-by-Line Cost Breakdown</span>
                  <Icon name="ArrowRightIcon" size={16} className="text-black shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
