'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';
import MedicalReviewBadge from '@/components/seo/MedicalReviewBadge';
import { extractDialedPhone, trackEvent, trackPhoneClick } from '@/lib/gtag';
import { renderFootnoteText } from '@/lib/ui';
import { COST_FAQS, NJ_OFFICES } from './costData';

export default function CostFaqSection() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const handleFaqToggle = (index: number, question: string) => {
    const isOpening = activeFaq !== index;
    setActiveFaq(isOpening ? index : null);
    if (isOpening) {
      trackEvent({
        action: 'cost_faq_expand',
        category: 'Engagement',
        label: question.slice(0, 60),
      });
    }
  };

  return (
    <section
      id="faq"
      className="py-16 sm:py-24 relative overflow-x-clip bg-section-faq border-t border-white/[0.06] scroll-mt-24 sm:scroll-mt-28"
      aria-label="Medicare Coverage and Non-Covered Out-of-Pocket Billing FAQs"
    >
      <div
        aria-hidden="true"
        className="absolute inset-0 texture-architectural-columns opacity-50 pointer-events-none"
      />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          {/* Left Sticky Rail */}
          <div className="lg:col-span-4 lg:sticky lg:top-28">
            <div className="flex items-center gap-2.5 mb-3">
              <span className="w-6 h-[1px] bg-primary shrink-0" aria-hidden="true" />
              <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#e5c98c]">
                Part 5 · Billing FAQs
              </p>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-normal text-foreground tracking-tight leading-[1.15] mb-4">
              Medicare Coverage &amp;{' '}
              <span className="italic font-normal text-[#f2d69b]">Out-of-Pocket Billing FAQs</span>
            </h2>
            <p className="text-sm text-slate-200 leading-relaxed mb-5">
              Straight answers on Medicare Part B deductibles, Medigap coinsurance, and non-covered
              fees for Robotic Laser-Assisted Cataract Surgery and Premium Multifocal lenses.
            </p>
            <div className="mb-6">
              <MedicalReviewBadge compact />
            </div>

            {/* Direct NJ Benefits Coordinator Card */}
            <div className="luxury-glass-card rounded-2xl p-5 border border-white/[0.09]">
              <div className="specular-top-light" aria-hidden="true" />
              <div className="flex items-center gap-2.5 mb-4 pb-3 border-b border-white/[0.07]">
                <span className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/35 flex items-center justify-center shrink-0 text-primary">
                  <Icon name="PhoneIcon" size={16} />
                </span>
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#e5c98c]">
                    Direct NJ Benefits Line
                  </p>
                  <p className="text-xs text-slate-300">Speak with a surgical coordinator</p>
                </div>
              </div>

              <div className="divide-y divide-white/[0.06]">
                {NJ_OFFICES.map((office) => (
                  <div key={office.city} className="py-3 first:pt-0 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2 mb-0.5">
                      <span className="text-sm font-semibold text-white">{office.city}</span>
                      <span className="text-xs font-mono text-slate-300">{office.county}</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-snug mb-1.5">{office.address}</p>
                    <a
                      href={office.phoneHref}
                      suppressHydrationWarning
                      aria-label={`Call Marano Eye Care ${office.city} at ${office.phone}`}
                      onClick={(e) => {
                        const dialed = extractDialedPhone(e.currentTarget, office.phone);
                        trackPhoneClick(`Cost FAQ Card: ${office.city}`, dialed);
                      }}
                      className="inline-flex items-center gap-1.5 min-h-[44px] text-sm font-mono font-bold text-[#f2d69b] hover:text-white transition-colors touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <Icon name="PhoneIcon" variant="solid" size={13} className="text-primary" />
                      <span suppressHydrationWarning>{office.phone}</span>
                    </a>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Rail: 7 Interactive Accordion Items */}
          <div className="lg:col-span-8 space-y-3.5">
            {COST_FAQS.map((faq, index) => {
              const isOpen = activeFaq === index;
              return (
                <div
                  key={faq.question}
                  className="p-1 rounded-[1.5rem] bg-white/[0.025] border border-white/[0.08] transition-colors hover:border-primary/30"
                >
                  <div className="rounded-[calc(1.5rem-4px)] bg-[#090c14] overflow-hidden">
                    <button
                      type="button"
                      id={`cost-faq-button-${index}`}
                      aria-controls={`cost-faq-answer-${index}`}
                      aria-expanded={isOpen}
                      onClick={() => handleFaqToggle(index, faq.question)}
                      className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4 hover:bg-white/[0.02] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none transition-colors min-h-[58px]"
                    >
                      <span className="text-base sm:text-lg font-medium text-white leading-snug">
                        {faq.question}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full border border-white/15 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? 'rotate-180 bg-primary text-black border-primary'
                            : 'text-slate-300 bg-white/[0.03]'
                        }`}
                      >
                        <Icon name="ChevronDownIcon" size={14} />
                      </span>
                    </button>

                    <div
                      id={`cost-faq-answer-${index}`}
                      role="region"
                      aria-labelledby={`cost-faq-button-${index}`}
                      aria-hidden={!isOpen}
                      className={`grid transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 ease-out ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100 visible'
                          : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 pt-3.5 text-sm sm:text-[15.5px] text-slate-100 leading-relaxed border-t border-white/[0.07]">
                          <p>{renderFootnoteText(faq.answer)}</p>
                          <div className="mt-4 rounded-xl bg-primary/[0.07] border border-primary/25 px-4 py-3 flex items-start gap-2.5">
                            <Icon
                              name="CheckBadgeIcon"
                              size={16}
                              className="text-primary shrink-0 mt-0.5"
                            />
                            <p className="text-xs sm:text-[13px] text-[#f5e4c3] leading-relaxed">
                              <strong className="font-semibold text-white">Key Takeaway:</strong>{' '}
                              {renderFootnoteText(faq.takeaway)}
                            </p>
                          </div>
                        </div>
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
