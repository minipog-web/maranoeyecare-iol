'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import CataractReviewStrip from '@/components/CataractReviewStrip';
import MedicalReviewBadge from '@/components/seo/MedicalReviewBadge';
import GoogleReviewPill from '@/app/components/GoogleReviewPill';
import Icon from '@/components/ui/AppIcon';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
import { trackEvent } from '@/lib/gtag';
import { openConsultModal } from '@/lib/consult-modal';
import { getOfficeContext, updateUrlHash, type OfficeContext } from '@/lib/tracking-params';
import { renderFootnoteText, smoothScrollToElement } from '@/lib/ui';
import CostCoverageEstimator from './CostCoverageEstimator';
import CostFaqSection from './CostFaqSection';
import MedicareBreakdownSection from './MedicareBreakdownSection';
import NonCoveredUpgradesSection from './NonCoveredUpgradesSection';
import PaymentVerificationSection from './PaymentVerificationSection';
import HeroConsultationForm from '@/app/components/HeroConsultationForm';

export default function CostMedicareClient({
  initialReviews,
}: {
  initialReviews?: GoogleReviewsSummary;
} = {}) {
  const [office, setOffice] = useState<OfficeContext | null>(null);

  useEffect(() => {
    const syncOffice = () => setOffice(getOfficeContext());
    syncOffice();
    window.addEventListener('mec-office-change', syncOffice);
    window.addEventListener('mec-forwarded-number', syncOffice);
    return () => {
      window.removeEventListener('mec-office-change', syncOffice);
      window.removeEventListener('mec-forwarded-number', syncOffice);
    };
  }, []);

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
    openConsultModal({
      source: label,
      heading: 'Get Your Written Medicare & Cost Summary',
      submitLabel: 'Request My Written Cost Summary',
    });
  };

  const handleSectionJump = (e: React.MouseEvent<HTMLAnchorElement>, sectionId: string) => {
    e.preventDefault();
    smoothScrollToElement(sectionId);
    updateUrlHash(sectionId);
  };

  return (
    <>
      {/* ── Editorial Financial Reference Masthead ── */}
      <section className="atelier-page-hero relative overflow-hidden border-b border-white/[0.06] pt-[calc(5.5rem+env(safe-area-inset-top,0px))] sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20">
        <div
          className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/35 to-transparent pointer-events-none"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Top Breadcrumb */}
          <div className="flex items-center pb-2.5 mb-4 sm:pb-3.5 sm:mb-10 border-b border-white/[0.08]">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground"
            >
              <Link
                href="/"
                className="inline-flex items-center gap-1.5 min-h-[44px] px-3.5 py-2 rounded-full bg-white/[0.04] border border-white/10 hover:text-primary transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <Icon name="ArrowLeftIcon" size={13} className="shrink-0" />
                <span>Home</span>
              </Link>
              <span className="inline-flex items-center gap-2">
                <span className="text-white/25" aria-hidden="true">
                  /
                </span>
                <span className="text-[#f2d69b] font-medium">Medicare &amp; Cost Breakdown</span>
              </span>
            </nav>
          </div>

          {/* 2-Column Editorial Masthead + Above-the-Fold Written Cost Summary Form */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-start mb-10 sm:mb-12">
            <div className="lg:col-span-7 min-w-0">
              <div className="flex items-center gap-3 mb-3 sm:mb-4">
                <span className="w-6 h-[1px] bg-primary shrink-0" aria-hidden="true" />
                <p className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-mono font-bold uppercase tracking-[0.12em] sm:tracking-[0.18em] text-[#e5c98c]">
                  <span>Medicare Part B Billing Guide</span>
                  <span className="hidden sm:inline" aria-hidden="true">
                    ·
                  </span>
                  <span>{office?.city ? `${office.city}, NJ` : 'Livingston & Denville, NJ'}</span>
                </p>
              </div>

              <h1 className="font-display text-[clamp(1.85rem,1.25rem+3vw,3.5rem)] font-medium leading-[1.09] tracking-display-tight text-white mb-3 sm:mb-4">
                Medicare Coverage &amp;{' '}
                <span className="hero-display-gold font-semibold">
                  Cataract Surgery Cost Breakdown
                </span>
              </h1>

              <p className="text-[15px] sm:text-lg text-slate-100 leading-[1.52] sm:leading-relaxed max-w-2xl mb-4 sm:mb-6">
                {renderFootnoteText(
                  'Does Medicare cover cataract surgery? Yes—Medicare Part B covers 80% of approved core cataract surgery charges (surgeon, facility, anesthesia, and baseline monofocal lens) after your annual deductible; Medigap typically covers the remaining 20% [8]. Optional upgrades are $1,600 per eye (robotic laser + standard monofocal; ~$67/mo) or $4,100 per eye (premium IOL + robotic laser & Toric; ~$171/mo, 24-mo 0% APR), HSA/FSA eligible, with an itemized written quote upfront.'
                )}
              </p>

              {/* Primary Mobile Quote CTA + Quiet Secondary Tool Action */}
              <div className="flex flex-wrap items-center gap-2.5 sm:gap-4 mb-4 sm:mb-5">
                <a
                  href="#booking"
                  onClick={(e) => handleSectionJump(e, 'booking')}
                  className="lg:hidden btn-premium-primary inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-extrabold min-h-[48px] flex-1 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <span>Get Written Quote</span>
                  <Icon name="ChevronDownIcon" size={15} className="text-black shrink-0" />
                </a>
                <a
                  href="#cost-estimator"
                  onClick={(e) => handleSectionJump(e, 'cost-estimator')}
                  className="btn-premium-secondary inline-flex items-center justify-center gap-2 px-4 sm:px-5 py-3 rounded-full text-sm font-bold min-h-[48px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <span className="sm:hidden">Bill Split Tool</span>
                  <span className="hidden sm:inline">Try Interactive Bill Split Tool</span>
                  <Icon name="ChevronDownIcon" size={15} className="text-primary shrink-0" />
                </a>
              </div>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2">
                <MedicalReviewBadge compact />
                <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 text-xs font-mono text-slate-300">
                  <span>40,000+ NJ surgeries</span>
                  <span aria-hidden="true">·</span>
                  <span>Written quote upfront</span>
                  <span className="hidden sm:inline" aria-hidden="true">
                    ·
                  </span>
                  <span>No hidden fees</span>
                </span>
              </div>
            </div>

            {/* Right: Above-the-Fold 3-Field Medicare & Cost Summary Form */}
            <div className="lg:col-span-5 min-w-0">
              <div className="relative hero-doppel-frame">
                <div
                  id="booking"
                  className="relative hero-doppel-core p-4 sm:p-6 scroll-mt-24 overflow-hidden"
                >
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
              <div className="mt-3.5 flex justify-center">
                <GoogleReviewPill initialSummary={initialReviews} />
              </div>
            </div>
          </div>

          {/* At-a-Glance 2-Column Coverage Rule Strip */}
          <div className="grid md:grid-cols-2 gap-5 sm:gap-6 items-stretch">
            <div className="atelier-vitrine">
              <div className="atelier-vitrine-core h-full p-5 sm:p-6 flex flex-col justify-between overflow-hidden">
                <div className="specular-top-light" aria-hidden="true" />
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-500/75 via-emerald-400/40 to-transparent pointer-events-none"
                />
                <div>
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <Icon name="ShieldCheckIcon" size={20} className="text-emerald-400 shrink-0" />
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-emerald-300">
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
            </div>

            <div className="atelier-vitrine-featured">
              <div className="atelier-vitrine-core h-full p-5 sm:p-6 flex flex-col justify-between overflow-hidden">
                <div className="specular-top-light" aria-hidden="true" />
                <div
                  aria-hidden="true"
                  className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-primary/85 via-accent/60 to-transparent pointer-events-none"
                />
                <div>
                  <div className="flex items-center gap-2.5 mb-2.5">
                    <Icon name="BanknotesIcon" size={20} className="text-primary shrink-0" />
                    <p className="text-xs font-bold uppercase tracking-[0.14em] text-[#e5c98c]">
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

      {/* ── Verified Cataract Patient Reviews ── */}
      <hr className="section-divider" aria-hidden="true" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <CataractReviewStrip variant="pricing" initialReviews={initialReviews} />
      </div>

      {/* ── 5. Medicare & Out-of-Pocket Billing FAQs ── */}
      <CostFaqSection />
    </>
  );
}
