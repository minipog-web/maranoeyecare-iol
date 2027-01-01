'use client';

import React from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import VivityPureSeeCallout from '@/components/VivityPureSeeCallout';
import LensContextualLinks from '@/components/seo/LensContextualLinks';
import type { LensPageConfig } from '@/lib/lens-pages-data';
import { renderFootnoteText } from '@/lib/ui';

interface LensComparisonSectionProps {
  config: LensPageConfig;
}

export default function LensComparisonSection({ config }: LensComparisonSectionProps) {
  const { comparison, theme } = config;

  return (
    <section
      id="comparison"
      className="py-20 sm:py-28 lg:py-32 relative overflow-x-clip bg-section-education scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="absolute inset-0 texture-fresnel-rings opacity-35 pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
          <div className={`atelier-kicker mb-4 ${theme.kickerClass}`}>{comparison.kicker}</div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
            {comparison.heading}
          </h2>
          <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
            {renderFootnoteText(comparison.intro)}
          </p>
        </div>

        {/* 3 Summary Cards with Direct Guide Links */}
        <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-14 pt-4">
          {comparison.summaryCards.map((card) => {
            const isCurrent = card.lensKey === config.key;
            return (
              <div
                key={card.lensKey}
                className={`${isCurrent ? 'atelier-vitrine-featured' : 'atelier-vitrine'} relative`}
              >
                <div
                  className={`absolute -top-3.5 left-1/2 -translate-x-1/2 z-20 px-4 py-1 rounded-full text-xs font-bold uppercase tracking-[0.14em] whitespace-nowrap shadow-[0_4px_16px_rgba(0,0,0,0.6)] ${card.badgeClass}`}
                >
                  {card.badge}
                </div>
                <div className="atelier-vitrine-core h-full p-7 sm:p-8 flex flex-col justify-between overflow-hidden">
                  <div className="specular-top-light" aria-hidden="true" />
                  <div>
                    <h3 className={`text-xl font-bold mt-2 mb-1 ${card.titleClass}`}>
                      {card.title}
                    </h3>
                    <p className="text-xs font-semibold text-white/80 uppercase tracking-wider mb-4">
                      {card.subtitle}
                    </p>
                    <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] mb-6 font-normal">
                      {renderFootnoteText(card.description)}
                    </p>
                  </div>
                  <div className="space-y-4">
                    <div className="space-y-2 pt-4 border-t border-white/[0.08] text-xs">
                      {card.stats.map((stat) => (
                        <div key={stat.label} className="flex justify-between gap-2 py-1">
                          <span
                            className={`text-muted-foreground ${stat.shrinkLabel ? 'shrink-0' : ''}`}
                          >
                            {stat.label}
                          </span>
                          <span
                            className={`font-mono ${stat.valueClass} ${stat.alignRight ? 'text-right' : ''}`}
                          >
                            {renderFootnoteText(stat.value)}
                          </span>
                        </div>
                      ))}
                    </div>

                    {isCurrent ? (
                      <div className="min-h-[44px] inline-flex items-center justify-center w-full rounded-full border border-white/15 bg-white/[0.04] px-4 py-2 text-xs font-bold uppercase tracking-wider text-slate-200">
                        <Icon
                          name="CheckCircleIcon"
                          size={14}
                          className="mr-1.5 text-emerald-400"
                        />
                        <span>{card.ctaLabel}</span>
                      </div>
                    ) : (
                      <Link
                        href={card.href}
                        className={`min-h-[44px] inline-flex items-center justify-center gap-1.5 w-full rounded-full border border-white/15 bg-white/[0.05] hover:bg-primary/15 hover:border-primary/55 px-4 py-2 text-xs font-bold uppercase tracking-wider text-white hover:text-primary transition-colors touch-manipulation focus-visible:ring-2 focus-visible:outline-none ${theme.focusRingClass}`}
                      >
                        <span>{card.ctaLabel}</span>
                        <Icon name="ArrowRightIcon" size={13} />
                      </Link>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Mobile Zero-Overflow Parameter Comparison Cards */}
        <div className="md:hidden space-y-3.5">
          {comparison.metrics.map((row, idx) => (
            <div
              key={`m-comp-${idx}`}
              className="rounded-2xl border border-white/10 bg-[#07090d] p-4 space-y-2.5 shadow-lg"
            >
              <h3 className="text-xs font-bold uppercase tracking-wider text-white border-b border-white/[0.08] pb-2">
                {renderFootnoteText(row.title)}
              </h3>
              <div className="space-y-2 text-xs">
                <div className={`rounded-xl border p-2.5 ${theme.mobileCompareHighlightClass}`}>
                  <span
                    className={`block text-xs font-mono font-bold uppercase tracking-wider mb-0.5 ${theme.mobileCompareLabelClass}`}
                  >
                    {comparison.columns[0].label}
                  </span>
                  <span className="text-white font-medium leading-snug block">
                    {renderFootnoteText(row.col1)}
                  </span>
                </div>
                <div className="rounded-xl bg-white/[0.025] border border-white/[0.07] p-2.5">
                  <span className="block text-xs font-mono font-bold uppercase tracking-wider text-primary mb-0.5">
                    {comparison.columns[1].label}
                  </span>
                  <span className="text-slate-200 leading-snug block">
                    {renderFootnoteText(row.col2)}
                  </span>
                </div>
                <div className="rounded-xl bg-white/[0.025] border border-white/[0.07] p-2.5">
                  <span className="block text-xs font-mono font-bold uppercase tracking-wider text-slate-200 mb-0.5">
                    {comparison.columns[2].label}
                  </span>
                  <span className="text-slate-200 leading-snug block">
                    {renderFootnoteText(row.col3)}
                  </span>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop Accessible Side-by-Side Specifications Matrix */}
        <div className="hidden md:block atelier-table-shell">
          <div className="atelier-table-core">
            <div className="specular-top-light" aria-hidden="true" />
            <table className="w-full text-left border-collapse min-w-[720px]">
              <caption className="sr-only">{comparison.tableCaption}</caption>
              <thead>
                <tr className="border-b border-white/10 bg-white/[0.03]">
                  <th
                    scope="col"
                    className="p-5 text-xs font-bold uppercase tracking-[0.12em] text-muted-foreground w-1/4"
                  >
                    Comparison Parameter
                  </th>
                  {comparison.columns.map((col) => (
                    <th
                      key={col.key}
                      scope="col"
                      className={`p-5 text-xs font-bold uppercase tracking-[0.12em] w-1/4 ${col.headerClass}`}
                    >
                      {col.label}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06] text-sm">
                {comparison.metrics.map((row, idx) => (
                  <tr key={idx} className="hover:bg-white/[0.02] transition-colors">
                    <th scope="row" className="p-5 font-semibold text-white/95 text-left">
                      {renderFootnoteText(row.title)}
                    </th>
                    <td className={`p-5 text-xs sm:text-[13px] ${theme.tableCellActiveClass}`}>
                      {renderFootnoteText(row.col1)}
                    </td>
                    <td className="p-5 text-slate-100 font-normal text-sm sm:text-[13px]">
                      {renderFootnoteText(row.col2)}
                    </td>
                    <td className="p-5 text-slate-100 font-normal text-sm sm:text-[13px]">
                      {renderFootnoteText(row.col3)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <VivityPureSeeCallout />
        <LensContextualLinks lensName={comparison.contextualLinksLabel} />
      </div>
    </section>
  );
}
