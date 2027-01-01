'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Icon from '@/components/ui/AppIcon';
import GoogleReviewPill from '@/app/components/GoogleReviewPill';
import LensGuideHero from '@/components/lens-guide/LensGuideHero';
import LensJumpNav from '@/components/lens-guide/LensJumpNav';
import LensQuickSummary from '@/components/lens-guide/LensQuickSummary';
import LensVisionSimulator from '@/components/lens-guide/LensVisionSimulator';
import LensBenefitsRisksSection from '@/components/lens-guide/LensBenefitsRisksSection';
import LensComparisonSection from '@/components/lens-guide/LensComparisonSection';
import LensSpecsLogisticsSection from '@/components/lens-guide/LensSpecsLogisticsSection';
import { trackEvent } from '@/lib/gtag';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
import { LENS_PAGE_CONFIGS, type LensPageKey } from '@/lib/lens-pages-data';
import { handleSpotlightMouseMove, renderFootnoteText } from '@/lib/ui';

interface LensGuideTemplateProps {
  lensKey: LensPageKey;
  initialReviews?: GoogleReviewsSummary;
}

export default function LensGuideTemplate({ lensKey, initialReviews }: LensGuideTemplateProps) {
  const config = LENS_PAGE_CONFIGS[lensKey];
  const { theme, physics, candidacy, pricingLaser, patientStories, faqs, eventPrefix } = config;
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  useEffect(() => {
    trackEvent({
      action: 'lens_guide_view',
      category: 'Lens Guide',
      label: config.analyticsKey,
    });
  }, [config.analyticsKey]);

  const handleFaqClick = (index: number, question: string) => {
    const isOpening = activeFaq !== index;
    setActiveFaq(isOpening ? index : null);
    if (isOpening) {
      trackEvent({
        action: `${eventPrefix}_faq_expand`,
        category: 'Engagement',
        label: question.slice(0, 60),
      });
    }
  };

  return (
    <article aria-label={`${config.displayName} Clinical Guide`} className="flex flex-col w-full">
      <LensGuideHero config={config} initialReviews={initialReviews} />
      <LensJumpNav config={config} />
      <LensQuickSummary config={config} />

      {/* Optical Physics Section */}
      <section
        id={physics.sectionId}
        className="py-20 sm:py-28 lg:py-32 relative overflow-x-clip bg-section-physics scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="absolute inset-0 texture-ray-grid opacity-30 pointer-events-none" />
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[850px] h-[550px] rounded-full pointer-events-none"
          style={{
            background: `radial-gradient(ellipse at center, rgba(${theme.auraRgb}, 0.06) 0%, rgba(197, 160, 89, 0.05) 45%, transparent 70%)`,
          }}
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
            <div className={`atelier-kicker mb-4 ${theme.kickerClass}`}>{physics.kicker}</div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
              {physics.heading}
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              {renderFootnoteText(physics.intro)}
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8">
            {physics.pillars.map((pillar) => (
              <div
                key={pillar.title}
                onMouseMove={handleSpotlightMouseMove}
                className="pointer-sheen-card atelier-vitrine group"
              >
                <div className="atelier-vitrine-core h-full p-7 sm:p-8 flex flex-col justify-between overflow-hidden">
                  <div className="specular-top-light" aria-hidden="true" />
                  <div
                    className={`w-12 h-12 rounded-2xl border flex items-center justify-center mb-6 ${pillar.iconBgClass} ${pillar.iconTextClass}`}
                  >
                    <Icon name={pillar.icon} size={22} />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-foreground mb-3">{pillar.title}</h3>
                    <p className="text-[15px] sm:text-[15.5px] text-slate-100 leading-[1.7] font-normal">
                      {renderFootnoteText(pillar.description)}
                    </p>
                  </div>
                  <div
                    className={`mt-8 pt-4 border-t border-white/[0.06] text-xs font-bold uppercase tracking-[0.14em] flex items-center gap-1.5 ${pillar.tagTextClass}`}
                  >
                    <span className={`w-1.5 h-1.5 rounded-full ${pillar.dotBgClass}`} />
                    {pillar.tag}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" aria-hidden="true" />

      <LensVisionSimulator config={config} />

      <hr className="section-divider" aria-hidden="true" />

      <LensBenefitsRisksSection config={config} />

      <hr className="section-divider" aria-hidden="true" />

      <LensComparisonSection config={config} />

      <hr className="section-divider" aria-hidden="true" />

      {/* Candidacy & Lifestyle Matching */}
      <section
        id="candidates"
        className="py-20 sm:py-28 lg:py-32 relative overflow-x-clip bg-section-candidacy scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="absolute inset-0 texture-integrity-mesh opacity-35 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-14 sm:mb-20">
            <div className={`atelier-kicker mb-4 ${theme.kickerClass}`}>{candidacy.kicker}</div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
              {candidacy.heading}
            </h2>
            <p className="text-slate-100 leading-[1.7] text-[15.5px] sm:text-base max-w-2xl mx-auto font-normal">
              {candidacy.intro}
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
            <div className="atelier-vitrine">
              <div className="atelier-vitrine-core h-full p-7 sm:p-9 flex flex-col justify-between overflow-hidden">
                <div className="specular-top-light" aria-hidden="true" />
                <div
                  aria-hidden="true"
                  className={`absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r ${theme.accentBarGradientClass} pointer-events-none`}
                />
                <div>
                  <div className="flex items-center gap-3.5 mb-8">
                    <div
                      className={`w-11 h-11 rounded-2xl border flex items-center justify-center shrink-0 ${theme.accentBgClass} ${theme.accentBorderClass} ${theme.accentTextClass}`}
                    >
                      <Icon name="CheckCircleIcon" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">
                        {candidacy.idealHeading}
                      </h3>
                      <p
                        className={`text-xs font-mono uppercase tracking-wider ${theme.accentTextClass}`}
                      >
                        {candidacy.idealSubheading}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-4 text-sm sm:text-[15px] text-slate-100 font-normal leading-relaxed">
                    {candidacy.idealPoints.map((pt) => (
                      <li key={pt.lead} className="flex items-start gap-3">
                        <span
                          className={`w-1.5 h-1.5 rounded-full mt-2 shrink-0 ${theme.accentDotClass}`}
                        />
                        <span>
                          <strong className="text-white font-medium">{pt.lead}</strong>{' '}
                          {renderFootnoteText(pt.text)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="atelier-vitrine">
              <div className="atelier-vitrine-core h-full p-7 sm:p-9 flex flex-col justify-between overflow-hidden">
                <div className="specular-top-light" aria-hidden="true" />
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-primary/70 via-primary/35 to-transparent pointer-events-none"
                />
                <div>
                  <div className="flex items-center gap-3.5 mb-8">
                    <div className="w-11 h-11 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0 text-primary">
                      <Icon name="InformationCircleIcon" size={24} />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold text-foreground">
                        {candidacy.alternativeHeading}
                      </h3>
                      <p className="text-xs text-primary/90 font-mono uppercase tracking-wider">
                        {candidacy.alternativeSubheading}
                      </p>
                    </div>
                  </div>
                  <ul className="space-y-4 text-sm sm:text-[15px] text-slate-100 font-normal leading-relaxed">
                    {candidacy.alternativePoints.map((pt) => (
                      <li key={pt.lead} className="flex items-start gap-3">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0" />
                        <div className="space-y-1.5">
                          <span>
                            <strong className="text-white font-medium">{pt.lead}</strong>{' '}
                            {renderFootnoteText(pt.text)}
                          </span>
                          {pt.linkHref && pt.linkLabel && (
                            <Link
                              href={pt.linkHref}
                              className="inline-flex items-center gap-1 min-h-[44px] py-1 text-xs font-bold uppercase tracking-wider text-primary hover:underline rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                            >
                              <span>{pt.linkLabel}</span>
                              <Icon name="ArrowRightIcon" size={12} />
                            </Link>
                          )}
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" aria-hidden="true" />

      {/* Transparent Pricing & LENSAR ALLY® Toric Precision */}
      <section
        id="pricing-laser"
        className="py-20 sm:py-28 lg:py-32 relative overflow-x-clip bg-section-lensar scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="absolute inset-0 texture-laser-reticle opacity-35 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
            <div className="lg:col-span-7">
              <div className={`atelier-kicker mb-4 ${theme.kickerClass}`}>
                {pricingLaser.kicker}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-6 tracking-tight">
                {pricingLaser.headingPrefix}
                <span className="font-semibold text-gradient-primary">
                  {pricingLaser.headingHighlight}
                </span>
              </h2>
              <p className="text-base text-slate-100 leading-[1.7] mb-7 font-normal max-w-xl">
                {renderFootnoteText(pricingLaser.intro)}
              </p>

              <div
                className={`p-1 rounded-2xl border shadow-lg max-w-xl mb-6 ${theme.accentBorderClass} bg-gradient-to-r from-white/[0.06] to-transparent`}
              >
                <div className="p-4 rounded-[calc(1rem-2px)] bg-[#0a0c12] flex items-center gap-3.5">
                  <Icon
                    name="SparklesIcon"
                    size={24}
                    className={`${theme.accentTextClass} shrink-0`}
                  />
                  <p className="text-sm font-medium text-white leading-relaxed">
                    <strong className={`${theme.accentTextClass} font-bold`}>
                      {pricingLaser.calloutTitle}
                    </strong>{' '}
                    {renderFootnoteText(pricingLaser.calloutText)}
                  </p>
                </div>
              </div>

              <Link
                href="/cataract-surgery-cost-medicare"
                className="inline-flex items-center justify-center gap-2 min-h-[48px] px-5 py-2.5 rounded-full border border-emerald-400/35 bg-emerald-500/10 text-emerald-300 hover:bg-emerald-500/20 text-sm font-bold text-center transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <Icon name="DocumentCheckIcon" size={16} />
                <span>Estimate Your Medicare &amp; Out-of-Pocket Cost</span>
                <Icon name="ArrowRightIcon" size={14} />
              </Link>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-4">
              {/* All-Inclusive Package Breakdown */}
              <div className="atelier-vitrine-featured">
                <div className="atelier-vitrine-core p-6 overflow-hidden">
                  <div className="specular-top-light" aria-hidden="true" />
                  <h3 className="text-xs font-bold uppercase tracking-[0.14em] text-primary mb-4">
                    Transparent Package Breakdown
                  </h3>
                  <dl className="divide-y divide-white/[0.07] text-sm">
                    {pricingLaser.packageItems.map((row) => (
                      <div
                        key={row.label}
                        className="py-3 flex items-baseline justify-between gap-3"
                      >
                        <dt className="text-slate-200 leading-snug">{row.label}</dt>
                        <dd
                          className={`font-mono font-bold text-right shrink-0 ${
                            row.highlight ? 'text-primary text-base' : 'text-white'
                          }`}
                        >
                          {renderFootnoteText(row.value)}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>

              {pricingLaser.featureCards.map((card) => (
                <div key={card.title} className="atelier-vitrine">
                  <div className="atelier-vitrine-core p-5 flex items-start gap-4 overflow-hidden">
                    <div className="specular-top-light" aria-hidden="true" />
                    <div
                      className={`w-11 h-11 rounded-xl border flex items-center justify-center shrink-0 font-bold text-sm ${card.iconBgClass} ${card.iconTextClass}`}
                    >
                      {card.badgeText ? (
                        card.badgeText
                      ) : (
                        <Icon name={card.icon || 'SparklesIcon'} size={20} />
                      )}
                    </div>
                    <div>
                      <h3 className="text-sm font-bold text-white mb-1">{card.title}</h3>
                      <p className="text-sm text-slate-200 leading-relaxed font-normal">
                        {card.description}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" aria-hidden="true" />

      <LensSpecsLogisticsSection config={config} />

      <hr className="section-divider" aria-hidden="true" />

      {/* Verified Lens-Specific NJ Patient Stories */}
      <section
        id="reviews"
        className="py-20 sm:py-24 relative overflow-x-clip bg-[#07090f] scroll-mt-24 sm:scroll-mt-28"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10 sm:mb-12">
            <div className="max-w-2xl">
              <div className={`atelier-kicker mb-3 ${theme.kickerClass}`}>
                {patientStories.kicker}
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-normal sm:font-medium text-foreground leading-tight tracking-tight mb-2">
                {patientStories.heading}
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
                {patientStories.intro}
              </p>
            </div>
            <GoogleReviewPill initialSummary={initialReviews} className="shrink-0" />
          </div>

          <div className="grid md:grid-cols-3 gap-5 sm:gap-6 items-stretch">
            {patientStories.stories.map((story) => (
              <figure
                key={story.author}
                className="luxury-glass-card rounded-2xl p-5 sm:p-6 flex flex-col justify-between overflow-hidden"
              >
                <div className="specular-top-light" aria-hidden="true" />
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div
                      role="img"
                      aria-label="5 out of 5 stars"
                      className="inline-flex items-center gap-0.5 shrink-0"
                    >
                      {[0, 1, 2, 3, 4].map((i) => (
                        <Icon
                          key={i}
                          name="StarIcon"
                          variant="solid"
                          size={13}
                          className="text-primary shrink-0"
                        />
                      ))}
                    </div>
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${
                        story.isCurrentLens
                          ? `${theme.accentBgClass} ${theme.accentBorderClass} ${theme.accentSoftTextClass}`
                          : 'bg-white/[0.05] border-white/15 text-slate-200'
                      }`}
                    >
                      {story.tag}
                    </span>
                  </div>
                  <blockquote className="text-[14.5px] sm:text-[15px] text-slate-100 leading-relaxed mb-5">
                    &ldquo;{story.quote}&rdquo;
                  </blockquote>
                </div>

                <figcaption className="pt-3.5 border-t border-white/[0.08] space-y-1.5">
                  <div className="flex items-baseline justify-between gap-2">
                    <span className="text-sm font-bold text-white">{story.author}</span>
                    <span className="text-xs text-slate-300 shrink-0">{story.city}</span>
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-1.5 text-xs">
                    <span className="inline-flex items-center gap-1 font-semibold text-primary">
                      <Icon name="CheckBadgeIcon" size={13} className="text-primary shrink-0" />
                      <span>{story.surgeon}</span>
                    </span>
                    <span className="text-slate-200 font-medium">{story.lens}</span>
                  </div>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" aria-hidden="true" />

      {/* Accessible FAQ Accordions */}
      <section
        id="faq"
        className="py-20 sm:py-28 lg:py-32 relative overflow-x-clip bg-section-faq scroll-mt-24 sm:scroll-mt-28"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 texture-architectural-columns opacity-40 pointer-events-none"
        />
        <span id="faqs" className="sr-only top-0 left-0" aria-hidden="true" />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-14 sm:mb-20">
            <div className={`atelier-kicker mb-4 ${theme.kickerClass}`}>{faqs.kicker}</div>
            <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal sm:font-medium text-foreground leading-tight mb-5 tracking-tight">
              {faqs.heading}
            </h2>
            <p className="text-slate-100 text-[15.5px] sm:text-base max-w-xl mx-auto leading-[1.7] font-normal">
              {faqs.intro}
            </p>
          </div>

          <div className="space-y-4">
            {faqs.items.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={faq.question}
                  className={isOpen ? 'atelier-vitrine-featured' : 'atelier-vitrine'}
                >
                  <div className="atelier-vitrine-core overflow-hidden">
                    <div className="specular-top-light" aria-hidden="true" />
                    {isOpen && (
                      <div
                        aria-hidden="true"
                        className={`absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-gradient-to-b ${theme.faqOpenBarClass}`}
                      />
                    )}
                    <button
                      type="button"
                      id={`${eventPrefix}-faq-button-${index}`}
                      aria-controls={`${eventPrefix}-faq-answer-${index}`}
                      onClick={() => handleFaqClick(index, faq.question)}
                      className={`w-full min-h-[56px] p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] focus-visible:ring-2 focus-visible:outline-none transition-colors ${theme.focusRingClass}`}
                      aria-expanded={isOpen}
                    >
                      <span className="text-base sm:text-lg font-medium text-foreground">
                        {faq.question}
                      </span>
                      <div
                        className={`w-8 h-8 rounded-full border border-white/10 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? theme.faqOpenButtonClass
                            : 'text-muted-foreground bg-white/[0.03]'
                        }`}
                      >
                        <Icon name="ChevronDownIcon" size={14} />
                      </div>
                    </button>

                    <div
                      id={`${eventPrefix}-faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`${eventPrefix}-faq-button-${index}`}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100 visible'
                          : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 pb-6 sm:px-6 sm:pb-6 text-[15.5px] sm:text-base text-slate-100 leading-[1.7] border-t border-white/[0.05] pt-4 font-normal">
                          {renderFootnoteText(faq.answer)}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </article>
  );
}
