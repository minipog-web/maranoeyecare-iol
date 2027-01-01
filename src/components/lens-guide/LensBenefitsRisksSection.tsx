'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import { trackEvent } from '@/lib/gtag';
import { GENERAL_SURGICAL_DISCLOSURES, type LensPageConfig } from '@/lib/lens-pages-data';
import { renderFootnoteText } from '@/lib/ui';

interface LensBenefitsRisksSectionProps {
  config: LensPageConfig;
}

export default function LensBenefitsRisksSection({ config }: LensBenefitsRisksSectionProps) {
  const { benefitsRisks, theme, eventPrefix, analyticsKey } = config;
  const [glossaryOpen, setGlossaryOpen] = useState(false);

  const toggleGlossary = () => {
    const next = !glossaryOpen;
    setGlossaryOpen(next);
    trackEvent({
      action: `${eventPrefix}_glossary_toggle`,
      category: 'Engagement',
      label: `${analyticsKey}:${next ? 'open' : 'close'}`,
    });
  };

  return (
    <section
      id="benefits-risks"
      className="py-20 sm:py-28 relative overflow-x-clip bg-[#080a11] scroll-mt-24 sm:scroll-mt-28"
    >
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="max-w-3xl mx-auto text-center mb-12 sm:mb-16">
          <div className={`atelier-kicker mb-4 ${theme.kickerClass}`}>{benefitsRisks.kicker}</div>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-5 tracking-tight">
            {benefitsRisks.heading}
          </h2>
          <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
            {renderFootnoteText(benefitsRisks.intro)}
          </p>
        </div>

        {/* Dual Card: Unique Benefits vs. Candid Trade-Offs & FDA Notes */}
        <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-8 sm:mb-10">
          {/* Unique Clinical Benefits */}
          <div className="atelier-vitrine">
            <div className="atelier-vitrine-core h-full p-6 sm:p-8 flex flex-col overflow-hidden">
              <div className="specular-top-light" aria-hidden="true" />
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-500/75 via-emerald-400/35 to-transparent pointer-events-none"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/12 border border-emerald-500/30 flex items-center justify-center shrink-0 text-emerald-400">
                    <Icon name="CheckCircleIcon" size={22} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    Unique Clinical Benefits
                  </h3>
                </div>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-emerald-500/12 border border-emerald-500/30 text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                  Unique Advantages
                </span>
              </div>

              <ul className="space-y-4 text-sm sm:text-[15px] text-slate-100 leading-relaxed">
                {benefitsRisks.uniqueBenefits.map((item) => (
                  <li key={item.lead} className="flex items-start gap-3">
                    <Icon
                      name="CheckCircleIcon"
                      size={17}
                      className="text-emerald-400 shrink-0 mt-1"
                    />
                    <span>
                      <strong className="text-white font-semibold">{item.lead}</strong>{' '}
                      {renderFootnoteText(item.detail)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Honest Risks, Limitations & FDA Safety Notes */}
          <div className="atelier-vitrine">
            <div className="atelier-vitrine-core h-full p-6 sm:p-8 flex flex-col overflow-hidden">
              <div className="specular-top-light" aria-hidden="true" />
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-amber-500/75 via-amber-400/35 to-transparent pointer-events-none"
              />
              <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/12 border border-amber-500/30 flex items-center justify-center shrink-0 text-amber-300">
                    <Icon name="ExclamationTriangleIcon" size={22} />
                  </div>
                  <h3 className="text-lg sm:text-xl font-semibold text-white">
                    Risks &amp; Honest Trade-Offs
                  </h3>
                </div>
                <span className="inline-flex items-center px-2.5 py-1 rounded-full bg-amber-500/12 border border-amber-500/30 text-[11px] font-bold uppercase tracking-wider text-amber-200">
                  Limitations &amp; Risks
                </span>
              </div>

              <ul className="space-y-4 text-sm sm:text-[15px] text-slate-100 leading-relaxed">
                {benefitsRisks.uniqueRisks.map((item) => (
                  <li key={item.lead} className="flex items-start gap-3">
                    <Icon
                      name="InformationCircleIcon"
                      size={17}
                      className="text-amber-300 shrink-0 mt-1"
                    />
                    <span>
                      <strong className="text-white font-semibold">{item.lead}</strong>{' '}
                      {renderFootnoteText(item.detail)}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* General Cataract & IOL Surgical Safety Disclosures */}
        <div className="luxury-glass-card rounded-3xl p-6 sm:p-8 mb-6 overflow-hidden">
          <div className="specular-top-light" aria-hidden="true" />
          <div className="flex items-center gap-2.5 mb-5">
            <Icon name="ShieldCheckIcon" size={18} className="text-primary shrink-0" />
            <h3 className="text-xs sm:text-[13px] font-bold uppercase tracking-[0.14em] text-primary">
              Important Cataract &amp; IOL Surgical Safety Disclosures (Applies to All Lenses)
            </h3>
          </div>
          <div className="grid md:grid-cols-3 gap-5 sm:gap-6">
            {GENERAL_SURGICAL_DISCLOSURES.map((item) => (
              <div key={item.title} className="space-y-1.5">
                <h4 className="text-sm font-semibold text-white">{item.title}</h4>
                <p className="text-xs sm:text-[13.5px] text-slate-200 leading-relaxed">
                  {renderFootnoteText(item.detail)}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Collapsible Plain-English Optical Glossary */}
        <div className="atelier-vitrine">
          <div className="atelier-vitrine-core overflow-hidden">
            <div className="specular-top-light" aria-hidden="true" />
            <button
              type="button"
              id={`${eventPrefix}-glossary-toggle`}
              aria-expanded={glossaryOpen}
              aria-controls={`${eventPrefix}-glossary-panel`}
              onClick={toggleGlossary}
              className={`w-full min-h-[56px] px-5 sm:px-7 py-4 flex items-center justify-between gap-4 text-left hover:bg-white/[0.025] transition-colors touch-manipulation focus-visible:ring-2 focus-visible:outline-none ${theme.focusRingClass}`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="w-9 h-9 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 text-primary">
                  <Icon name="BookOpenIcon" size={18} />
                </div>
                <div className="min-w-0">
                  <span className="block text-sm sm:text-base font-semibold text-white">
                    Clinical Terms Explained in Plain English
                  </span>
                  <span className="block text-xs text-slate-300">
                    Quick glossary of optical terms used in this guide (
                    {benefitsRisks.glossary.length} terms)
                  </span>
                </div>
              </div>
              <span
                className={`w-8 h-8 rounded-full border border-white/15 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                  glossaryOpen
                    ? 'rotate-180 bg-primary text-black border-primary'
                    : 'bg-white/[0.04] text-slate-200'
                }`}
              >
                <Icon name="ChevronDownIcon" size={14} />
              </span>
            </button>

            <div
              id={`${eventPrefix}-glossary-panel`}
              role="region"
              aria-labelledby={`${eventPrefix}-glossary-toggle`}
              aria-hidden={!glossaryOpen}
              className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                glossaryOpen
                  ? 'grid-rows-[1fr] opacity-100 visible'
                  : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none'
              }`}
            >
              <div className="overflow-hidden">
                <dl className="grid sm:grid-cols-2 gap-x-8 gap-y-5 px-5 sm:px-7 pb-6 pt-4 border-t border-white/[0.07]">
                  {benefitsRisks.glossary.map((entry) => (
                    <div key={entry.term} className="space-y-1">
                      <dt className={`text-sm font-bold ${theme.accentSoftTextClass}`}>
                        {entry.term}
                      </dt>
                      <dd className="text-xs sm:text-[13.5px] text-slate-200 leading-relaxed">
                        {entry.definition}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
