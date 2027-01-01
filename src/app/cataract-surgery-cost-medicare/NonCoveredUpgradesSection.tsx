import React from 'react';
import Icon from '@/components/ui/AppIcon';
import { renderFootnoteText } from '@/lib/ui';
import { NON_COVERED_UPGRADES } from './costData';

export default function NonCoveredUpgradesSection() {
  return (
    <section
      id="non-covered-fees"
      className="py-16 sm:py-24 relative overflow-hidden bg-section-candidacy border-t border-white/[0.06] scroll-mt-24 sm:scroll-mt-28"
      aria-label="Non-Covered Out-of-Pocket Fees for Robotic Laser and Premium Multifocal Lenses"
    >
      <div
        className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-primary/[0.05] via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Editorial Section Header */}
        <div className="max-w-3xl mb-8 sm:mb-10">
          <div className="flex items-center gap-2.5 mb-3">
            <span className="w-6 h-[1px] bg-primary shrink-0" aria-hidden="true" />
            <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#e5c98c]">
              Part 2 · Exclusively Out-of-Pocket Fees
            </p>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] font-normal text-foreground tracking-tight leading-[1.15] mb-3.5">
            Non-Covered Fees:{' '}
            <span className="italic font-normal text-[#f2d69b]">
              Robotic Laser-Assisted Surgery &amp; Premium Multifocal Lenses
            </span>
          </h2>
          <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
            {renderFootnoteText(
              'Under federal CMS/Medicare rules, Medicare pays solely for medically necessary cataract removal and a conventional single-focus lens [4, 8]. Elective refractive upgrades—Robotic Laser-Assisted Cataract Surgery (with a standard monofocal lens) or an all-inclusive Premium Multifocal/EDOF package (LENSAR ALLY® robotic laser included)—are legally non-covered and exclusively patient-paid out-of-pocket.'
            )}
          </p>
        </div>

        {/* CMS Non-Covered Notice Bar */}
        <div className="rounded-2xl bg-[#141009] border border-primary/40 p-4 sm:p-5 flex items-start gap-3 mb-8 sm:mb-10">
          <Icon name="ExclamationCircleIcon" size={20} className="text-primary shrink-0 mt-0.5" />
          <p className="text-sm text-[#f8e7c4] leading-relaxed">
            <strong className="text-white">Exclusively Out-of-Pocket Billing Rule:</strong> Neither
            Medicare Part B, Medigap supplements, Medicare Advantage, nor commercial health
            insurance plans cover the upgrade fees below. These fees are never billed to insurance
            and are itemized separately in writing before scheduling.
          </p>
        </div>

        {/* Stacked Horizontal Architectural Rows */}
        <div className="space-y-5 sm:space-y-6 mb-10">
          {NON_COVERED_UPGRADES.map((upgrade) => (
            <article
              key={upgrade.id}
              className="luxury-glass-card relative overflow-hidden rounded-3xl border border-primary/30 hover:border-primary/55 transition-colors duration-200"
            >
              <div className="specular-top-light" aria-hidden="true" />
              <div
                aria-hidden="true"
                className="absolute top-0 bottom-0 left-0 w-[3px] bg-gradient-to-b from-primary via-primary/70 to-primary/25"
              />

              <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 p-5 sm:p-7 lg:p-8 pl-6 sm:pl-8 lg:pl-9 items-stretch">
                {/* Left Column: Technical Scope & Included Components */}
                <div className="lg:col-span-8 flex flex-col justify-between min-w-0">
                  <div>
                    <div className="flex flex-wrap items-center gap-2.5 mb-3">
                      <span className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-slate-200">
                        {upgrade.code}
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-xl sm:rounded-full px-3 py-1 bg-primary/15 border border-primary/45 text-[#f2d69b] text-xs font-bold uppercase tracking-[0.04em]">
                        <Icon name="BanknotesIcon" size={13} className="text-primary shrink-0" />
                        <span>{upgrade.badge}</span>
                      </span>
                    </div>

                    <div className="flex items-start gap-3 mb-2">
                      <span className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/35 flex items-center justify-center shrink-0 text-primary mt-0.5">
                        <Icon name={upgrade.icon} size={20} />
                      </span>
                      <div className="min-w-0">
                        <h3 className="font-display text-xl sm:text-2xl font-semibold text-white leading-tight">
                          {upgrade.title}
                        </h3>
                        <p className="text-xs sm:text-sm font-medium text-[#e5c98c] mt-1">
                          {upgrade.subtitle}
                        </p>
                      </div>
                    </div>

                    <p className="text-sm text-slate-200 leading-relaxed mt-3 mb-5 max-w-2xl">
                      {renderFootnoteText(upgrade.description)}
                    </p>

                    <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-2.5 text-xs sm:text-sm">
                      {upgrade.includedItems.map((item) => (
                        <li key={item} className="flex items-start gap-2 sm:last:odd:col-span-2">
                          <Icon
                            name="CheckIcon"
                            size={15}
                            className="text-primary shrink-0 mt-0.5"
                          />
                          <span className="text-slate-100 leading-snug">
                            {renderFootnoteText(item)}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* Right Column: Out-of-Pocket Payment & Financing Block */}
                <div className="lg:col-span-4 rounded-2xl bg-[#070a12]/90 border border-white/[0.09] p-5 flex flex-col justify-between gap-4">
                  <div>
                    <p className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#e5c98c] mb-1.5">
                      Out-of-Pocket Upgrade Fee
                    </p>
                    <p className="font-display text-2xl font-semibold text-[#f2d69b] leading-tight">
                      {upgrade.financingHeadline}
                    </p>
                    <p className="text-xs sm:text-[13px] text-slate-200 mt-1.5 leading-relaxed">
                      {upgrade.financingDetail}
                    </p>
                  </div>

                  <div className="space-y-2.5 pt-3.5 border-t border-white/[0.08] text-xs">
                    <p className="flex items-start gap-2 text-emerald-300 font-medium leading-snug">
                      <Icon
                        name="CheckCircleIcon"
                        size={15}
                        className="text-emerald-400 shrink-0 mt-0.5"
                      />
                      <span>{upgrade.taxNote}</span>
                    </p>
                    <p className="flex items-start gap-2 text-slate-200 leading-snug">
                      <Icon
                        name="ShieldCheckIcon"
                        size={15}
                        className="text-slate-300 shrink-0 mt-0.5"
                      />
                      <span>{upgrade.medicareNote}</span>
                    </p>
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Standalone Toric Monofocal (Astigmatism-Only Option) */}
        <div className="rounded-2xl bg-white/[0.03] border border-white/[0.12] p-5 sm:p-6 flex items-start gap-3.5 mb-6 sm:mb-8">
          <div className="w-10 h-10 rounded-xl bg-sky-500/15 border border-sky-400/35 flex items-center justify-center shrink-0 text-sky-300 mt-0.5">
            <Icon name="ScaleIcon" size={20} />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-base sm:text-lg font-semibold text-white leading-snug mb-1">
              Standalone Toric Monofocal (Astigmatism-Only Option)
            </h3>
            <p className="text-xs sm:text-sm text-slate-200 leading-relaxed max-w-4xl">
              Patients with significant corneal astigmatism who prefer a single-focus lens—or have
              macular or retinal conditions where EDOF/Trifocal optics are not advised—may elect a
              standalone <strong className="text-white">Toric Monofocal IOL</strong> to sharpen
              single-focus distance vision (reading glasses are still needed for close work). Exact
              pricing is itemized in your written quote before scheduling. Custom Toric correction
              remains included at <strong className="text-[#f2d69b]">$0 extra</strong> inside all
              premium EDOF and Trifocal packages.
            </p>
          </div>
        </div>

        {/* Crucial Reassurance Banner */}
        <div className="rounded-3xl bg-[#090f15] border border-emerald-500/35 p-5 sm:p-7 flex items-start gap-4 shadow-[0_14px_38px_rgba(0,0,0,0.45)]">
          <div className="w-11 h-11 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center shrink-0 text-emerald-300 mt-0.5">
            <Icon name="ShieldCheckIcon" size={22} />
          </div>
          <div className="min-w-0">
            <h3 className="font-display text-lg sm:text-xl font-semibold text-white leading-snug mb-1.5">
              Choosing an Upgrade Never Cancels Your Medicare Coverage
            </h3>
            <p className="text-sm text-slate-200 leading-relaxed max-w-4xl">
              {renderFootnoteText(
                'Even if you elect Robotic Laser-Assisted Cataract Surgery (with a standard monofocal lens) or an all-inclusive Premium Multifocal/EDOF lens package (laser included), Medicare Part B (or your commercial insurance plan) continues to cover your core cataract surgery, Ridgedale Surgery Center facility fee, anesthesia, and baseline lens allowance—subject to your annual deductible and coinsurance [8]. You pay out-of-pocket exclusively for the non-covered upgrade fees.'
              )}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
