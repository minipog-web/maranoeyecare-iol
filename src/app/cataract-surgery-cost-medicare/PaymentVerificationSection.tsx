'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import { FINANCIAL_CONSENT_STEPS, PAYMENT_OPTIONS } from './costData';

interface PaymentVerificationSectionProps {
  onRequestSummary: (label: string) => void;
}

export default function PaymentVerificationSection({
  onRequestSummary,
}: PaymentVerificationSectionProps) {
  return (
    <section
      id="payment-options"
      className="py-16 sm:py-24 relative overflow-hidden bg-section-pricing border-t border-white/[0.06] scroll-mt-24 sm:scroll-mt-28"
      aria-label="Out-of-Pocket Payment Options and Written Financial Consent"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
          {/* Left Column: Out-of-Pocket Payment & Pre-Tax Savings */}
          <div className="lg:col-span-6">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-6 h-[1px] bg-primary shrink-0" aria-hidden="true" />
              <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#e5c98c]">
                Part 4 · Payment Logistics
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-foreground tracking-tight leading-[1.15] mb-3.5">
              HSA/FSA, 0% APR &amp;{' '}
              <span className="italic font-normal text-[#f2d69b]">Flexible Payment</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-7">
              Manage qualifying deductibles, coinsurance, or non-covered Robotic Laser-Assisted and
              Premium Multifocal fees using pre-tax accounts or interest-free monthly installments.
            </p>

            <div className="space-y-4">
              {PAYMENT_OPTIONS.map((option) => (
                <div
                  key={option.title}
                  className="luxury-glass-card rounded-2xl p-5 border border-white/[0.09] flex items-start gap-4"
                >
                  <div className="specular-top-light" aria-hidden="true" />
                  <span className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/35 flex items-center justify-center shrink-0 text-primary mt-0.5">
                    <Icon name={option.icon} size={20} />
                  </span>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-1">
                      <h3 className="font-display text-lg font-semibold text-white leading-snug">
                        {option.title}
                      </h3>
                      <span className="text-xs font-mono font-bold uppercase tracking-[0.08em] text-[#f2d69b] bg-primary/15 border border-primary/30 px-2.5 py-0.5 rounded-full">
                        {option.tag}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                      {option.description}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Right Column: Written Financial Consent & Zero-Surprise Process */}
          <div className="lg:col-span-6">
            <div className="luxury-rim-card rounded-3xl p-6 sm:p-8 border border-white/[0.12]">
              <div className="flex items-center gap-2.5 mb-3">
                <Icon
                  name="ClipboardDocumentCheckIcon"
                  size={20}
                  className="text-emerald-400 shrink-0"
                />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.16em] text-emerald-300">
                  Zero-Surprise Billing Guarantee
                </p>
              </div>
              <h2 className="font-display text-2xl sm:text-3xl font-normal text-white leading-tight mb-3">
                Written Financial Consent{' '}
                <span className="italic font-normal text-[#f2d69b]">Before You Schedule</span>
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed mb-7">
                You never guess what Medicare covers or what an elective upgrade costs. Every step
                below is completed in writing before a surgery date is confirmed.
              </p>

              <ol className="space-y-5 mb-7">
                {FINANCIAL_CONSENT_STEPS.map((item) => (
                  <li key={item.step} className="flex items-start gap-4">
                    <span className="w-10 h-10 rounded-xl bg-[#070a12] border border-primary/40 flex items-center justify-center shrink-0 font-mono text-sm font-bold text-[#f2d69b] tabular-nums">
                      {item.step}
                    </span>
                    <div className="min-w-0">
                      <h3 className="text-base font-semibold text-white leading-snug mb-1">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-slate-200 leading-relaxed">
                        {item.description}
                      </p>
                    </div>
                  </li>
                ))}
              </ol>

              <div className="pt-5 border-t border-white/[0.08] flex flex-col xl:flex-row xl:items-center justify-between gap-4">
                <div className="flex items-center gap-2 text-xs text-slate-200">
                  <Icon name="LockClosedIcon" size={15} className="text-primary shrink-0" />
                  <span>No hidden fees · Signed consent required</span>
                </div>
                <button
                  type="button"
                  onClick={() => onRequestSummary('Payment Verification CTA')}
                  className="btn-premium-primary min-h-[48px] px-6 py-3 rounded-full text-sm font-extrabold text-center inline-flex items-center justify-center gap-2 w-full xl:w-auto shrink-0 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0e17] focus-visible:outline-none"
                >
                  <span>Request My Written Cost Summary</span>
                  <Icon name="ArrowRightIcon" size={15} className="text-black shrink-0" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
