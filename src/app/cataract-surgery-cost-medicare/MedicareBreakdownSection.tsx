import React from 'react';
import Icon from '@/components/ui/AppIcon';
import { renderFootnoteText } from '@/lib/ui';
import { INSURANCE_PLAN_PROFILES, MEDICARE_COVERED_LINE_ITEMS } from './costData';

export default function MedicareBreakdownSection() {
  return (
    <section
      id="medicare-breakdown"
      className="py-16 sm:py-24 relative overflow-hidden bg-section-pricing border-t border-white/[0.06] scroll-mt-24 sm:scroll-mt-28"
      aria-label="Medicare Part B Cataract Surgery Cost Breakdown"
    >
      <div
        className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-emerald-500/[0.04] via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-10 sm:mb-12">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-6 h-[1px] bg-emerald-400 shrink-0" aria-hidden="true" />
            <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-emerald-300">
              Part 1 · Insured Medical Care
            </p>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-foreground tracking-tight leading-[1.15] mb-3.5">
            What Medicare Part B Covers for{' '}
            <span className="italic font-normal text-emerald-300">Standard Cataract Surgery</span>
          </h2>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {renderFootnoteText(
              'When a cataract impairs daily vision and becomes medically necessary to remove, Medicare Part B and major commercial plans cover every core medical charge listed below [4, 8].'
            )}
          </p>
        </div>

        {/* Itemized Medicare Billing Ledger */}
        <div className="luxury-rim-card rounded-3xl overflow-hidden border border-emerald-500/25 mb-10">
          <div
            aria-hidden="true"
            className="h-[2px] w-full bg-gradient-to-r from-emerald-500/70 via-emerald-400/40 to-transparent"
          />

          {/* Desktop / Tablet Structured Table */}
          <div className="hidden md:block overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/[0.08] bg-[#080c15]">
                  <th
                    scope="col"
                    className="py-4 pl-7 pr-4 text-xs font-mono font-bold uppercase tracking-[0.15em] text-slate-300 w-[30%]"
                  >
                    Billing Component
                  </th>
                  <th
                    scope="col"
                    className="py-4 px-4 text-xs font-mono font-bold uppercase tracking-[0.15em] text-slate-300 w-[22%]"
                  >
                    Coverage Status
                  </th>
                  <th
                    scope="col"
                    className="py-4 pl-4 pr-7 text-xs font-mono font-bold uppercase tracking-[0.15em] text-slate-300 w-[48%]"
                  >
                    What Medicare Part B Covers
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] bg-[#090d16]/75">
                {MEDICARE_COVERED_LINE_ITEMS.map((item) => (
                  <tr
                    key={item.component}
                    className="hover:bg-emerald-500/[0.03] transition-colors"
                  >
                    <td className="py-5 pl-7 pr-4 align-top">
                      <p className="text-[15px] font-semibold text-white leading-snug">
                        {item.component}
                      </p>
                      <p className="text-xs font-mono text-slate-300 mt-1">{item.billingEntity}</p>
                    </td>
                    <td className="py-5 px-4 align-top">
                      <span className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-bold uppercase tracking-[0.06em] whitespace-nowrap">
                        <Icon
                          name="CheckCircleIcon"
                          size={14}
                          className="text-emerald-400 shrink-0"
                        />
                        <span>{item.coverageBadge}</span>
                      </span>
                    </td>
                    <td className="py-5 pl-4 pr-7 align-top text-sm text-slate-200 leading-relaxed">
                      {renderFootnoteText(item.detail)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Mobile Stacked Billing Ledger */}
          <div className="md:hidden divide-y divide-white/[0.07] bg-[#090d16]/80">
            {MEDICARE_COVERED_LINE_ITEMS.map((item) => (
              <div key={item.component} className="p-5 space-y-2.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-1 bg-emerald-500/15 border border-emerald-500/35 text-emerald-300 text-xs font-bold uppercase tracking-[0.05em]">
                    <Icon name="CheckCircleIcon" size={13} className="text-emerald-400 shrink-0" />
                    <span>{item.coverageBadge}</span>
                  </span>
                  <span className="text-xs font-mono text-slate-300">{item.billingEntity}</span>
                </div>
                <h3 className="text-base font-semibold text-white leading-snug">
                  {item.component}
                </h3>
                <p className="text-sm text-slate-200 leading-relaxed">
                  {renderFootnoteText(item.detail)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Your Annual Deductible & Plan Responsibility */}
        <div className="mb-6">
          <div className="flex items-center gap-2.5 mb-5">
            <Icon name="ShieldCheckIcon" size={20} className="text-emerald-400 shrink-0" />
            <h3 className="font-display text-2xl sm:text-[1.75rem] font-normal text-white leading-tight">
              Your Annual Deductible &amp; Plan Responsibility
            </h3>
          </div>

          <div className="grid md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {INSURANCE_PLAN_PROFILES.map((plan) => (
              <div
                key={plan.id}
                className="luxury-glass-card rounded-2xl p-5 sm:p-6 border border-white/[0.09] flex flex-col justify-between"
              >
                <div className="specular-top-light" aria-hidden="true" />
                <div>
                  <span className="inline-block text-xs font-mono font-bold uppercase tracking-[0.12em] text-emerald-300 mb-2">
                    {plan.coverageStatus}
                  </span>
                  <h4 className="font-display text-xl font-semibold text-white leading-snug mb-4">
                    {plan.label}
                  </h4>

                  <dl className="space-y-2.5 pb-4 mb-4 border-b border-white/[0.08] text-xs sm:text-[13px]">
                    <div className="flex items-start gap-2">
                      <Icon
                        name="CheckIcon"
                        size={15}
                        className="text-emerald-400 shrink-0 mt-0.5"
                      />
                      <div>
                        <dt className="font-semibold text-white inline">Deductible: </dt>
                        <dd className="text-slate-200 inline">{plan.deductibleRule}</dd>
                      </div>
                    </div>
                    <div className="flex items-start gap-2">
                      <Icon
                        name="CheckIcon"
                        size={15}
                        className="text-emerald-400 shrink-0 mt-0.5"
                      />
                      <div>
                        <dt className="font-semibold text-white inline">Coinsurance: </dt>
                        <dd className="text-slate-200 inline">{plan.coinsuranceRule}</dd>
                      </div>
                    </div>
                  </dl>

                  <p className="text-xs sm:text-[13.5px] text-slate-200 leading-relaxed">
                    {renderFootnoteText(plan.summary)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Explicit Annual Deductible Transparency Callout */}
        <div className="rounded-2xl bg-emerald-500/[0.06] border border-emerald-500/30 p-5 sm:p-6 flex items-start gap-3.5">
          <div className="w-9 h-9 rounded-xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center shrink-0 text-emerald-300 mt-0.5">
            <Icon name="InformationCircleIcon" size={20} />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-bold text-white mb-1">
              Important Annual Deductible &amp; Coinsurance Notice
            </p>
            <p className="text-xs sm:text-sm text-slate-100 leading-relaxed">
              {renderFootnoteText(
                'Medicare Part B covers 80% of approved charges for standard non-laser cataract surgery with a baseline monofocal lens. Your annual Part B deductible—and any applicable 20% coinsurance not paid by a Medigap supplemental policy—must be met for standard cataract surgery to carry no remaining medical balance [8].'
              )}
            </p>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed mt-2">
              <strong className="text-white">
                Prescription Eye Drops (Part D) &amp; Pre-Op Clearance:
              </strong>{' '}
              Post-operative prescription eye drops (antibiotic, steroid, and NSAID) are billed
              through Medicare Part D or commercial pharmacy benefits rather than Part B surgical
              benefits. Any required pre-op medical clearance (such as PCP labs or an EKG) bills
              under standard medical coverage.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
