'use client';

import React, { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import MedicalReviewBadge from '@/components/seo/MedicalReviewBadge';
import { extractDialedPhone, trackEvent, trackPhoneClick } from '@/lib/gtag';
import { getOfficeContext, updateUrlHash } from '@/lib/tracking-params';
import { renderFootnoteText, smoothScrollToElement } from '@/lib/ui';
import type { LensResult } from '@/lib/lens-quiz-data';
import {
  COMPARE_FAQS,
  COMPARE_OFFICES,
  COMPARISON_ROWS,
  LENS_PROFILES,
  type LensKey,
} from './compareData';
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

export default function CompareIolsClient() {
  const [activeFaq, setActiveFaq] = useState<number | null>(0);
  const [quizMounted, setQuizMounted] = useState(false);
  const [isPaidSession, setIsPaidSession] = useState(false);
  const quizSectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsPaidSession(Boolean(getOfficeContext().isPaid));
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

  const handleLockInLens = (lens: LensResult) => {
    try {
      sessionStorage.setItem('preselect-lens', lens.key);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(new CustomEvent('select-lens', { detail: lens.key }));
    smoothScrollToElement('consultation');
    updateUrlHash('consultation');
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
    smoothScrollToElement('consultation');
    updateUrlHash('consultation');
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
    <div className="pt-20 sm:pt-24 lg:pt-28">
      {/* ── Breadcrumb & Jump Links ── */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12 mb-4 sm:mb-6">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 pb-3 border-b border-white/[0.06]">
          <nav
            aria-label="Breadcrumb"
            className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-muted-foreground"
          >
            <Link
              href="/"
              className="hover:text-primary transition-colors inline-flex items-center gap-1.5 min-h-[44px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none rounded-full px-3.5 py-2 bg-white/[0.04] border border-white/10 touch-manipulation"
            >
              <Icon name="ArrowLeftIcon" size={13} className="shrink-0" />
              <span>Marano Eye Care Home</span>
            </Link>
            <span className="text-white/20" aria-hidden="true">
              /
            </span>
            <span className="text-primary font-medium tracking-wide">Compare Premium IOLs</span>
          </nav>

          <nav
            aria-label="Section jump links"
            className="flex items-center gap-2 text-xs font-mono font-semibold md:font-medium overflow-x-auto md:overflow-visible scrollbar-none -mx-4 px-4 md:mx-0 md:px-0 py-0.5"
          >
            {[
              { id: 'comparison-table', label: 'Comparison Table' },
              { id: 'lens-breakdowns', label: 'Lens Breakdowns' },
              { id: 'lens-quiz', label: '60-Sec Quiz' },
              { id: 'surgeon-care', label: 'Surgeon Pledge' },
              { id: 'faq', label: 'FAQs' },
            ].map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => handleAnchorClick(e, item.id, `subnav_${item.id}`)}
                className="inline-flex items-center min-h-[44px] whitespace-nowrap shrink-0 text-slate-200 md:text-white/75 hover:text-primary transition-colors px-3 py-2 md:px-2.5 md:py-1.5 rounded-full md:rounded-lg bg-white/[0.04] md:bg-transparent border border-white/10 md:border-transparent hover:bg-white/[0.06] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      </div>

      {/* ── 1. COMPACT ABOVE-THE-FOLD HERO ── */}
      <section className="relative overflow-hidden py-8 sm:py-12 lg:py-14 bg-[#080a0e]">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_65%_55%_at_70%_20%,rgba(197,160,89,0.12)_0%,transparent_65%),radial-gradient(ellipse_50%_45%_at_15%_80%,rgba(56,189,248,0.06)_0%,transparent_70%)]"
        />
        <div className="absolute inset-0 grid-lines-bg opacity-15 pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-8 flex flex-col items-start min-w-0">
              <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary/10 border border-primary/30 text-[#F5E4C3] text-xs font-mono font-semibold uppercase tracking-[0.14em] mb-4">
                <span className="w-2 h-2 rounded-full bg-emerald-400 shrink-0" />
                <span>Side-by-Side Clinical Guide · NJ</span>
              </div>

              <h1 className="font-display text-3xl sm:text-4xl lg:text-[2.75rem] xl:text-[3rem] font-medium text-foreground leading-[1.18] tracking-tight mb-4">
                Compare Premium Cataract Lenses:{' '}
                <span className="text-gradient-primary font-semibold">
                  Vivity vs. PanOptix Pro vs. PureSee
                </span>
              </h1>

              <p className="text-sm sm:text-base lg:text-[17px] text-slate-200 leading-[1.65] mb-6 max-w-2xl">
                Compare EDOF (Vivity &amp; PureSee), Trifocal (PanOptix Pro), and Medicare-covered
                monofocal cataract lens options side by side. Honest MD guidance (we recommend
                standard lenses for ~20% of eyes when safer) ·{' '}
                <strong className="text-emerald-300 font-semibold">$0 Toric upgrade</strong>.
              </p>

              {/* Primary & Secondary CTAs */}
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 w-full sm:w-auto mb-5">
                <a
                  href="#lens-quiz"
                  onClick={(e) => handleAnchorClick(e, 'lens-quiz', 'hero_quiz_cta')}
                  className="group inline-flex items-center justify-between sm:justify-center rounded-full btn-premium-primary px-6 py-3.5 text-sm font-bold text-black min-h-[48px] transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 hover:scale-[1.02] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>Take the 60-Sec Lens Quiz</span>
                  <span className="ml-3 flex h-7 w-7 items-center justify-center rounded-full bg-black/10 transition-transform duration-300 group-hover:translate-y-0.5">
                    <Icon name="ArrowDownIcon" size={14} className="text-black" />
                  </span>
                </a>
                <a
                  href="#comparison-table"
                  onClick={(e) => handleAnchorClick(e, 'comparison-table', 'hero_table_cta')}
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/20 bg-white/[0.04] hover:bg-white/[0.08] hover:border-primary/45 px-5 py-3.5 text-sm font-semibold text-white min-h-[48px] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
                >
                  <span>View Comparison Table</span>
                </a>
              </div>

              <div className="mb-5">
                <MedicalReviewBadge compact />
              </div>

              {/* Direct Office tel: Links */}
              <div className="w-full pt-4 border-t border-white/[0.08]">
                <p className="text-xs font-mono uppercase tracking-[0.14em] text-slate-300 mb-2.5">
                  Direct Office Scheduling (Mon–Thu 9–5 · Fri 8–4 ET):
                </p>
                <div className="flex flex-wrap gap-2.5">
                  {(isPaidSession
                    ? COMPARE_OFFICES.filter((office) => office.city !== 'Newark')
                    : COMPARE_OFFICES
                  ).map((office) => (
                    <a
                      key={office.city}
                      href={office.phoneHref}
                      aria-label={`Call Marano Eye Care ${office.city} office at ${office.phoneDisplay}`}
                      onClick={(e) => {
                        const dialed = extractDialedPhone(e.currentTarget, office.phoneDisplay);
                        trackPhoneClick(`Compare Hero ${office.city}`, dialed);
                      }}
                      className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full bg-[#131724] hover:bg-[#1a2033] border border-primary/40 hover:border-primary/75 text-white text-xs font-semibold min-h-[44px] transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                    >
                      <Icon name="PhoneIcon" variant="solid" size={13} className="text-[#F5E4C3]" />
                      <span className="text-[#F5E4C3] font-bold">{office.city}:</span>
                      <span className="tabular-nums" suppressHydrationWarning>
                        {office.phoneDisplay}
                      </span>
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Compact 4-Lens Optical Lineup Card */}
            <div className="lg:col-span-4">
              <div className="p-1.5 rounded-[2rem] bg-white/[0.03] border border-white/[0.1] shadow-2xl">
                <div className="rounded-[calc(2rem-6px)] bg-[#0b0e15] p-4 border border-white/[0.06]">
                  <p className="text-xs font-mono font-bold uppercase tracking-[0.14em] text-[#F5E4C3] mb-3 text-center">
                    3 Premium Optics + Honest Baseline
                  </p>
                  <div className="grid grid-cols-2 gap-2.5">
                    {LENS_PROFILES.map((item) => (
                      <a
                        key={item.id}
                        href={`#lens-${item.lensKey}`}
                        onClick={(e) =>
                          handleAnchorClick(e, `lens-${item.lensKey}`, `hero_card_${item.lensKey}`)
                        }
                        className="group rounded-xl bg-white/[0.03] hover:bg-white/[0.06] border border-white/[0.08] hover:border-primary/45 p-2 transition-colors focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                      >
                        <div className="relative aspect-[4/3] w-full rounded-lg overflow-hidden bg-[#0e131e] border border-white/10 mb-2">
                          <AppImage
                            src={item.imageSrc}
                            alt={item.imageAlt}
                            fill
                            priority
                            sizes="(max-width: 1024px) 42vw, 180px"
                            className="object-cover scale-[1.04] group-hover:scale-[1.09] transition-transform duration-500"
                          />
                        </div>
                        <p className="text-[11.5px] font-bold text-white leading-tight truncate">
                          {item.lensName.replace('Clareon® ', '')}
                        </p>
                        <p
                          className={`text-[11px] font-medium leading-tight mt-0.5 truncate ${item.accentText}`}
                        >
                          {item.lensType}
                        </p>
                      </a>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 2. SIDE-BY-SIDE COMPARISON TABLE (Mobile-Scrollable) ── */}
      <section
        id="comparison-table"
        className="py-16 sm:py-20 lg:py-24 relative bg-[#0c0e14] scroll-mt-24 sm:scroll-mt-28 border-t border-white/[0.05]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-semibold uppercase tracking-[0.14em] mb-3.5">
              Clinical Specification Matrix
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-medium text-foreground leading-tight mb-3 tracking-tight">
              Side-by-Side Comparison: All 4 Lens Options
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Verified FDA trial and optical specs comparing our 3 premium lenses against the
              standard Medicare-covered monofocal baseline.
            </p>
            <p className="md:hidden mt-3 text-xs font-mono text-[#F5E4C3] inline-flex items-center gap-1.5">
              <span>Swipe horizontally to compare all 4 lenses</span>
              <Icon name="ArrowRightIcon" size={13} />
            </p>
          </div>

          <div className="w-full overflow-x-auto rounded-[1.5rem] border border-white/10 bg-[#07090d] shadow-2xl p-1">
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

          <p className="mt-4 text-xs sm:text-[13px] text-slate-200 text-center">
            *Meta-analysis of PanOptix trifocal studies reporting complete spectacle independence
            [1]. Individual outcomes depend on corneal health, retinal status, and lifestyle goals.
          </p>

          {/* Post-Table Conversion Strip */}
          <div className="mt-8 rounded-2xl bg-gradient-to-r from-primary/15 via-[#111521] to-primary/10 border border-primary/35 p-5 sm:p-6 flex flex-col sm:flex-row items-center justify-between gap-4">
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
      </section>

      {/* ── 3. IN-DEPTH IOL BREAKDOWN: TECHNOLOGY, TRADE-OFFS & CANDIDACY ── */}
      <section
        id="lens-breakdowns"
        className="py-16 sm:py-20 lg:py-24 relative bg-[#080a0e] scroll-mt-24 sm:scroll-mt-28 border-t border-white/[0.05]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="max-w-3xl mx-auto text-center mb-8 sm:mb-10">
            <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-semibold uppercase tracking-[0.2em] mb-3.5">
              Detailed Optical Profiles
            </div>
            <h2 className="font-display text-2xl sm:text-4xl font-medium text-foreground leading-tight mb-3 tracking-tight">
              In-Depth IOL Breakdown: Technology, Trade-Offs &amp; Candidacy
            </h2>
            <p className="text-sm sm:text-base text-slate-200 leading-relaxed">
              Every intraocular lens uses distinct optical physics with clear strengths, honest
              trade-offs, and specific eyes it serves best—confirmed by 3D LENSAR ALLY® biometry
              during your 1-on-1 exam [7].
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

      {/* ── 4. LAZY-MOUNTED INTERACTIVE LENS QUIZ + DIRECT GUIDE LINKS ── */}
      <section
        id="lens-quiz"
        ref={quizSectionRef}
        className="py-16 sm:py-20 lg:py-24 relative bg-[#0b0d14] scroll-mt-24 sm:scroll-mt-28 border-t border-white/[0.05]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-5">
              <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-mono font-semibold uppercase tracking-[0.2em] mb-3.5">
                60-Second Optical Match
              </div>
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
                    sub: 'Written estimate · 0% APR (~$170/mo per eye) · $0 Laser & Toric',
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
              <div className="p-1.5 rounded-[2rem] bg-white/[0.03] border border-primary/30 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
                <div className="rounded-[calc(2rem-6px)] bg-[#0f131f] p-5 sm:p-7 border border-white/[0.06]">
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

      {/* ── 5. SURGEON DIRECT CARE PLEDGE ── */}
      <section
        id="surgeon-care"
        className="py-16 sm:py-20 lg:py-24 relative bg-[#080a0e] scroll-mt-24 sm:scroll-mt-28 border-t border-white/[0.05]"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="p-1.5 rounded-[2rem] bg-white/[0.03] border border-white/[0.1] shadow-2xl">
            <div className="rounded-[calc(2rem-6px)] bg-[#0c0f17] p-6 sm:p-10 lg:p-12 border border-white/[0.06]">
              <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                <div className="lg:col-span-7">
                  <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs font-mono font-semibold uppercase tracking-[0.18em] mb-4">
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
                  <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#07090f]">
                    <div className="relative aspect-[4/5] w-full">
                      <AppImage
                        src="/assets/images/Marano-1777328574709.jpg"
                        alt="Matthew Marano Jr., MD - Cataract and Refractive Surgeon"
                        fill
                        sizes="(max-width: 1024px) 45vw, 240px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-bold text-white leading-tight">
                        Matthew Marano Jr., MD
                      </p>
                      <p className="text-xs text-[#F5E4C3] mt-0.5">
                        Livingston, Denville &amp; Newark
                      </p>
                    </div>
                  </div>

                  <div className="rounded-2xl overflow-hidden border border-white/10 bg-[#07090f]">
                    <div className="relative aspect-[4/5] w-full">
                      <AppImage
                        src="/assets/images/Raouf.jpg"
                        alt="Sherief Raouf, MD - Cataract and Refractive Surgeon"
                        fill
                        sizes="(max-width: 1024px) 45vw, 240px"
                        className="object-cover object-top"
                      />
                    </div>
                    <div className="p-3">
                      <p className="text-sm font-bold text-white leading-tight">
                        Sherief Raouf, MD
                      </p>
                      <p className="text-xs text-[#F5E4C3] mt-0.5">
                        Livingston, Denville &amp; Newark
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ── 6. CLINICAL COMPARISON FAQS ── */}
      <section
        id="faq"
        className="py-16 sm:py-20 lg:py-24 relative bg-[#0c0e14] scroll-mt-24 sm:scroll-mt-28 border-t border-white/[0.05]"
      >
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-12">
          <div className="text-center mb-10">
            <h2 className="font-display text-2xl sm:text-4xl font-medium text-foreground tracking-tight mb-3">
              Common Lens Comparison Questions
            </h2>
            <p className="text-sm sm:text-base text-slate-200">
              Straight answers before your 1-on-1 cataract evaluation.
            </p>
          </div>

          <div className="space-y-3">
            {COMPARE_FAQS.map((faq, idx) => {
              const isOpen = activeFaq === idx;
              return (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-white/10 bg-[#07090d] overflow-hidden"
                >
                  <button
                    id={`compare-faq-btn-${idx}`}
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`compare-faq-ans-${idx}`}
                    onClick={() => handleFaqToggle(idx, faq.question)}
                    className="w-full text-left p-5 flex items-center justify-between gap-4 min-h-[60px] hover:bg-white/[0.02] transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-inset"
                  >
                    <span className="font-semibold text-sm sm:text-base text-white">
                      {faq.question}
                    </span>
                    <Icon
                      name={isOpen ? 'ChevronUpIcon' : 'ChevronDownIcon'}
                      size={18}
                      className="text-primary shrink-0"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`compare-faq-ans-${idx}`}
                      role="region"
                      aria-labelledby={`compare-faq-btn-${idx}`}
                      className="px-5 pb-5 text-sm sm:text-[15px] text-slate-200 leading-relaxed border-t border-white/[0.06] pt-3.5"
                    >
                      {renderFootnoteText(faq.answer)}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
