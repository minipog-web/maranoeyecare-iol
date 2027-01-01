'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import type { LensPageConfig } from '@/lib/lens-pages-data';
import { renderFootnoteText } from '@/lib/ui';

interface LensSpecsLogisticsSectionProps {
  config: LensPageConfig;
}

export default function LensSpecsLogisticsSection({ config }: LensSpecsLogisticsSectionProps) {
  const { technicalAndLogistics, theme } = config;

  return (
    <section
      id="specs-logistics"
      className="py-20 sm:py-28 relative overflow-x-clip bg-[#090b12] scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className={`atelier-kicker mb-4 ${theme.kickerClass}`}>
            {technicalAndLogistics.kicker}
          </div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-5 tracking-tight">
            {technicalAndLogistics.heading}
          </h2>
          <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
            {renderFootnoteText(technicalAndLogistics.intro)}
          </p>
        </div>

        {/* FDA Technical & Clinical Specification Sheet */}
        <div className="atelier-vitrine mb-8 sm:mb-10">
          <div className="atelier-vitrine-core p-6 sm:p-8 lg:p-10 overflow-hidden">
            <div className="specular-top-light" aria-hidden="true" />
            <div className="flex items-center gap-2.5 mb-6">
              <Icon
                name="DocumentCheckIcon"
                size={18}
                className={`${theme.accentTextClass} shrink-0`}
              />
              <h3 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-white">
                FDA Reference &amp; Clinical Specification Sheet
              </h3>
            </div>

            <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-5">
              {technicalAndLogistics.specs.map((spec) => (
                <div key={spec.label} className="border-t border-white/[0.08] pt-4 space-y-1.5">
                  <dt
                    className={`text-xs font-mono font-bold uppercase tracking-wider ${theme.accentSoftTextClass}`}
                  >
                    {spec.label}
                  </dt>
                  <dd className="text-sm text-slate-100 leading-relaxed">
                    {renderFootnoteText(spec.value)}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>

        {/* Pre-Op Prep & Recovery Timeline */}
        <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
          {technicalAndLogistics.prepAndRecovery.map((item) => (
            <div
              key={item.step}
              className="luxury-glass-card rounded-2xl p-6 flex flex-col gap-3 overflow-hidden"
            >
              <div className="specular-top-light" aria-hidden="true" />
              <div className="flex items-center gap-3">
                <span
                  className={`inline-flex items-center justify-center w-9 h-9 rounded-xl border font-mono text-xs font-bold shrink-0 ${theme.accentBgClass} ${theme.accentBorderClass} ${theme.accentSoftTextClass}`}
                >
                  {item.step}
                </span>
                <h3 className="text-base font-semibold text-white">{item.title}</h3>
              </div>
              <p className="text-sm text-slate-200 leading-relaxed">
                {renderFootnoteText(item.detail)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
