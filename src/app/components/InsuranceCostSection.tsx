'use client';

import React, { useState, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import { trackEvent, trackPhoneClick } from '@/lib/gtag';
import { getOfficeContext, OfficeContext } from '@/lib/tracking-params';
import {
  getBottomBookingTargetId,
  handleSpotlightMouseMove,
  smoothScrollToElement,
} from '@/lib/ui';

interface CostPillar {
  badge: string;
  badgeType: 'covered' | 'featured' | 'financing';
  title: string;
  subtitle: string;
  priceHeadline: string;
  priceSub: string;
  highlights: string[];
  footerNote: string;
}

const costPillars: CostPillar[] = [
  {
    badge: '100% Medically Covered',
    badgeType: 'covered',
    title: 'Core Cataract Surgery',
    subtitle: 'Standard Medicare Part B & Commercial Insurance',
    priceHeadline: '$0 Procedure Out-of-Pocket*',
    priceSub: 'Subject only to your routine medical deductible & copay',
    highlights: [
      'Board-certified ophthalmic microsurgeon procedure fee (CPT 66984)',
      'Licensed Ambulatory Surgical Center (ASC) care at Ridgedale Surgery Center',
      'Board-certified anesthesiologist & gentle sedation monitoring',
      'Standard baseline monofocal lens (single-distance focus)',
      'Full 90-day post-operative surgical examinations & care',
    ],
    footerNote:
      '*Medicare & commercial insurers cover the entire medical procedure, operating room, and basic lens.',
  },
  {
    badge: 'Most Popular Upgrade',
    badgeType: 'featured',
    title: 'Advanced Lifestyle IOLs',
    subtitle: 'Clareon Vivity · PanOptix Pro · TECNIS PureSee',
    priceHeadline: 'The Optical Difference',
    priceSub: 'Insurance covers the surgery; you only invest in the lens upgrade',
    highlights: [
      'Continuous multi-distance clarity (distance, intermediate & near)',
      'Toric astigmatism correction included at no additional charge',
      'LENSAR ALLY® 3D femtosecond laser biometry & micro-precise arcuate incisions',
      'Medical-grade acrylic polymer that never clouds, ages, or requires replacement',
      'Designed to permanently reduce or eliminate daily reading glasses',
    ],
    footerNote:
      'One-time lifetime investment. Your natural lens is replaced only once in your entire life.',
  },
  {
    badge: 'Flexible & Tax-Advantaged',
    badgeType: 'financing',
    title: '0% APR & Pre-Tax Savings',
    subtitle: 'CareCredit · HSA · FSA',
    priceHeadline: 'From ~$170 / Month',
    priceSub: '~$5.60/day over 24 months at 0% APR (or ~$66/mo for laser-only)',
    highlights: [
      '24-month 0% APR deferred interest financing from ~$170/mo for advanced premium IOLs',
      'Laser-only option available from ~$66/mo over 24 months (without premium lens)',
      '100% HSA and FSA eligible: save an immediate 20%–35% using pre-tax dollars',
      'Zero pre-payment penalties or hidden maintenance fees',
      'Soft credit check pre-qualification in 2 minutes with dedicated coordinator support',
    ],
    footerNote:
      'Many patients combine employer FSA/HSA accounts with 0% financing for maximum affordability.',
  },
];

export default function InsuranceCostSection() {
  const [office, setOffice] = useState<OfficeContext | null>(null);

  useEffect(() => {
    setOffice(getOfficeContext());
  }, []);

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
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/25 mb-4 shadow-[0_0_15px_rgba(197,160,89,0.15)]">
            <Icon name="ShieldCheckIcon" size={15} className="text-primary shrink-0" />
            <span className="text-[11px] sm:text-xs font-bold uppercase tracking-[0.18em] text-primary">
              Transparent Surgical Investment • No Hidden Fees
            </span>
          </div>

          <h2 className="font-display text-3xl xs:text-4xl sm:text-5xl font-normal sm:font-medium text-foreground tracking-tight leading-[1.15] mb-4">
            <span className="text-gradient-primary font-semibold">Clear Answers</span> on Insurance,
            Medicare &amp;{' '}
            <span className="text-gradient-primary font-semibold">Your Investment</span>
          </h2>

          <p className="text-base sm:text-lg text-muted-foreground leading-relaxed">
            Medicare and major commercial plans cover your cataract surgery, surgical center, and a
            basic single-focus lens. You only invest if you choose to upgrade to a permanent
            multi-distance lens.
          </p>
        </div>

        {/* 3-Pillar Coverage Grid */}
        <div className="grid lg:grid-cols-3 gap-6 sm:gap-8 mb-16 items-stretch pt-4 sm:pt-6">
          {costPillars.map((pillar, idx) => {
            const isFeatured = pillar.badgeType === 'featured';
            return (
              <div
                key={idx}
                onMouseMove={handleSpotlightMouseMove}
                className={`luxury-glass-card pointer-sheen-card relative overflow-visible rounded-3xl p-5 sm:p-8 flex flex-col justify-between transition-all duration-300 ${
                  isFeatured
                    ? 'pt-8 sm:pt-8 border-2 border-primary/85 bg-gradient-to-b from-primary/[0.08] to-transparent shadow-[0_0_45px_rgba(197,160,89,0.22)]'
                    : 'border border-white/[0.10] hover:border-primary/40'
                }`}
              >
                {/* Specular top catch-light */}
                <div className="specular-top-light" />
                {/* Featured glowing beacon */}
                {isFeatured && (
                  <div
                    className="absolute -top-3.5 left-1/2 -translate-x-1/2 px-3 sm:px-4 py-1 rounded-full bg-[#ecc97e] text-[#07080b] font-extrabold text-[10px] sm:text-xs uppercase tracking-wide sm:tracking-wider shadow-[0_4px_14px_rgba(0,0,0,0.4)] border border-[#fff2cc]/60 z-20 max-w-[calc(100%-1.5rem)] text-center whitespace-nowrap"
                    aria-hidden="true"
                  >
                    Recommended for Active Lifestyles
                  </div>
                )}

                <div>
                  {/* Badge & Title */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <span
                      className={`text-[11px] font-bold uppercase tracking-wider px-3 py-1 rounded-full ${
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

                  <h3 className="text-xl sm:text-2xl font-display font-bold text-foreground mb-1 min-h-[3.25rem] sm:min-h-[4rem] flex items-center">
                    {pillar.title}
                  </h3>
                  <p className="text-[15px] sm:text-sm text-muted-foreground mb-5 min-h-[40px] flex items-center leading-relaxed">
                    {pillar.subtitle}
                  </p>

                  {/* Price Banner */}
                  <div className="p-4 rounded-2xl bg-black/40 border border-white/[0.06] mb-6 min-h-[116px] flex flex-col justify-center">
                    <div className="text-xl sm:text-2xl font-bold text-primary font-display leading-tight">
                      {pillar.priceHeadline}
                    </div>
                    <p className="text-[14px] sm:text-xs text-muted-foreground mt-1">
                      {pillar.priceSub}
                    </p>
                  </div>

                  {/* Highlights Bullet List */}
                  <ul className="space-y-3 text-[15px] sm:text-sm mb-6 flex-1">
                    {pillar.highlights.map((item, hIdx) => (
                      <li key={hIdx} className="flex items-start gap-2.5 min-h-[40px]">
                        <Icon
                          name="CheckIcon"
                          size={16}
                          className={`mt-0.5 shrink-0 ${
                            isFeatured ? 'text-primary font-bold' : 'text-emerald-400'
                          }`}
                        />
                        <span className="text-foreground/90 leading-snug">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Footer Note */}
                <div
                  className={`p-3.5 rounded-xl border text-center text-[14.5px] sm:text-xs min-h-[64px] flex items-center justify-center leading-relaxed ${
                    isFeatured
                      ? 'bg-primary/10 border-primary/25 text-primary font-medium'
                      : 'bg-white/[0.02] border-white/[0.06] text-muted-foreground'
                  }`}
                >
                  {pillar.footerNote}
                </div>
              </div>
            );
          })}
        </div>

        {/* Lifetime Value Ledger: One-Time IOL vs 20 Years of Glasses */}
        <div className="luxury-rim-card border border-primary/25 rounded-3xl p-4 sm:p-10 mb-14 shadow-[0_10px_40px_rgba(0,0,0,0.5)]">
          <div className="text-center max-w-3xl mx-auto mb-8 sm:mb-10">
            <span className="inline-block text-xs font-bold uppercase tracking-widest text-primary bg-primary/10 px-3.5 py-1 rounded-full border border-primary/20">
              The Economics of Visual Freedom
            </span>
            <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl font-bold text-foreground mt-3 mb-2 lg:whitespace-nowrap">
              One-Time Lens Upgrade vs. 20 Years of Glasses
            </h3>
            <p className="text-[15px] sm:text-sm text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Many patients mistakenly view an advanced IOL as an expense. In reality, it
              permanently halts decades of recurring optical costs.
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
                  <span className="text-xs font-mono text-muted-foreground">Next 15–20 Years</span>
                </div>
                <h4 className="text-lg font-bold text-foreground mb-4">
                  Standard Monofocal Lens + Lifetime Glasses
                </h4>

                <div className="space-y-3 text-xs sm:text-sm mb-6">
                  <div className="flex justify-between items-baseline gap-3 py-2 border-b border-white/[0.06]">
                    <span className="text-muted-foreground">
                      8–10 Pairs of Progressive Lenses &amp; Frames
                    </span>
                    <span className="font-mono text-foreground font-semibold shrink-0 text-right">
                      ~$4,800 – $6,500
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline gap-3 py-2 border-b border-white/[0.06]">
                    <span className="text-muted-foreground">
                      Reading Glasses &amp; Backup Pairs
                    </span>
                    <span className="font-mono text-foreground font-semibold shrink-0 text-right">
                      ~$100 – $200
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline gap-3 py-2 border-b border-white/[0.06]">
                    <span className="text-muted-foreground">
                      Prescription Sunglasses &amp; Polarized Coatings
                    </span>
                    <span className="font-mono text-foreground font-semibold shrink-0 text-right">
                      ~$1,500 – $2,200
                    </span>
                  </div>
                  <div className="flex justify-between items-baseline gap-3 py-2 border-b border-white/[0.06]">
                    <span className="text-muted-foreground">
                      Biannual Refraction Exams &amp; Lens Changes
                    </span>
                    <span className="font-mono text-foreground font-semibold shrink-0 text-right">
                      ~$1,000 – $1,500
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
                  <div className="text-[11px] uppercase tracking-wider text-red-400 font-bold">
                    Estimated 20-Year Cost
                  </div>
                  <div className="text-xs text-muted-foreground mt-0.5">
                    Recurring cycle of frames &amp; lenses
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold font-mono text-red-300 text-left sm:text-right shrink-0">
                  $7,400 – $10,400+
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

                <div className="space-y-3.5 text-xs sm:text-sm mb-6">
                  <div className="flex items-start gap-2.5">
                    <Icon
                      name="CheckCircleIcon"
                      size={16}
                      className="text-primary mt-0.5 shrink-0"
                    />
                    <span className="text-foreground/90">
                      <strong>One single procedure:</strong> High-purity acrylic optic never
                      degrades, clouds, or shifts prescription for life.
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
                      <strong>Toric astigmatism correction:</strong> Integrated into the lens design
                      with zero add-on charges.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <Icon
                      name="CheckCircleIcon"
                      size={16}
                      className="text-primary mt-0.5 shrink-0"
                    />
                    <span className="text-foreground/90">
                      <strong>0% APR financing:</strong> Spread your investment over 24 months from
                      ~$170/mo for premium IOLs (or ~$66/mo for laser-only) with zero interest.
                    </span>
                  </div>
                </div>
              </div>

              <div className="p-4 rounded-xl bg-primary/15 border border-primary/30 flex flex-col sm:flex-row sm:items-center justify-between gap-2 sm:gap-4">
                <div className="min-w-0">
                  <div className="text-[11px] uppercase tracking-wider text-primary font-bold">
                    Future Glasses Expense
                  </div>
                  <div className="text-xs text-primary/80 mt-0.5">
                    Permanent daily visual freedom
                  </div>
                </div>
                <div className="text-xl sm:text-2xl font-bold font-mono text-primary text-left sm:text-right shrink-0">
                  $0 Recurring
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Written Guarantee & Insurance Verification Card */}
        <div className="rounded-3xl bg-[#0c0e15]/90 backdrop-blur-xl border border-white/[0.08] p-5 sm:p-10 flex flex-col md:flex-row items-center justify-between gap-6 sm:gap-8 shadow-[0_12px_40px_rgba(0,0,0,0.45)]">
          <div className="flex items-start gap-3.5 sm:gap-5 flex-1 min-w-0 w-full">
            <div className="w-11 h-11 sm:w-12 sm:h-12 rounded-2xl bg-white/[0.04] border border-white/[0.1] flex items-center justify-center shrink-0 text-primary mt-0.5 sm:mt-1">
              <Icon name="DocumentCheckIcon" size={24} />
            </div>
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2 mb-1.5">
                <span className="text-xs font-bold uppercase tracking-wider text-primary">
                  The Marano Eye Care Guarantee
                </span>
                <span className="text-[11px] px-2.5 py-0.5 rounded-full bg-white/[0.04] text-white/80 border border-white/[0.08] font-medium whitespace-nowrap">
                  Zero Surprise Billing
                </span>
              </div>
              <h4 className="text-lg sm:text-xl lg:text-2xl font-bold text-foreground font-display mb-2 xl:whitespace-nowrap">
                Written Benefit Breakdown Before Every Procedure
              </h4>
              <p className="text-[15px] sm:text-sm text-muted-foreground leading-relaxed max-w-2xl">
                Prior to scheduling surgery, our dedicated patient coordinators contact your
                insurance provider to verify covered benefits. You receive a transparent, printed
                breakdown of all covered costs and elective upgrade options. No surprise medical
                bills.
              </p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row md:flex-col gap-3 w-full md:w-auto shrink-0">
            <a
              href="#bottom-booking"
              onClick={(e) => {
                e.preventDefault();
                const targetId = getBottomBookingTargetId();
                smoothScrollToElement(targetId);
                window.history.pushState(null, '', `#${targetId}`);
                trackEvent({
                  action: 'insurance_section_cta_click',
                  category: 'Conversion',
                  label: 'Request Surgical Consultation',
                });
              }}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-primary text-[#000000] font-bold text-sm sm:text-base hover:bg-accent transition-all hover:scale-[1.02] shrink-0 active:scale-95 touch-manipulation min-h-[48px] shadow-[0_4px_16px_rgba(197,160,89,0.25)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              <span>Request Surgical Consultation</span>
              <Icon name="ArrowRightIcon" size={16} className="text-black shrink-0" />
            </a>
            <p className="text-center text-[14px] sm:text-xs text-muted-foreground">
              Or call {office?.city || 'Livingston'}:{' '}
              <a
                href={office?.phoneHref || 'tel:9733220100'}
                suppressHydrationWarning
                onClick={(e) => {
                  const dialed =
                    e.currentTarget.getAttribute('href')?.replace('tel:', '').trim() ||
                    office?.phoneDisplay ||
                    '(973) 322-0100';
                  trackPhoneClick('Insurance Guarantee Call', dialed);
                }}
                className="inline-flex items-center min-h-[44px] px-1.5 rounded text-primary hover:underline font-semibold font-mono focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <span suppressHydrationWarning>{office?.phoneDisplay || '(973) 322-0100'}</span>
              </a>
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
