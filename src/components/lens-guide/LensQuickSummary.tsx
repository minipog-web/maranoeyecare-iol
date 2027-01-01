'use client';

import React from 'react';
import type { LensPageConfig } from '@/lib/lens-pages-data';
import { renderFootnoteText } from '@/lib/ui';

interface LensQuickSummaryProps {
  config: LensPageConfig;
}

export default function LensQuickSummary({ config }: LensQuickSummaryProps) {
  const { quickSummary, theme, displayName } = config;

  return (
    <section
      aria-label={`${displayName} Quick Clinical Summary`}
      data-speakable="summary"
      className="py-8 sm:py-10 bg-[#07090f] border-b border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="luxury-glass-card rounded-2xl p-5 sm:p-6 overflow-hidden">
          <div className="specular-top-light" aria-hidden="true" />
          <p
            className={`text-[11px] font-bold uppercase tracking-[0.16em] mb-4 ${theme.accentSoftTextClass}`}
          >
            Quick Clinical Summary · At a Glance
          </p>
          <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {quickSummary.map((item) => (
              <div
                key={item.label}
                className="space-y-1.5 border-t sm:border-t-0 sm:even:border-l lg:border-l border-white/[0.08] pt-3 sm:pt-0 sm:even:pl-4 lg:pl-4 first:border-0 first:pt-0 first:pl-0"
              >
                <dt className="text-xs font-mono font-bold uppercase tracking-wider text-primary">
                  {item.label}
                </dt>
                <dd className="text-xs sm:text-[13.5px] text-slate-100 leading-relaxed">
                  {renderFootnoteText(item.value)}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
