'use client';

import React, { useEffect } from 'react';
import Link from 'next/link';
import MedicalReviewBadge from '@/components/seo/MedicalReviewBadge';
import Icon from '@/components/ui/AppIcon';
import { trackEvent } from '@/lib/gtag';
import { updateUrlHash } from '@/lib/tracking-params';
import { renderFootnoteText, smoothScrollToElement } from '@/lib/ui';
import CostCoverageEstimator from './CostCoverageEstimator';
import CostFaqSection from './CostFaqSection';
import MedicareBreakdownSection from './MedicareBreakdownSection';
import NonCoveredUpgradesSection from './NonCoveredUpgradesSection';
import PaymentVerificationSection from './PaymentVerificationSection';
import HeroConsultationForm from '@/app/components/HeroConsultationForm';

const JUMP_LINKS = [
  { id: 'medicare-breakdown', label: 'Medicare Breakdown' },
  { id: 'non-covered-fees', label: 'Non-Covered Fees' },
  { id: 'cost-estimator', label: 'Bill Split Tool' },
  { id: 'payment-options', label: 'HSA/FSA & Financing' },
  { id: 'faq', label: 'Billing FAQs' },
] as const;

export default function CostMedicareClient() {
  useEffect(() => {
    trackEvent({
      action: 'cost_medicare_page_view',
      category: 'Landing Page',
      label: 'cataract-surgery-cost-medicare',
    });
  }, []);

  const scrollToConsultation = (label: string) => {
    trackEvent({
      action: 'cost_page_cta_click',
      category: 'Conversion',
      label,
    });
    smoothScrollToElement('consultation');
    updateUrlHash('consultation');
  };

  const handleSectionJump = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    smoothScrollToElement(sectionId);
    updateUrlHash(sectionId);
  };

  return (
    <>
      {/* ── Editorial Financial Reference Masthead ── */}
      <section className="relative overflow-hidden bg-background pt-[calc(5.5rem+env(safe-area-inset-top,0px))] sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20">
        <div
          className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/35 to-transparent pointer-events-none"
          aria-hidden="true"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-primary/[0.04] via-transparent to-emerald-500/[0.02] pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Breadcrumb & On-Page Navigation */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pb-3.5 mb-8 sm:mb-10 border-b border-white/[0.08]">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs sm:text-[13px] text-slate-300"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 min-h-[44px] pr-1 hover:text-primary transition-colors touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <Icon name="ArrowLeftIcon" size={13} className="shrink-0" />
                <span>Home</span>
              </Link>
              <span className="text-white/25" aria-hidden="true">
                /
              </span>
              <span className="text-[#f2d69b] font-medium">Medicare &amp; Cost Breakdown</span>
            </nav>

            <nav
              aria-label="On this page"
              className="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs font-mono text-slate-200"
            >
              {JUMP_LINKS.map((item) => (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => handleSectionJump(e, item.id)}
                  className="inline-flex items-center min-h-[44px] hover:text-[#f2d69b] transition-colors border-b border-transparent hover:border-primary/60 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none rounded-sm whitespace-nowrap"
                >
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          {/* 2-Column Editorial Masthead + Above-the-Fold Written Cost Summary Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start mb-10 sm:mb-12">
            <div className="lg:col-span-7 min-w-0">
              <div className="flex items-center gap-3 mb-4">
                <span className="w-6 h-[1px] bg-primary shrink-0" aria-hidden="true" />
                <p className="text-xs font-mono font-bold uppercase tracking-[0.18em] text-[#e5c98c]">
                  Medicare Part B Billing Guide · New Jersey
                </p>
              </div>

              <h1 className="font-display text-[clamp(2.05rem,1.25rem+3vw,3.5rem)] font-medium leading-[1.09] tracking-display-tight text-white mb-4">
                Medicare Coverage &amp;{' '}
                <span className="hero-display-gold font-semibold">
                  Cataract Surgery Cost Breakdown
                </span>
              </h1>

              <p className="text-[15px] sm:text-lg text-slate-200 leading-relaxed max-w-2xl mb-6">
                {renderFootnoteText(
                  'Does Medicare cover cataract surgery? Yes—Medicare Part B covers 80% of approved core cataract surgery charges (surgeon, facility, anesthesia, and baseline monofocal lens) after your annual deductible; Medigap typically covers the remaining 20% [8]. Optional upgrades start around ~$66/mo per eye (laser + monofocal) or ~$170/mo per eye (premium IOL + laser, 24-mo 0% APR; ~$1,584–$4,080 equivalent), HSA/FSA eligible, with an itemized written quote upfront.'
                )}
              </p>

              {/* Primary Actions & Review Credit */}
              <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-4 mb-5">
                <a
                  href="#cost-estimator"
                  onClick={(e) => handleSectionJump(e, 'cost-estimator')}
                  className="btn-premium-secondary inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-bold min-h-[48px] w-full sm:w-auto touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <span>Try Interactive Bill Split Tool</span>
                  <Icon name="ChevronDownIcon" size={15} className="text-primary shrink-0" />
                </a>

                <a
                  href="#medicare-breakdown"
                  onClick={(e) => handleSectionJump(e, 'medicare-breakdown')}
                  className="inline-flex items-center justify-center gap-1.5 px-3 py-2 text-slate-200 hover:text-[#f2d69b] text-sm font-semibold min-h-[44px] transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none rounded-lg"
                >
                  <span>See Medicare Line Items</span>
                  <Icon name="ArrowRightIcon" size={14} className="text-primary shrink-0" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <MedicalReviewBadge compact lastUpdated="December 2026" />
                <span className="text-xs font-mono text-slate-300">
                  40,000+ NJ surgeries · Written quote upfront · No hidden fees
                </span>
              </div>
            </div>

            {/* Right: Above-the-Fold 3-Field Medicare & Cost Summary Form */}
            <div className="lg:col-span-5 min-w-0">
              <div className="relative hero-doppel-frame">
                <div className="relative hero-doppel-core p-4 sm:p-6 overflow-hidden">
                  <div
                    className="absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#F6E6C4]/80 to-transparent pointer-events-none z-10"
                    aria-hidden="true"
                  />
                  <HeroConsultationForm
                    embedded
                    heading="Get Your Written Medicare & Cost Summary"
                    subheading="Our coordinator checks your Part B / Medigap coverage & provides an itemized quote upfront."
                    submitLabel="Request My Written Cost Summary"
                    sourceTag="Cost & Medicare Hero Form"
                    idPrefix="cost-hero"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* At-a-Glance 2-Column Coverage Rule Strip */}
          <div className="grid md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            <div className="rounded-2xl bg-[#080f12] border border-emerald-500/35 p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-2.5">
                  <Icon name="ShieldCheckIcon" size={20} className="text-emerald-400 shrink-0" />
                  <p className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-emerald-300">
                    Covered by Medicare Part B &amp; Insurance
                  </p>
                </div>
                <p className="text-sm text-slate-100 leading-relaxed">
                  {renderFootnoteText(
                    'Core cataract removal (CPT 66984), Ridgedale Surgery Center facility fee, anesthesia, standard surgical equipment, baseline single-focus monofocal lens, and 90-day post-op visits—after your annual deductible and applicable coinsurance [8].'
                  )}
                </p>
              </div>
              <a
                href="#medicare-breakdown"
                onClick={(e) => handleSectionJump(e, 'medicare-breakdown')}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-emerald-300 hover:text-emerald-200 min-h-[44px] w-fit transition-colors rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <span>View itemized Medicare line items</span>
                <Icon name="ArrowRightIcon" size={13} />
              </a>
            </div>

            <div className="rounded-2xl bg-[#120f09] border border-primary/45 p-5 sm:p-6 flex flex-col justify-between">
              <div>
                <div className="flex items-center gap-2.5 mb-2.5">
                  <Icon name="BanknotesIcon" size={20} className="text-primary shrink-0" />
                  <p className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#e5c98c]">
                    Exclusively Out-of-Pocket (Non-Covered)
                  </p>
                </div>
                <p className="text-sm text-slate-100 leading-relaxed">
                  {renderFootnoteText(
                    'Elective refractive upgrades: Robotic Laser-Assisted surgery (for monofocal patients) or all-inclusive Premium Multifocal / EDOF lens packages (LENSAR ALLY® robotic laser always included) [1, 2, 3, 7]. Never billed to Medicare or commercial insurance; 100% HSA/FSA eligible with 24-month 0% APR options.'
                  )}
                </p>
              </div>
              <a
                href="#non-covered-fees"
                onClick={(e) => handleSectionJump(e, 'non-covered-fees')}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#f2d69b] hover:text-white min-h-[44px] w-fit transition-colors rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <span>Review non-covered upgrade fees</span>
                <Icon name="ArrowRightIcon" size={13} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* ── 1. Medicare Part B Itemized Breakdown ── */}
      <MedicareBreakdownSection />

      {/* ── 2. Non-Covered Out-of-Pocket Fees ── */}
      <NonCoveredUpgradesSection />

      {/* ── 3. Interactive Bill Split Tool ── */}
      <CostCoverageEstimator onRequestBreakdown={scrollToConsultation} />

      {/* ── 4. HSA/FSA, Financing & Written Consent ── */}
      <PaymentVerificationSection onRequestSummary={scrollToConsultation} />

      {/* ── 5. Medicare & Out-of-Pocket Billing FAQs ── */}
      <CostFaqSection />
    </>
  );
}
