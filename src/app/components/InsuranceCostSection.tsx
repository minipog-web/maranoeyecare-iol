import React from 'react';
import CataractReviewStrip from '@/components/CataractReviewStrip';
import Icon from '@/components/ui/AppIcon';
import MobileAccordion from '@/components/ui/MobileAccordion';
import InsuranceOfficeCallLink from '@/app/components/InsuranceOfficeCallLink';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
import { renderFootnoteText } from '@/lib/ui';

interface CostPillar {
  badge: string;
  badgeType: 'covered' | 'featured' | 'financing';
  title: string;
  subtitle: string;
  priceHeadline: string;
  priceSub: string;
  highlights: string[];
  footerNote: string;
  ctaLabel: string;
}

const costPillars: CostPillar[] = [
  {
    badge: 'Covered by Insurance',
    badgeType: 'covered',
    title: 'Core Cataract Surgery',
    subtitle: 'Medicare Part B & Major Commercial Plans',
    priceHeadline: 'Covered by Medicare Part B*',
    priceSub:
      'Standard deductible & coinsurance apply (supplemental plans often cover the balance)',
    highlights: [
      'Board-certified microsurgeon fee (CPT 66984) [8]',
      'Accredited Ridgedale Surgery Center facility care [8]',
      'Board-certified anesthesiologist & gentle twilight care [8]',
      'Standard single-focus monofocal lens (distance only) [4, 8]',
      '1 pair of standard post-cataract eyeglasses (or contacts) under Part B [8]',
      'Full 90-day post-operative surgeon follow-up visits',
    ],
    footerNote:
      '*Medicare covers core medical care & baseline lens [8]. Post-op prescription eye drops bill via Medicare Part D / pharmacy benefits.',
    ctaLabel: 'Check My Medicare Benefits',
  },
  {
    badge: 'All-Inclusive Premium',
    badgeType: 'featured',
    title: 'Advanced Lifestyle IOLs',
    subtitle: 'Clareon Vivity · PanOptix Pro · TECNIS PureSee',
    priceHeadline: '$4,100 / eye (All-Inclusive)',
    priceSub:
      'Insurance covers your surgery; includes LENSAR ALLY® laser & custom Toric ($0 extra) [7, 8]',
    highlights: [
      'Seamless distance, dashboard, computer & reading focus [1, 2, 3]',
      'LENSAR ALLY® 3D laser mapping & micro-precise arcuate incisions included ($0 extra) [7]',
      'Custom Toric astigmatism correction included ($0 extra)',
      'Medical-grade acrylic that never clouds, yellows, or ages [4, 6]',
      'Dramatically reduces or eliminates daily reading glasses [1, 2, 3]',
    ],
    footerNote:
      'Replaced once in your lifetime. Never requires maintenance, refills, or future upgrades [4].',
    ctaLabel: 'Reserve Lens Consultation',
  },
  {
    badge: 'Flexible & Tax-Advantaged',
    badgeType: 'financing',
    title: '0% APR & Pre-Tax Savings',
    subtitle: 'CareCredit® · HSA · FSA',
    priceHeadline: 'From ~$171 / mo per eye',
    priceSub:
      '$4,100/eye (~$5.62/day) over 24 mo at 0% APR, or $1,600/eye (~$67/mo) for laser + monofocal',
    highlights: [
      '24-month 0% APR CareCredit® plans (~$5.62/day per eye for premium IOLs with laser)',
      'Laser precision option for standard monofocal from ~$67/mo per eye (laser included with all premium IOLs)',
      '100% HSA & FSA eligible: save 20%–35% using pre-tax dollars',
      'Zero prepayment penalties or hidden administrative fees',
      '2-minute soft credit check with zero impact to your credit score',
    ],
    footerNote:
      'Combine pre-tax HSA/FSA dollars with 24-month 0% APR financing for effortless monthly comfort.',
    ctaLabel: 'Ask About 0% APR Plans',
  },
];

export default function InsuranceCostSection({
  initialReviews,
}: {
  initialReviews?: GoogleReviewsSummary;
} = {}) {
  return (
    <section
      id="financing"
      className="py-14 sm:py-20 lg:py-24 relative overflow-hidden bg-section-pricing border-t border-white/[0.04] scroll-mt-24 sm:scroll-mt-28 content-auto"
      aria-label="Insurance and Pricing Transparency"
    >
      <span id="insurance-investment" className="sr-only top-0 left-0" aria-hidden="true" />
      {/* Financial Vault Directional Lighting (Zero circular blobs) */}
      <div
        className="absolute inset-0 bg-gradient-to-b from-primary/[0.06] via-transparent to-primary/[0.04] pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-emerald-500/[0.03] via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-primary/[0.05] via-transparent to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 sm:mb-20">
          <p className="text-xs font-bold uppercase tracking-[0.22em] text-[#e5c98c] mb-3.5">
            Transparent Surgical Investment · No Hidden Fees
          </p>

          <h2 className="font-display text-3xl xs:text-4xl sm:text-5xl font-normal text-foreground tracking-tight leading-[1.15] mb-4">
            <span className="italic font-normal text-[#f2d69b]">Clear Answers</span> on Insurance,
            Medicare &amp;{' '}
            <span className="italic font-normal text-[#f2d69b]">Your Investment</span>
          </h2>

          <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed">
            {renderFootnoteText(
              'Medicare and major commercial plans cover your cataract surgery, surgical center, and a basic single-focus lens [8]. You only invest if you choose to upgrade to a permanent multi-distance lens.'
            )}
          </p>
        </div>

        {/* 3-Pillar Coverage Grid */}
        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 mb-16 items-stretch pt-4 sm:pt-6">
          {costPillars.map((pillar, idx) => {
            const isFeatured = pillar.badgeType === 'featured';
            return (
              <div
                key={idx}
                className={`luxury-glass-card relative overflow-visible rounded-3xl p-5 sm:p-8 flex flex-col justify-between transition-colors duration-300 ${
                  isFeatured
                    ? 'pt-8 sm:pt-8 border border-primary/65 bg-gradient-to-b from-primary/[0.06] to-transparent shadow-[0_18px_42px_-16px_rgba(0,0,0,0.75)]'
                    : 'border border-white/[0.10] hover:border-primary/40'
                }`}
              >
                <div className="specular-top-light" aria-hidden="true" />
                {/* Featured label */}
                {isFeatured && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-3.5 py-1 rounded-full bg-[#e6c782] text-[#07080b] font-bold text-xs uppercase tracking-[0.06em] border border-[#f8e6bd]/60 z-20 max-w-[calc(100%-1.5rem)] text-center whitespace-nowrap">
                    Most Popular Upgrade
                  </div>
                )}

                <div>
                  {/* Badge & Title */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-xs font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
                        isFeatured
                          ? 'bg-primary/20 text-primary border border-primary/40'
                          : pillar.badgeType === 'covered'
                            ? 'bg-emerald-500/15 text-emerald-400 border border-emerald-500/30'
                            : 'bg-teal-500/15 text-teal-300 border border-teal-500/30'
                      }`}
                    >
                      {pillar.badge}
                    </span>
                    <Icon
                      name={
                        pillar.badgeType === 'covered'
                          ? 'CheckBadgeIcon'
                          : isFeatured
                            ? 'SparklesIcon'
                            : 'BanknotesIcon'
                      }
                      size={20}
                      className={isFeatured ? 'text-primary' : 'text-muted-foreground'}
                    />
                  </div>

                  <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground mb-1 lg:min-h-[4rem] flex items-center">
                    {pillar.title}
                  </h3>
                  <p className="text-sm sm:text-[15px] text-muted-foreground mb-5 lg:min-h-[40px] flex items-center leading-relaxed">
                    {pillar.subtitle}
                  </p>

                  {/* Price Banner */}
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/[0.06] mb-6 lg:min-h-[116px] flex flex-col justify-center">
                    <div className="text-xl sm:text-2xl font-bold text-primary font-display leading-tight">
                      {pillar.priceHeadline}
                    </div>
                    <p className="text-sm text-muted-foreground mt-1 leading-relaxed">
                      {renderFootnoteText(pillar.priceSub)}
                    </p>
                  </div>

                  {/* Highlights Bullet List */}
                  <ul className="space-y-3 text-sm sm:text-[15px] mb-6 flex-1">
                    {pillar.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5 min-h-[40px]">
                        <Icon
                          name="CheckIcon"
                          size={16}
                          className={`mt-0.5 shrink-0 ${
                            isFeatured ? 'text-primary font-bold' : 'text-emerald-400'
                          }`}
                        />
                        <span className="text-foreground/90 leading-snug">
                          {renderFootnoteText(item)}
                        </span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Note & Direct Action CTA */}
                <div className="space-y-3">
                  <div
                    className={`p-3.5 rounded-xl border text-center text-sm lg:min-h-[64px] flex items-center justify-center leading-relaxed ${
                      isFeatured
                        ? 'bg-primary/10 border-primary/25 text-primary font-medium'
                        : 'bg-white/[0.02] border-white/[0.06] text-muted-foreground'
                    }`}
                  >
                    {renderFootnoteText(pillar.footerNote)}
                  </div>
                  <a
                    href="#bottom-booking"
                    data-track-action="cost_pillar_cta_click"
                    data-track-category="Conversion"
                    data-track-label={pillar.title}
                    className={`w-full min-h-[48px] rounded-full px-4 py-2.5 text-sm font-bold flex items-center justify-center gap-2 transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                      isFeatured
                        ? 'btn-premium-primary'
                        : 'bg-white/[0.05] hover:bg-primary/15 border border-white/15 hover:border-primary/50 text-white'
                    }`}
                  >
                    <span>{pillar.ctaLabel}</span>
                    <Icon name="ArrowRightIcon" size={14} className="shrink-0" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Lifetime Value Ledger: One-Time IOL vs 20 Years of Glasses */}
        <MobileAccordion
          label="Compare 20-Year Glasses Cost ($7.4k–$10.4k+) vs. One-Time IOL Upgrade"
          badge="Tap to view lifetime cost breakdown"
          className="mb-10 sm:mb-14"
        >
          <div className="luxury-rim-card border border-primary/25 rounded-3xl p-4 sm:p-10 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
            <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#e5c98c]">
                The Economics of Visual Freedom
              </p>
              <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mt-3 mb-2 leading-tight">
                One-Time Lens Upgrade vs. 20 Years of Glasses
              </h3>
              <p className="text-sm sm:text-[15px] text-muted-foreground max-w-2xl mx-auto leading-relaxed">
                An advanced IOL isn&apos;t an added medical expense. It permanently ends a 20-year
                cycle of progressive frames, prescription sunglasses, and 18,000+ yearly reaches for
                readers.
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-5 sm:gap-8 items-stretch">
              {/* Standard Route Cost Accumulation */}
              <div className="rounded-2xl p-4 sm:p-7 bg-white/[0.02] border border-red-500/20 flex flex-col justify-between min-w-0">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-red-400">
                      The Recurring Glasses Route
                    </span>
                    <span className="text-xs font-mono text-muted-foreground">
                      Next 15–20 Years
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-foreground mb-4">
                    Standard Monofocal Lens + Lifetime Glasses
                  </h4>

                  <div className="space-y-3 text-sm sm:text-[15px] mb-6">
                    <div className="flex justify-between items-baseline gap-3 py-2 border-b border-white/[0.06]">
                      <span className="text-muted-foreground">
                        8–10 Pairs of Progressive Lenses &amp; Frames
                      </span>
                      <span className="font-mono text-foreground font-semibold shrink-0 text-right">
                        ~$4,800–$6,500
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline gap-3 py-2 border-b border-white/[0.06]">
                      <span className="text-muted-foreground">
                        Reading Glasses &amp; Backup Pairs
                      </span>
                      <span className="font-mono text-foreground font-semibold shrink-0 text-right">
                        ~$100–$200
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline gap-3 py-2 border-b border-white/[0.06]">
                      <span className="text-muted-foreground">
                        Prescription Sunglasses &amp; Polarized Coatings
                      </span>
                      <span className="font-mono text-foreground font-semibold shrink-0 text-right">
                        ~$1,500–$2,200
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline gap-3 py-2 border-b border-white/[0.06]">
                      <span className="text-muted-foreground">
                        Biannual Refraction Exams &amp; Lens Changes
                      </span>
                      <span className="font-mono text-foreground font-semibold shrink-0 text-right">
                        ~$1,000–$1,500
                      </span>
                    </div>
                    <div className="flex justify-between items-baseline gap-3 py-2 border-b border-white/[0.06]">
                      <span className="text-muted-foreground">
                        Daily Reader Friction (~50×/day reaching for glasses)
                      </span>
                      <span className="font-mono text-red-300 font-semibold shrink-0 text-right">
                        18,000+ / year
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-red-500/10 border border-red-500/25 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-wider text-red-400 font-bold">
                      Estimated 20-Year Cost
                    </div>
                    <div className="text-xs text-muted-foreground mt-0.5">
                      Recurring cycle of frames &amp; lenses
                    </div>
                  </div>
                  <div className="text-xl sm:text-2xl font-bold font-mono text-red-300 text-left sm:text-right shrink-0">
                    $7,400–$10,400+
                  </div>
                </div>
              </div>

              {/* Advanced IOL Route */}
              <div className="rounded-2xl p-4 sm:p-7 bg-primary/[0.04] border-2 border-primary/40 flex flex-col justify-between shadow-[0_0_25px_rgba(197,160,89,0.12)] min-w-0">
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-primary">
                      The Permanent Solution
                    </span>
                    <span className="text-xs font-mono text-primary/80">
                      Permanent Lifetime Optic
                    </span>
                  </div>
                  <h4 className="text-lg font-bold text-foreground mb-4">
                    Advanced Lifestyle IOL Upgrade
                  </h4>

                  <div className="space-y-3.5 text-sm sm:text-[15px] mb-6">
                    <div className="flex items-start gap-2.5">
                      <Icon
                        name="CheckCircleIcon"
                        size={16}
                        className="text-primary mt-0.5 shrink-0"
                      />
                      <span className="text-foreground/90">
                        <strong>One single procedure:</strong>{' '}
                        {renderFootnoteText(
                          'High-purity acrylic optic never degrades, clouds, or shifts prescription for life [4, 6].'
                        )}
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Icon
                        name="CheckCircleIcon"
                        size={16}
                        className="text-primary mt-0.5 shrink-0"
                      />
                      <span className="text-foreground/90">
                        <strong>All-distance clarity:</strong> Drive, navigate dashboards, use
                        computers, and read menus without hunting for glasses.
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Icon
                        name="CheckCircleIcon"
                        size={16}
                        className="text-primary mt-0.5 shrink-0"
                      />
                      <span className="text-foreground/90">
                        <strong>Toric astigmatism correction:</strong> Integrated into the lens
                        design with zero add-on charges.
                      </span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Icon
                        name="CheckCircleIcon"
                        size={16}
                        className="text-primary mt-0.5 shrink-0"
                      />
                      <span className="text-foreground/90">
                        <strong>0% APR financing:</strong> Spread your investment over 24 months
                        from ~$171/mo per eye for premium IOLs (robotic laser included) or ~$67/mo
                        per eye for laser with standard monofocal with zero interest.
                      </span>
                    </div>
                  </div>
                </div>

                <div className="p-4 rounded-xl bg-primary/15 border border-primary/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                  <div className="min-w-0">
                    <div className="text-xs uppercase tracking-wider text-primary font-bold">
                      Ongoing Rx Eyewear Cost
                    </div>
                    <div className="text-xs text-primary/80 mt-0.5">
                      One-time lifetime optical upgrade
                    </div>
                  </div>
                  <div className="text-xl sm:text-2xl font-bold font-mono text-primary text-left sm:text-right shrink-0">
                    $0 Recurring Rx
                  </div>
                </div>
              </div>
            </div>
          </div>
        </MobileAccordion>

        {/* Verified Cataract Patient Reviews Near Pricing & Guarantee */}
        <CataractReviewStrip variant="pricing" initialReviews={initialReviews} className="mb-12" />

        {/* Written Guarantee & Insurance Verification Card */}
        <div className="atelier-vitrine">
          <div className="atelier-vitrine-core p-5 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 overflow-hidden">
            <div className="specular-top-light" aria-hidden="true" />
            <div className="flex items-start gap-3.5 sm:gap-5 flex-1 min-w-0 w-full">
              <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 text-primary mt-0.5 sm:mt-1">
                <Icon name="DocumentCheckIcon" size={24} />
              </div>
              <div className="min-w-0 flex-1">
                <div className="flex flex-wrap items-center gap-2 mb-1.5">
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    The Marano Eye Care Guarantee
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-white/[0.04] text-white/80 border border-white/[0.08] font-medium whitespace-nowrap">
                    Zero Surprise Billing
                  </span>
                </div>
                <h4 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground font-display mb-2">
                  Written Benefit Breakdown Before Every Procedure
                </h4>
                <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed max-w-2xl">
                  Before you pick a surgery date, our coordinators verify your exact Medicare or
                  commercial benefits and hand you a written cost breakdown. Zero surprise medical
                  bills, ever.
                </p>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto shrink-0">
              <a
                href="#bottom-booking"
                data-track-action="insurance_section_cta_click"
                data-track-category="Conversion"
                data-track-label="Reserve Consultation & Benefit Check"
                className="btn-premium-primary inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-primary text-[#000000] font-extrabold text-sm sm:text-base transition-[transform,opacity,color,background-color,border-color,box-shadow] shrink-0 active:scale-95 touch-manipulation min-h-[48px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
              >
                <span>Reserve Consultation &amp; Benefit Check</span>
                <Icon name="ArrowRightIcon" size={16} className="text-black shrink-0" />
              </a>
              <InsuranceOfficeCallLink />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
