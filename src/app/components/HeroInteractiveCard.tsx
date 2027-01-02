'use client';

import React, { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import HeroConsultationForm from '@/app/components/HeroConsultationForm';
import { HERO_SURGEONS, type HeroOpticalLens } from '@/lib/hero-data';
import {
  formatQuizSummaryNote,
  parseSelectLensEventDetail,
  readStoredQuizSelection,
  type LensResult,
} from '@/lib/lens-quiz-data';
import { trackEvent } from '@/lib/gtag';
import {
  getOfficeContext,
  getSessionTrackingParams,
  type OfficeContext,
} from '@/lib/tracking-params';
import { handleSpotlightMouseMove, smoothScrollToElement } from '@/lib/ui';

const HeroLensQuiz = dynamic(() => import('@/app/components/HeroLensQuiz'), {
  ssr: false,
  loading: () => (
    <div className="min-h-[380px] flex flex-col items-center justify-center text-center py-10">
      <div className="w-9 h-9 rounded-full border-2 border-primary/25 border-t-primary animate-spin mb-3" />
      <p className="text-sm font-medium text-slate-200">Loading 60-second Lens Quiz…</p>
    </div>
  ),
});

const preloadHeroLensQuiz = () => {
  void import('@/app/components/HeroLensQuiz');
};

type HeroView = 'booking' | 'quiz';

interface HeroInteractiveCardProps {
  showcaseLens?: HeroOpticalLens | null;
  onClearShowcaseLens?: () => void;
}

export default function HeroInteractiveCard({
  showcaseLens = null,
  onClearShowcaseLens,
}: HeroInteractiveCardProps) {
  const [activeTab, setActiveTab] = useState<HeroView>('booking');
  const [hasOpenedQuiz, setHasOpenedQuiz] = useState(false);
  const [office, setOffice] = useState<OfficeContext>({
    city: null,
    phoneDisplay: '(973) 322-0100',
    phoneHref: 'tel:9733220100',
    conciergeLabel: 'Front Desk',
    heroLocationText: 'Livingston & Denville, NJ',
    isPaid: false,
  });
  const [matchedLens, setMatchedLens] = useState<LensResult | null>(null);
  const [matchedLensKey, setMatchedLensKey] = useState<string | null>(null);
  const [matchedAnswers, setMatchedAnswers] = useState<string[]>([]);
  const [quizSummaryNote, setQuizSummaryNote] = useState<string>('');

  const switchTab = useCallback((tab: HeroView, source: string) => {
    setActiveTab(tab);
    if (tab === 'quiz') {
      setHasOpenedQuiz(true);
    }
    trackEvent({
      action: 'hero_card_tab_switch',
      category: 'Engagement',
      label: `${tab} (${source})`,
    });
  }, []);

  const handleTabKeyDown = (e: React.KeyboardEvent<HTMLButtonElement>) => {
    if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight' && e.key !== 'Home' && e.key !== 'End') {
      return;
    }
    e.preventDefault();
    const nextTab: HeroView =
      e.key === 'Home'
        ? 'booking'
        : e.key === 'End'
          ? 'quiz'
          : activeTab === 'quiz'
            ? 'booking'
            : 'quiz';
    switchTab(nextTab, 'keyboard');
    document.getElementById(nextTab === 'quiz' ? 'tab-hero-quiz' : 'tab-hero-booking')?.focus();
  };

  // When a visitor actively selects a lens from the Swiss Optical Showcase, sync it cleanly to the consultation form
  useEffect(() => {
    if (!showcaseLens) return;
    setMatchedLens(null);
    setMatchedLensKey(showcaseLens.key);
    setMatchedAnswers([]);
    setQuizSummaryNote('');
  }, [showcaseLens]);

  useEffect(() => {
    const syncOffice = () => {
      setOffice(getOfficeContext());
    };
    syncOffice();

    const tracking = getSessionTrackingParams();
    const isPaid = Boolean(
      tracking.is_paid ||
      tracking.gclid ||
      tracking.gbraid ||
      tracking.wbraid ||
      tracking.utm_medium?.toLowerCase() === 'cpc'
    );
    const utmTerm = (tracking.utm_term || '').toLowerCase();
    const isResearchQuizIntent =
      /\b(vivity|panoptix|puresee|compare|comparison|options|types|quiz|trifocal|edof)\b/.test(
        utmTerm
      );
    const isDirectBookingIntent =
      (isPaid && !isResearchQuizIntent) ||
      (Boolean(utmTerm) &&
        /\b(surgeon|doctor|ophthalmologist|consultation|appointment|schedule|book|marano|livingston|denville|newark|near me|cost|price|pricing|medicare|financing|carecredit|best cataract|cataract surgery|laser cataract)\b/.test(
          utmTerm
        ) &&
        !isResearchQuizIntent);

    if (window.location.hash === '#hero-quiz' || window.location.hash === '#lens-quiz') {
      setHasOpenedQuiz(true);
      setActiveTab('quiz');
    } else if (window.location.hash === '#booking' || isDirectBookingIntent) {
      setActiveTab('booking');
    }

    const handleHashChange = () => {
      if (window.location.hash === '#booking') {
        setActiveTab('booking');
      } else if (window.location.hash === '#hero-quiz' || window.location.hash === '#lens-quiz') {
        setHasOpenedQuiz(true);
        setActiveTab('quiz');
      }
    };

    const handleSelectLens = (e: Event) => {
      const rawDetail = (e as CustomEvent).detail;
      const parsed = parseSelectLensEventDetail(rawDetail);
      if (parsed.lensKey) {
        setMatchedLensKey(parsed.lensKey);
        if (parsed.answers !== undefined) {
          setMatchedAnswers(parsed.answers);
        } else {
          const stored = readStoredQuizSelection();
          setMatchedAnswers(stored.lensKey === parsed.lensKey ? stored.answers : []);
        }
        if (parsed.quizNote !== undefined) {
          setQuizSummaryNote(parsed.quizNote);
        } else {
          const stored = readStoredQuizSelection();
          setQuizSummaryNote(stored.lensKey === parsed.lensKey ? stored.quizNote : '');
        }
        // Only switch to booking immediately for legacy string dispatches from outside the quiz;
        // structured quiz dispatches run when the match is computed so the user stays on the result screen.
        if (typeof rawDetail === 'string') {
          setMatchedLens(null);
          setActiveTab('booking');
        }
      }
    };

    const handleOpenTab = (e: Event) => {
      const tab = (e as CustomEvent).detail as HeroView;
      if (tab === 'quiz' || tab === 'booking') {
        if (tab === 'quiz') {
          setHasOpenedQuiz(true);
        }
        setActiveTab(tab);
      }
    };

    window.addEventListener('mec-office-change', syncOffice);
    window.addEventListener('mec-forwarded-number', syncOffice);
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('select-lens', handleSelectLens);
    window.addEventListener('hero-switch-tab', handleOpenTab);
    return () => {
      window.removeEventListener('mec-office-change', syncOffice);
      window.removeEventListener('mec-forwarded-number', syncOffice);
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('select-lens', handleSelectLens);
      window.removeEventListener('hero-switch-tab', handleOpenTab);
    };
  }, []);

  const handleLockInLens = (lens: LensResult, answers: string[]) => {
    setMatchedLens(lens);
    setMatchedLensKey(lens.key);
    setMatchedAnswers(answers);
    setQuizSummaryNote(formatQuizSummaryNote(lens, answers));
    setActiveTab('booking');
    requestAnimationFrame(() => {
      const bookingCard = document.getElementById('booking');
      const header =
        document.querySelector<HTMLElement>('[data-header-bar]') ||
        document.querySelector<HTMLElement>('header');
      const headerHeight = header ? header.getBoundingClientRect().height : 80;
      const rect = bookingCard?.getBoundingClientRect();
      if (rect && (rect.top < headerHeight + 8 || rect.top > window.innerHeight * 0.45)) {
        smoothScrollToElement('booking');
      }
      setTimeout(() => {
        const focusTarget = document.getElementById('hero-fullName');
        focusTarget?.focus({ preventScroll: true });
      }, 80);
    });
  };

  const activePersonalizedShortName = matchedLens?.shortName ?? showcaseLens?.shortName ?? null;

  return (
    <div id="hero-quiz" className="relative scroll-mt-24 sm:scroll-mt-28">
      {/* Whisper-Soft Radial Key-Light (GPU-safe across desktop & mobile, zero filter:blur) */}
      <div
        className="absolute -inset-6 pointer-events-none"
        aria-hidden="true"
        style={{
          background:
            'radial-gradient(ellipse at 50% 48%, rgba(197, 160, 89, 0.15) 0%, rgba(197, 160, 89, 0.04) 48%, transparent 74%)',
        }}
      />

      {/* Precision Double-Bezel (Doppelrand) Architectural Frame */}
      <div className="relative hero-doppel-frame">
        <div
          id="booking"
          onMouseMove={handleSpotlightMouseMove}
          className="relative hero-doppel-core pointer-sheen-card p-3.5 sm:p-6 scroll-mt-24 sm:scroll-mt-28 overflow-hidden"
        >
          <span id="lens-quiz" className="sr-only top-0 left-0" aria-hidden="true" />

          {/* Specular Top Catchlight */}
          <div
            className="absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#F6E6C4]/80 to-transparent pointer-events-none z-10"
            aria-hidden="true"
          />

          {/* Micro-Instrument Atelier Header with Live Surgeon Face-Strip */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 mb-2.5 sm:mb-3 px-0.5">
            <div className="inline-flex items-center gap-2 min-w-0">
              <div className="hidden lg:flex -space-x-1.5 shrink-0" aria-hidden="true">
                {HERO_SURGEONS.map((s) => (
                  <span
                    key={s.alt}
                    className="relative w-7 h-7 rounded-full overflow-hidden border border-primary/80 ring-2 ring-[#111624] bg-slate-900"
                  >
                    <AppImage
                      src={s.src}
                      alt=""
                      fill
                      sizes="28px"
                      className="object-cover object-top"
                    />
                  </span>
                ))}
              </div>
              <span className="inline-flex items-center gap-1.5 text-xs sm:text-[13px] font-bold uppercase tracking-[0.06em] text-[#F6E6C4]">
                <span
                  className="lg:hidden w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(197,160,89,0.9)] shrink-0"
                  aria-hidden="true"
                />
                <span>1-on-1 MD Consult</span>
              </span>
            </div>
            <span className="text-xs sm:text-[13px] font-semibold text-slate-200 whitespace-nowrap">
              {office.city ? `${office.city} Office · NJ` : 'Livingston · Denville, NJ'}
            </span>
          </div>

          {/* Dual-Tab Precision Instrument Switcher */}
          <div
            role="tablist"
            aria-label="Choose between direct consultation request or 60-second lens quiz"
            className="relative z-10 grid grid-cols-2 gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-[#070910] border border-white/[0.11] shadow-[inset_0_2px_6px_rgba(0,0,0,0.8)] mb-3 sm:mb-4"
          >
            <button
              type="button"
              role="tab"
              id="tab-hero-booking"
              aria-selected={activeTab === 'booking'}
              aria-controls="panel-hero-booking"
              tabIndex={activeTab === 'booking' ? 0 : -1}
              onKeyDown={handleTabKeyDown}
              onClick={() => switchTab('booking', 'tab_click')}
              className={`flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 rounded-xl text-left transition-[transform,border-color,background-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.985] min-h-[52px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#070910] focus-visible:outline-none ${
                activeTab === 'booking'
                  ? 'bg-gradient-to-b from-[#25304a] to-[#171e30] text-white border border-primary/65 shadow-[0_6px_18px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,243,214,0.28)]'
                  : 'bg-white/[0.03] text-slate-200 hover:text-white hover:bg-white/[0.07] border border-white/[0.12] hover:border-primary/45'
              }`}
            >
              <span
                className={`hidden sm:flex w-7 h-7 rounded-lg items-center justify-center shrink-0 border transition-colors ${
                  activeTab === 'booking'
                    ? 'bg-primary/20 border-primary/50 text-primary'
                    : 'bg-white/[0.05] border-white/15 text-slate-200'
                }`}
                aria-hidden="true"
              >
                <Icon name="CalendarDaysIcon" size={15} />
              </span>
              <span className="min-w-0 text-center sm:text-left">
                <span className="flex items-center justify-center sm:justify-start gap-1 text-[13px] sm:text-sm font-extrabold leading-tight whitespace-nowrap">
                  <Icon
                    name="CalendarDaysIcon"
                    size={14}
                    className={`sm:hidden shrink-0 ${activeTab === 'booking' ? 'text-primary' : 'text-slate-300'}`}
                  />
                  <span>Book Consult</span>
                  {matchedLensKey && activeTab !== 'booking' && (
                    <span
                      className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </span>
                <span
                  className={`block text-xs font-semibold leading-tight mt-0.5 whitespace-nowrap ${
                    activeTab === 'booking' ? 'text-[#F6E6C4]' : 'text-slate-200'
                  }`}
                >
                  Direct MD Exam
                </span>
              </span>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-hero-quiz"
              aria-selected={activeTab === 'quiz'}
              aria-controls="panel-hero-quiz"
              tabIndex={activeTab === 'quiz' ? 0 : -1}
              onKeyDown={handleTabKeyDown}
              onMouseEnter={preloadHeroLensQuiz}
              onTouchStart={preloadHeroLensQuiz}
              onFocus={preloadHeroLensQuiz}
              onClick={() => switchTab('quiz', 'tab_click')}
              className={`relative flex items-center justify-center gap-1.5 sm:gap-2 px-2 sm:px-3 py-2 rounded-xl text-left transition-[transform,border-color,background-color,box-shadow,color] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] active:scale-[0.985] min-h-[52px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#070910] focus-visible:outline-none ${
                activeTab === 'quiz'
                  ? 'bg-gradient-to-b from-[#2c2516] to-[#1a160d] text-white border border-primary shadow-[0_6px_20px_rgba(197,160,89,0.22),inset_0_1px_0_rgba(255,243,214,0.32)]'
                  : 'bg-gradient-to-b from-primary/[0.16] to-primary/[0.07] text-[#FFF5DC] hover:from-primary/[0.24] hover:to-primary/[0.12] border border-primary/55 hover:border-primary shadow-[inset_0_1px_0_rgba(255,243,214,0.22),0_4px_14px_rgba(197,160,89,0.14)]'
              }`}
            >
              <span
                className={`hidden sm:flex w-7 h-7 rounded-lg items-center justify-center shrink-0 border transition-colors ${
                  activeTab === 'quiz'
                    ? 'bg-primary text-[#050608] border-primary'
                    : 'bg-primary/20 border-primary/55 text-primary'
                }`}
                aria-hidden="true"
              >
                <Icon name="SparklesIcon" size={15} />
              </span>
              <span className="min-w-0 text-center sm:text-left">
                <span className="flex items-center justify-center sm:justify-start gap-1 text-[13px] sm:text-sm font-extrabold leading-tight whitespace-nowrap">
                  <Icon name="SparklesIcon" size={14} className="sm:hidden text-primary shrink-0" />
                  <span>60s Lens Quiz</span>
                </span>
                <span className="block text-xs font-semibold leading-tight mt-0.5 text-[#F6E6C4] whitespace-nowrap">
                  Find Your Match
                </span>
              </span>
            </button>
          </div>

          {/* Tab Panels */}
          <div
            id="panel-hero-quiz"
            role="tabpanel"
            aria-labelledby="tab-hero-quiz"
            className={`relative z-10 ${activeTab === 'quiz' ? 'block' : 'hidden'}`}
          >
            {hasOpenedQuiz && <HeroLensQuiz onLockInLens={handleLockInLens} />}
          </div>

          <div
            id="panel-hero-booking"
            role="tabpanel"
            aria-labelledby="tab-hero-booking"
            className={`relative z-10 ${activeTab === 'booking' ? 'block' : 'hidden'}`}
          >
            <HeroConsultationForm
              embedded
              externalLensKey={matchedLensKey}
              externalQuizNote={quizSummaryNote}
              matchedAnswers={matchedAnswers}
              heading={
                activePersonalizedShortName
                  ? `Request Your 1-on-1 ${activePersonalizedShortName} Consult`
                  : undefined
              }
              submitLabel={
                activePersonalizedShortName
                  ? `Request My ${activePersonalizedShortName} Consult`
                  : undefined
              }
              onClearLens={() => {
                setMatchedLens(null);
                setMatchedLensKey(null);
                setMatchedAnswers([]);
                setQuizSummaryNote('');
                onClearShowcaseLens?.();
              }}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
