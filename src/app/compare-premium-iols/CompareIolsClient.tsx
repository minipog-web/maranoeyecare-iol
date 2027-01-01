'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import MedicalReviewBadge from '@/components/seo/MedicalReviewBadge';
import GoogleReviewPill from '@/app/components/GoogleReviewPill';
import HeroConsultationForm from '@/app/components/HeroConsultationForm';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
import { trackEvent } from '@/lib/gtag';
import { openConsultModal } from '@/lib/consult-modal';
import { getOfficeContext, updateUrlHash, type OfficeContext } from '@/lib/tracking-params';
import { renderFootnoteText, smoothScrollToElement } from '@/lib/ui';
import { saveQuizLensSelection, type LensResult } from '@/lib/lens-quiz-data';
import { COMPARE_FAQS, COMPARISON_ROWS, LENS_PROFILES, type LensKey } from './compareData';
import LensProfileCard from './LensProfileCard';

const HeroLensQuiz = dynamic(() => import('@/app/components/HeroLensQuiz'), {
  ssr: false,
  loading: () => (
    <div className="min-h-[380px] flex flex-col items-center justify-center text-center py-12">
      <div className="w-10 h-10 rounded-full border-2 border-primary/25 border-t-primary animate-spin mb-4" />
      <p className="text-sm font-medium text-slate-200">Loading 60-second Lens Quiz…</p>
    </div>
  ),
});

export default function CompareIolsClient({
  initialReviews,
}: {
  initialReviews?: GoogleReviewsSummary;
} = {}) {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [quizMounted, setQuizMounted] = useState(false);
  const [office, setOffice] = useState<OfficeContext | null>(null);
  const quizSectionRef = useRef<HTMLDivElement>(null);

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
      action: 'compare_iols_view',
      category: 'Lens Guide',
      label: 'compare_premium_iols',
    });
  }, []);

  useEffect(() => {
    const el = quizSectionRef.current;
    if (!el || quizMounted) return;
    if (typeof IntersectionObserver === 'undefined') {
      setQuizMounted(true);
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setQuizMounted(true);
          observer.disconnect();
        }
      },
      { rootMargin: '280px 0px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [quizMounted]);

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    targetId: string,
    label: string
  ) => {
    e.preventDefault();
    if (targetId === 'lens-quiz') setQuizMounted(true);
    trackEvent({ action: 'compare_nav_click', category: 'Engagement', label });
    smoothScrollToElement(targetId);
    updateUrlHash(targetId);
  };

  const handleLockInLens = (lens: LensResult, answers: string[]) => {
    const { quizNote } = saveQuizLensSelection(lens, answers);
    openConsultModal({
      source: 'Compare IOLs Quiz Match',
      lensKey: lens.key,
      quizNote,
      matchedAnswers: answers,
      heading: `Request Your 1-on-1 ${lens.shortName} Consult`,
      submitLabel: `Request My ${lens.shortName} Consult`,
    });
  };

  const handleSelectLensForConsult = (lensKey: LensKey) => {
    trackEvent({
      action: 'compare_lens_eval_click',
      category: 'Conversion',
      label: lensKey,
    });
    try {
      sessionStorage.setItem('preselect-lens', lensKey);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new CustomEvent('select-lens', { detail: lensKey }));
    openConsultModal({ source: `Compare IOLs CTA (${lensKey})`, lensKey });
  };

  const handleJumpToLens = (lensKey: LensKey) => {
    trackEvent({
      action: 'compare_alt_lens_jump',
      category: 'Engagement',
      label: lensKey,
    });
    smoothScrollToElement(`lens-${lensKey}`);
    updateUrlHash(`lens-${lensKey}`);
  };

  const handleFaqToggle = (idx: number, question: string) => {
    const opening = activeFaq !== idx;
    setActiveFaq(opening ? idx : null);
    if (opening) {
      trackEvent({
        action: 'compare_faq_expand',
        category: 'Engagement',
        label: question.slice(0, 60),
      });
    }
  };

  return (
    <div>
      {/* ── 1. COMPACT ABOVE-THE-FOLD HERO ── */}
      <section className="atelier-page-hero relative overflow-hidden pt-[calc(4.6rem+env(safe-area-inset-top,0px))] sm:pt-28 lg:pt-32 pb-12 sm:pb-16 lg:pb-20 border-b border-white/[0.06]">
        <div
          aria-hidden="true"
          className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/35 to-transparent pointer-events-none"
        />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          {/* Integrated Breadcrumb */}
          <div className="flex items-center pb-2.5 mb-3.5 sm:pb-3 sm:mb-8 border-b border-white/[0.06]">
            <nav
              aria-label="Breadcrumb"
              className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground"
            >
              <Link
                href="/"
                className="hover:text-primary transition-colors inline-flex items-center gap-1.5 min-h-[44px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none rounded-full px-3.5 py-2 bg-white/[0.04] border border-white/10 touch-manipulation"
              >
                <Icon name="ArrowLeftIcon" size={13} className="shrink-0" />
                <span>Home</span>
              </Link>
              <span className="inline-flex items-center gap-2">
                <span className="text-white/25" aria-hidden="true">
                  /
                </span>
                <span className="text-primary font-medium tracking-wide">Compare Premium IOLs</span>
              </span>
            </nav>
          </div>

          <div className="grid lg:grid-cols-12 gap-5 sm:gap-8 lg:gap-10 items-start">
            <div className="lg:col-span-7 flex flex-col items-start min-w-0">
              <div className="atelier-kicker mb-3 sm:mb-4 max-w-full">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                <span className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 min-w-0">
                  <span>Side-by-Side Clinical Guide</span>
                  <span className="hidden sm:inline" aria-hidden="true">
                    ·
                  </span>
                  <span>{office?.city ? `${office.city}, NJ` : 'Livingston & Denville, NJ'}</span>
                </span>
              </div>

              <h1 className="font-display text-[clamp(1.85rem,1.25rem+3vw,3.35rem)] font-medium text-foreground leading-[1.1] tracking-display-tight mb-3 sm:mb-4">
                Compare Premium Cataract Lenses:{' '}
                <span className="hero-display-gold font-semibold block mt-1 pb-0.5">
                  Vivity vs. PanOptix Pro vs. PureSee
                </span>
              </h1>

              <p className="text-[15px] sm:text-base lg:text-[17px] text-slate-100 leading-[1.55] sm:leading-[1.65] mb-4 sm:mb-6 max-w-2xl">
                Compare EDOF (Vivity &amp; PureSee), Trifocal (PanOptix Pro), and Medicare-covered
                monofocal cataract lens options side by side. Honest MD guidance (we recommend
                standard lenses for ~20% of eyes when safer) ·{' '}
                <strong className="text-emerald-300 font-semibold">$0 Toric upgrade</strong>.
              </p>

              {/* Mobile Primary Jump to Form + Table Anchor */}
              <div className="grid grid-cols-2 sm:flex sm:flex-wrap items-stretch sm:items-center gap-2.5 mb-3 sm:mb-5 w-full sm:w-auto">
                <a
                  href="#booking"
                  onClick={(e) => handleAnchorClick(e, 'booking', 'hero_mobile_book_cta')}
                  className="lg:hidden btn-premium-primary inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-5 py-3 text-[13px] sm:text-sm font-extrabold whitespace-nowrap min-h-[48px] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Book Consult</span>
                  <Icon name="ArrowDownIcon" size={14} className="text-black shrink-0" />
                </a>
                <a
                  href="#comparison-table"
                  onClick={(e) => handleAnchorClick(e, 'comparison-table', 'hero_table_cta')}
                  className="btn-premium-secondary inline-flex items-center justify-center gap-1.5 sm:gap-2 rounded-full px-3 sm:px-5 py-3 text-[13px] sm:text-sm font-semibold text-white whitespace-nowrap min-h-[48px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>4-Lens Table</span>
                  <Icon name="ArrowDownIcon" size={14} className="text-primary shrink-0" />
                </a>
              </div>

              <MedicalReviewBadge compact />
            </div>

            {/* Right Column: Live Above-the-Fold Consultation Form */}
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
                    heading="Book Your 1-on-1 Lens Consult"
                    subheading="Unhurried exam with Dr. Marano or Dr. Raouf · Written Medicare & lens quote upfront"
                    submitLabel="Book My 1-on-1 MD Consult"
                    sourceTag="Compare IOLs Hero Form"
                    idPrefix="compare-hero"
                  />
                </div>
              </div>
              <div className="mt-3.5 flex justify-center">
                <GoogleReviewPill initialSummary={initialReviews} />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SIDE-BY-SIDE COMPARISON TABLE (Mobile-Scrollable) ── */}
      <section
        id="comparison-table"
        className="py-16 sm:py-20 lg:py-24 relative bg-section-physics scroll-mt-24 sm:scroll-mt-28 overflow-x-clip"
      >
        <div className="absolute inset-0 texture-ray-grid opacity-30 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
            <div className="atelier-kicker mb-3.5">Clinical Specification Matrix</div>
            <h2 className="font-display text-2xl sm:text-4xl font-medium text-foreground leading-tight mb-3 tracking-tight">
              Side-by-Side Comparison: All 4 Lens Options
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Verified FDA trial and optical specs comparing our 3 premium lenses against the
              standard Medicare-covered monofocal baseline.
            </p>
            <p className="md:hidden mt-3 text-xs font-semibold text-[#F5E4C3] inline-flex items-center gap-1.5">
              <span>Swipe horizontally to compare all 4 lenses</span>
              <Icon name="ArrowRightIcon" size={13} />
            </p>
          </div>

          <div className="atelier-table-shell w-full">
            <div className="atelier-table-core w-full">
              <div className="specular-top-light" aria-hidden="true" />
              <table className="w-full text-left border-collapse min-w-[700px]">
                <caption className="sr-only">
                  Side-by-side comparison of Clareon Vivity, PanOptix Pro, TECNIS PureSee, and
                  Standard Monofocal cataract lenses
                </caption>
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.03]">
                    <th
                      scope="col"
                      className="sticky left-0 z-20 bg-[#0f131d] p-3 sm:p-5 text-xs font-mono font-bold uppercase tracking-wider text-slate-200 w-[116px] sm:w-[170px] border-r border-white/10 shadow-[4px_0_12px_rgba(0,0,0,0.45)]"
                    >
                      Feature
                    </th>
                    <th
                      scope="col"
                      className="p-3.5 sm:p-5 text-xs font-mono font-bold uppercase tracking-wider text-primary bg-primary/[0.08] border-x border-primary/25 w-[21%]"
                    >
                      Clareon® Vivity®
                      <span className="block text-xs font-sans font-medium normal-case text-slate-200 mt-0.5">
                        Non-Diffractive EDOF
                      </span>
                    </th>
                    <th
                      scope="col"
                      className="p-3.5 sm:p-5 text-xs font-mono font-bold uppercase tracking-wider text-[#c4b5fd] w-[21%]"
                    >
                      PanOptix® Pro
                      <span className="block text-xs font-sans font-medium normal-case text-slate-200 mt-0.5">
                        Trifocal Diffractive
                      </span>
                    </th>
                    <th
                      scope="col"
                      className="p-3.5 sm:p-5 text-xs font-mono font-bold uppercase tracking-wider text-[#7dd3fc] w-[21%]"
                    >
                      TECNIS PureSee™
                      <span className="block text-xs font-sans font-medium normal-case text-slate-200 mt-0.5">
                        Refractive EDOF
                      </span>
                    </th>
                    <th
                      scope="col"
                      className="p-3.5 sm:p-5 text-xs font-mono font-bold uppercase tracking-wider text-emerald-300 w-[19%]"
                    >
                      Standard Monofocal
                      <span className="block text-xs font-sans font-medium normal-case text-slate-200 mt-0.5">
                        Medicare Baseline
                      </span>
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06] text-xs sm:text-[13.5px]">
                  {COMPARISON_ROWS.map((row) => (
                    <tr key={row.parameter} className="hover:bg-white/[0.02] transition-colors">
                      <th
                        scope="row"
                        className="sticky left-0 z-10 bg-[#0b0e16] p-3 sm:p-5 font-semibold text-white border-r border-white/10 align-top shadow-[4px_0_12px_rgba(0,0,0,0.45)]"
                      >
                        {row.parameter}
                      </th>
                      <td className="p-3.5 sm:p-5 text-[#F6E6C4] font-medium bg-primary/[0.03] border-x border-primary/15 align-top leading-relaxed">
                        {renderFootnoteText(row.vivity)}
                      </td>
                      <td className="p-3.5 sm:p-5 text-slate-100 align-top leading-relaxed">
                        {renderFootnoteText(row.panoptix)}
                      </td>
                      <td className="p-3.5 sm:p-5 text-slate-100 align-top leading-relaxed">
                        {renderFootnoteText(row.puresee)}
                      </td>
                      <td className="p-3.5 sm:p-5 text-slate-200 align-top leading-relaxed">
                        {renderFootnoteText(row.monofocal)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          <p className="mt-4 text-xs sm:text-[13px] text-slate-200 text-center">
            {renderFootnoteText(
              '*Meta-analysis of PanOptix trifocal studies reporting complete spectacle independence [1]. Individual outcomes depend on corneal health, retinal status, and lifestyle goals.'
            )}
          </p>

          {/* Post-Table Conversion Strip */}
          <div className="mt-8 atelier-vitrine-featured">
            <div className="atelier-vitrine-core p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4 overflow-hidden">
              <div className="specular-top-light" aria-hidden="true" />
              <div className="text-center sm:text-left">
                <p className="text-base font-bold text-white">Still deciding between lenses?</p>
                <p className="text-sm text-slate-200 mt-0.5">
                  Get an instant match in 60 seconds or book a 1-on-1 comparison exam.
                </p>
              </div>
              <div className="flex flex-wrap items-center justify-center gap-3 shrink-0">
                <a
                  href="#lens-quiz"
                  onClick={(e) => handleAnchorClick(e, 'lens-quiz', 'post_table_quiz')}
                  className="btn-premium-secondary inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-bold min-h-[48px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <span>Take 60-Sec Quiz</span>
                </a>
                <a
                  href="#consultation"
                  onClick={(e) => handleAnchorClick(e, 'consultation', 'post_table_consult')}
                  className="btn-premium-primary inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full text-sm font-extrabold min-h-[48px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  <span>Book Comparison Exam</span>
                  <Icon name="ArrowRightIcon" size={15} className="text-black shrink-0" />
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" aria-hidden="true" />

      {/* ── 3. IN-DEPTH IOL BREAKDOWN: TECHNOLOGY, TRADE-OFFS & CANDIDACY ── */}
      <section
        id="lens-breakdowns"
        className="py-16 sm:py-20 lg:py-24 relative bg-section-education scroll-mt-24 sm:scroll-mt-28 overflow-x-clip"
      >
        <div className="absolute inset-0 texture-fresnel-rings opacity-35 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <div className="atelier-kicker mb-3.5">Detailed Optical Profiles</div>
            <h2 className="font-display text-2xl sm:text-4xl font-medium text-foreground leading-tight mb-3 tracking-tight">
              In-Depth IOL Breakdown: Technology, Trade-Offs &amp; Candidacy
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              {renderFootnoteText(
                'Every intraocular lens uses distinct optical physics with clear strengths, honest trade-offs, and specific eyes it serves best—confirmed by 3D LENSAR ALLY® biometry during your 1-on-1 exam [7].'
              )}
            </p>
          </div>

          {/* Quick-Jump Pill Bar Across All 4 Lenses */}
          <nav
            aria-label="Jump to lens breakdown"
            className="flex flex-wrap items-center justify-center gap-2.5 mb-10 sm:mb-12"
          >
            {LENS_PROFILES.map((lens) => (
              <a
                key={lens.lensKey}
                href={`#lens-${lens.lensKey}`}
                onClick={(e) =>
                  handleAnchorClick(e, `lens-${lens.lensKey}`, `jump_${lens.lensKey}`)
                }
                className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-[#0c0f17] hover:bg-white/[0.06] border text-xs sm:text-sm font-semibold text-white min-h-[44px] transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${lens.accentBorder}`}
              >
                <span
                  className={`w-2 h-2 rounded-full bg-current shrink-0 ${lens.accentText}`}
                  aria-hidden="true"
                />
                <span>{lens.lensName}</span>
              </a>
            ))}
          </nav>

          <div className="space-y-8 lg:space-y-10">
            {LENS_PROFILES.map((profile) => (
              <LensProfileCard
                key={profile.id}
                profile={profile}
                onJumpToLens={handleJumpToLens}
                onSelectLensForConsult={handleSelectLensForConsult}
              />
            ))}
          </div>
        </div>
      </section>

      <hr className="section-divider" aria-hidden="true" />

      {/* ── 4. LAZY-MOUNTED INTERACTIVE LENS QUIZ + DIRECT GUIDE LINKS ── */}
      <section
        id="lens-quiz"
        ref={quizSectionRef}
        className="py-16 sm:py-20 lg:py-24 relative bg-section-simulator scroll-mt-24 sm:scroll-mt-28 overflow-x-clip"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="atelier-kicker mb-3.5">60-Second Optical Match</div>
              <h2 className="font-display text-2xl sm:text-4xl font-medium text-foreground leading-tight mb-4 tracking-tight">
                Not Sure Yet? Match Your Lens in 3 Quick Questions
              </h2>
              <p className="text-sm sm:text-base text-slate-200 leading-relaxed mb-6">
                Answer three questions about night driving, screen use, and fine-print reading. No
                email or phone number required to see your match.
              </p>

              <div className="space-y-2.5">
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-slate-300 mb-2">
                  Dive Deeper Into Each Option:
                </p>
                {[
                  {
                    href: '/clareon-vivity',
                    label: 'Clareon® Vivity® Clinical Guide',
                    sub: 'X-WAVE™ EDOF · Night driving clarity',
                  },
                  {
                    href: '/panoptix-pro',
                    label: 'Clareon® PanOptix® Pro Clinical Guide',
                    sub: '94% light utilization · Full trifocal range',
                  },
                  {
                    href: '/tecnis-puresee',
                    label: 'TECNIS PureSee™ Clinical Guide',
                    sub: 'Refractive EDOF · Peak low-light contrast',
                  },
                  {
                    href: '/cataract-surgery-cost-medicare',
                    label: 'Cost & Medicare Coverage Breakdown',
                    sub: 'Written estimate · 0% APR (~$171/mo per eye) · $0 Laser & Toric',
                  },
                ].map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className="flex items-center justify-between gap-3 p-3.5 rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] hover:border-primary/45 transition-colors min-h-[56px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  >
                    <div className="min-w-0">
                      <p className="text-sm font-bold text-white leading-snug">{link.label}</p>
                      <p className="text-xs text-slate-300 leading-snug mt-0.5">{link.sub}</p>
                    </div>
                    <Icon name="ArrowRightIcon" size={15} className="text-primary shrink-0" />
                  </Link>
                ))}
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="atelier-vitrine-featured">
                <div className="atelier-vitrine-core p-5 sm:p-7 overflow-hidden">
                  <div className="specular-top-light" aria-hidden="true" />
                  {quizMounted ? (
                    <HeroLensQuiz onLockInLens={handleLockInLens} />
                  ) : (
                    <div className="py-12 text-center space-y-4">
                      <p className="font-display text-xl font-semibold text-white">
                        Interactive 60-Second Lens Assessment
                      </p>
                      <p className="text-sm text-slate-300 max-w-md mx-auto">
                        Compare Clareon® Vivity®, PanOptix® Pro, TECNIS PureSee™, and standard
                        monofocal options based on your daily routine.
                      </p>
                      <button
                        type="button"
                        onClick={() => setQuizMounted(true)}
                        className="inline-flex items-center justify-center rounded-full btn-premium-primary px-6 py-3 text-sm font-bold text-black min-h-[48px] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                      >
                        Start Lens Quiz
                      </button>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" aria-hidden="true" />

      {/* ── 5. SURGEON DIRECT CARE PLEDGE ── */}
      <section
        id="surgeon-care"
        className="py-16 sm:py-20 lg:py-24 relative bg-section-trust scroll-mt-24 sm:scroll-mt-28 overflow-x-clip"
      >
        <div className="absolute inset-0 texture-atelier-pinstripe opacity-60 pointer-events-none" />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="atelier-vitrine-featured">
            <div className="atelier-vitrine-core p-6 sm:p-10 lg:p-12 overflow-hidden">
              <div className="specular-top-light" aria-hidden="true" />
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-bold uppercase tracking-[0.16em] mb-4">
                    Expert Care, Not a 10-Minute Clock
                  </div>
                  <h2 className="font-display text-2xl sm:text-4xl font-medium text-foreground leading-tight mb-4 tracking-tight">
                    Your Lens Is Chosen 1-on-1 With Your Surgeon
                  </h2>
                  <p className="text-sm sm:text-base text-slate-200 leading-[1.7] mb-6">
                    High-volume chains rush cataract consults through technicians in 10 minutes. At
                    Marano Eye Care, Dr. Matthew Marano Jr. and Dr. Sherief Raouf personally review
                    your 3D LENSAR ALLY® biometry, retinal OCT, and night-driving habits—and
                    recommend a standard Medicare monofocal lens for ~20% of eyes when it is the
                    safer medical choice.
                  </p>

                  <div className="grid sm:grid-cols-3 gap-3.5">
                    <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4">
                      <p className="font-display text-2xl font-bold text-primary tabular-nums">
                        40,000+
                      </p>
                      <p className="text-xs text-slate-300 mt-1">
                        Combined ophthalmic &amp; cataract surgeries
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4">
                      <p className="font-display text-2xl font-bold text-emerald-300 tabular-nums">
                        ~20%
                      </p>
                      <p className="text-xs text-slate-300 mt-1">
                        Eyes advised to choose standard monofocal
                      </p>
                    </div>
                    <div className="rounded-xl bg-white/[0.03] border border-white/[0.08] p-4">
                      <p className="font-display text-2xl font-bold text-white tabular-nums">
                        $0 Extra
                      </p>
                      <p className="text-xs text-slate-300 mt-1">
                        Toric astigmatism upgrade included
                      </p>
                    </div>
                  </div>
                </div>

                <div className="lg:col-span-5 grid grid-cols-2 gap-4">
                  <div className="relative rounded-2xl overflow-hidden border border-primary/35 bg-[#07090f] shadow-[0_14px_34px_rgba(0,0,0,0.65)]">
                    <div className="relative aspect-[4/5] w-full">
                      <AppImage
                        src="/assets/images/Marano-1777328574709.jpg"
                        alt="Matthew Marano Jr., MD - Cataract and Refractive Surgeon"
                        fill
                        sizes="(max-width: 1024px) 45vw, 240px"
                        className="object-cover object-top"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070d] via-[#05070d]/85 to-transparent pt-12 pb-3.5 px-3.5">
                        <p className="font-display text-sm sm:text-base font-semibold text-white leading-tight">
                          Matthew Marano Jr., MD
                        </p>
                        <p className="text-xs text-[#F5E4C3] mt-0.5">
                          Livingston &amp; Denville, NJ
                        </p>
                      </div>
                    </div>
                  </div>

                  <div className="relative rounded-2xl overflow-hidden border border-primary/35 bg-[#07090f] shadow-[0_14px_34px_rgba(0,0,0,0.65)]">
                    <div className="relative aspect-[4/5] w-full">
                      <AppImage
                        src="/assets/images/Raouf.jpg"
                        alt="Sherief Raouf, MD - Cataract and Refractive Surgeon"
                        fill
                        sizes="(max-width: 1024px) 45vw, 240px"
                        className="object-cover object-top"
                      />
                      <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070d] via-[#05070d]/85 to-transparent pt-12 pb-3.5 px-3.5">
                        <p className="font-display text-sm sm:text-base font-semibold text-white leading-tight">
                          Sherief Raouf, MD
                        </p>
                        <p className="text-xs text-[#F5E4C3] mt-0.5">
                          Livingston &amp; Denville, NJ
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <hr className="section-divider" aria-hidden="true" />

      {/* ── 6. CLINICAL COMPARISON FAQS ── */}
      <section
        id="faq"
        className="py-16 sm:py-20 lg:py-24 relative bg-section-faq scroll-mt-24 sm:scroll-mt-28 overflow-x-clip"
      >
        <div
          aria-hidden="true"
          className="absolute inset-0 texture-architectural-columns opacity-40 pointer-events-none"
        />
        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-10">
            <div className="atelier-kicker mb-3.5">Clinical Comparison FAQs</div>
            <h2 className="font-display text-2xl sm:text-4xl font-medium text-foreground tracking-tight mb-3">
              Common Lens Comparison Questions
            </h2>
            <p className="text-sm sm:text-base text-slate-200">
              Straight answers before your 1-on-1 cataract evaluation.
            </p>
          </div>

          <div className="space-y-4">
            {COMPARE_FAQS.map((faq, idx) => {
              const isOpen = activeFaq === idx;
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
                        className="absolute left-0 top-3 bottom-3 w-[3px] rounded-r-full bg-gradient-to-b from-primary via-accent to-primary"
                      />
                    )}
                    <button
                      id={`compare-faq-btn-${idx}`}
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={`compare-faq-ans-${idx}`}
                      onClick={() => handleFaqToggle(idx, faq.question)}
                      className="w-full text-left p-5 sm:p-6 flex items-center justify-between gap-4 min-h-[60px] hover:bg-white/[0.02] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                    >
                      <span className="font-semibold text-sm sm:text-base text-white">
                        {faq.question}
                      </span>
                      <span
                        className={`w-8 h-8 rounded-full border border-white/10 flex items-center justify-center shrink-0 transition-transform duration-300 ${
                          isOpen
                            ? 'rotate-180 bg-primary text-black border-primary'
                            : 'text-slate-300 bg-white/[0.03]'
                        }`}
                      >
                        <Icon name="ChevronDownIcon" size={14} />
                      </span>
                    </button>
                    <div
                      id={`compare-faq-ans-${idx}`}
                      role="region"
                      aria-labelledby={`compare-faq-btn-${idx}`}
                      aria-hidden={!isOpen}
                      className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                        isOpen
                          ? 'grid-rows-[1fr] opacity-100 visible'
                          : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <div className="px-5 sm:px-6 pb-5 sm:pb-6 text-sm sm:text-[15px] text-slate-200 leading-relaxed border-t border-white/[0.06] pt-3.5">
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
    </div>
  );
}
