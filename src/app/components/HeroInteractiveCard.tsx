'use client';

import React, { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Icon from '@/components/ui/AppIcon';
import HeroLensQuiz from '@/app/components/HeroLensQuiz';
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

const HeroConsultationForm = dynamic(() => import('@/app/components/HeroConsultationForm'), {
  loading: () => (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[360px] flex flex-col items-center justify-center text-center py-10"
    >
      <div className="w-8 h-8 rounded-full border-2 border-primary/25 border-t-primary animate-spin mb-3" />
      <p className="text-xs font-semibold text-slate-300">Loading Consultation Form...</p>
    </div>
  ),
});

const preloadHeroConsultationForm = () => {
  void import('@/app/components/HeroConsultationForm');
};

type HeroView = 'booking' | 'quiz';

export default function HeroInteractiveCard() {
  const [activeTab, setActiveTab] = useState<HeroView>('quiz');
  const [hasOpenedBooking, setHasOpenedBooking] = useState(false);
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
    if (tab === 'booking') {
      preloadHeroConsultationForm();
      setHasOpenedBooking(true);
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
        ? 'quiz'
        : e.key === 'End'
          ? 'booking'
          : activeTab === 'quiz'
            ? 'booking'
            : 'quiz';
    switchTab(nextTab, 'keyboard');
    document.getElementById(nextTab === 'quiz' ? 'tab-hero-quiz' : 'tab-hero-booking')?.focus();
  };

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
      setActiveTab('quiz');
    } else if (window.location.hash === '#booking' || isDirectBookingIntent) {
      preloadHeroConsultationForm();
      setActiveTab('booking');
      setHasOpenedBooking(true);
    }

    const handleHashChange = () => {
      if (window.location.hash === '#booking') {
        preloadHeroConsultationForm();
        setActiveTab('booking');
        setHasOpenedBooking(true);
      } else if (window.location.hash === '#hero-quiz' || window.location.hash === '#lens-quiz') {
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
          preloadHeroConsultationForm();
          setMatchedLens(null);
          setActiveTab('booking');
          setHasOpenedBooking(true);
        }
      }
    };

    const handleOpenTab = (e: Event) => {
      const tab = (e as CustomEvent).detail as HeroView;
      if (tab === 'quiz' || tab === 'booking') {
        if (tab === 'booking') {
          preloadHeroConsultationForm();
          setHasOpenedBooking(true);
        }
        setActiveTab(tab);
      }
    };

    let idlePreloadId: number | undefined;
    const navWithConnection = navigator as Navigator & { connection?: { saveData?: boolean } };
    const delayTimerId = window.setTimeout(() => {
      if (navWithConnection.connection?.saveData) return;
      const w = window as unknown as {
        requestIdleCallback?: (cb: () => void, opts?: { timeout: number }) => number;
        cancelIdleCallback?: (id: number) => void;
      };
      if (w.requestIdleCallback) {
        idlePreloadId = w.requestIdleCallback(preloadHeroConsultationForm, { timeout: 2000 });
      } else {
        preloadHeroConsultationForm();
      }
    }, 5500);

    window.addEventListener('mec-office-change', syncOffice);
    window.addEventListener('mec-forwarded-number', syncOffice);
    window.addEventListener('hashchange', handleHashChange);
    window.addEventListener('select-lens', handleSelectLens);
    window.addEventListener('hero-switch-tab', handleOpenTab);
    return () => {
      window.clearTimeout(delayTimerId);
      if (idlePreloadId !== undefined) {
        (window as unknown as { cancelIdleCallback?: (id: number) => void }).cancelIdleCallback?.(
          idlePreloadId
        );
      }
      window.removeEventListener('mec-office-change', syncOffice);
      window.removeEventListener('mec-forwarded-number', syncOffice);
      window.removeEventListener('hashchange', handleHashChange);
      window.removeEventListener('select-lens', handleSelectLens);
      window.removeEventListener('hero-switch-tab', handleOpenTab);
    };
  }, []);

  const handleLockInLens = (lens: LensResult, answers: string[]) => {
    preloadHeroConsultationForm();
    setMatchedLens(lens);
    setMatchedLensKey(lens.key);
    setMatchedAnswers(answers);
    setQuizSummaryNote(formatQuizSummaryNote(lens, answers));
    setActiveTab('booking');
    setHasOpenedBooking(true);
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

  return (
    <div id="hero-quiz" className="relative scroll-mt-20">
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
          className="relative hero-doppel-core pointer-sheen-card p-3.5 sm:p-6 scroll-mt-20 sm:scroll-mt-24 overflow-hidden"
        >
          <span id="lens-quiz" className="sr-only top-0 left-0" aria-hidden="true" />

          {/* Specular Top Catchlight */}
          <div
            className="absolute top-0 inset-x-10 h-[1px] bg-gradient-to-r from-transparent via-[#F6E6C4]/80 to-transparent pointer-events-none z-10"
            aria-hidden="true"
          />

          {/* Micro-Instrument Atelier Header */}
          <div className="relative z-10 flex flex-wrap items-center justify-between gap-x-2 gap-y-1 mb-2.5 sm:mb-3 px-0.5">
            <span className="inline-flex items-center gap-1.5 text-[11px] sm:text-xs font-bold uppercase tracking-[0.08em] text-[#F6E6C4]">
              <span
                className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(197,160,89,0.9)] shrink-0"
                aria-hidden="true"
              />
              <span>1-on-1 Surgeon Consult</span>
            </span>
            <span className="text-xs font-semibold text-slate-300 whitespace-nowrap">
              {office.city ? `${office.city} Office · NJ` : 'Livingston · Denville, NJ'}
            </span>
          </div>

          {/* Dual-Tab Precision Instrument Switcher */}
          <div
            role="tablist"
            aria-label="Choose between 60-second lens quiz or direct consultation request"
            className="relative z-10 grid grid-cols-2 gap-1.5 p-1.5 rounded-2xl bg-[#070910] border border-white/[0.09] shadow-[inset_0_2px_6px_rgba(0,0,0,0.8)] mb-3 sm:mb-4"
          >
            <button
              type="button"
              role="tab"
              id="tab-hero-quiz"
              aria-selected={activeTab === 'quiz'}
              aria-controls="panel-hero-quiz"
              tabIndex={activeTab === 'quiz' ? 0 : -1}
              onKeyDown={handleTabKeyDown}
              onClick={() => switchTab('quiz', 'tab_click')}
              className={`flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2.5 rounded-xl text-[13px] sm:text-sm font-bold text-center leading-none whitespace-nowrap transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] min-h-[44px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                activeTab === 'quiz'
                  ? 'bg-gradient-to-b from-[#242d44] to-[#161c2c] text-white border border-primary/55 shadow-[0_6px_18px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,243,214,0.26)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.04] border border-transparent'
              }`}
            >
              <Icon
                name="SparklesIcon"
                size={15}
                className={`shrink-0 ${activeTab === 'quiz' ? 'text-primary' : 'text-slate-400'}`}
              />
              <span>60s Lens Quiz</span>
            </button>

            <button
              type="button"
              role="tab"
              id="tab-hero-booking"
              aria-selected={activeTab === 'booking'}
              aria-controls="panel-hero-booking"
              tabIndex={activeTab === 'booking' ? 0 : -1}
              onKeyDown={handleTabKeyDown}
              onMouseEnter={preloadHeroConsultationForm}
              onTouchStart={preloadHeroConsultationForm}
              onFocus={preloadHeroConsultationForm}
              onClick={() => switchTab('booking', 'tab_click')}
              className={`flex items-center justify-center gap-1.5 px-2.5 sm:px-3 py-2.5 rounded-xl text-[13px] sm:text-sm font-bold text-center leading-none whitespace-nowrap transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] min-h-[44px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none ${
                activeTab === 'booking'
                  ? 'bg-gradient-to-b from-[#242d44] to-[#161c2c] text-white border border-primary/55 shadow-[0_6px_18px_rgba(0,0,0,0.55),inset_0_1px_0_rgba(255,243,214,0.26)]'
                  : 'text-slate-300 hover:text-white hover:bg-white/[0.04] border border-transparent'
              }`}
            >
              <Icon
                name="CalendarDaysIcon"
                size={15}
                className={`shrink-0 ${activeTab === 'booking' ? 'text-primary' : 'text-slate-400'}`}
              />
              <span>Book Consult</span>
              {matchedLensKey && activeTab !== 'booking' && (
                <span
                  className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_8px_rgba(52,211,153,0.9)] shrink-0"
                  aria-hidden="true"
                />
              )}
            </button>
          </div>

          {/* Tab Panels */}
          <div
            id="panel-hero-quiz"
            role="tabpanel"
            aria-labelledby="tab-hero-quiz"
            className={`relative z-10 ${activeTab === 'quiz' ? 'block' : 'hidden'}`}
          >
            <HeroLensQuiz onLockInLens={handleLockInLens} />
          </div>

          <div
            id="panel-hero-booking"
            role="tabpanel"
            aria-labelledby="tab-hero-booking"
            className={`relative z-10 ${activeTab === 'booking' ? 'block' : 'hidden'}`}
          >
            {(activeTab === 'booking' || hasOpenedBooking) && (
              <HeroConsultationForm
                embedded
                externalLensKey={matchedLensKey}
                externalQuizNote={quizSummaryNote}
                matchedAnswers={matchedAnswers}
                heading={
                  matchedLens ? `Request Your 1-on-1 ${matchedLens.shortName} Consult` : undefined
                }
                submitLabel={
                  matchedLens ? `Request My ${matchedLens.shortName} Consult` : undefined
                }
                onClearLens={() => {
                  setMatchedLens(null);
                  setMatchedLensKey(null);
                  setMatchedAnswers([]);
                  setQuizSummaryNote('');
                }}
              />
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
