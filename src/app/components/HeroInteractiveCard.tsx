'use client';

import React, { useState, useEffect, useCallback } from 'react';
import dynamic from 'next/dynamic';
import Icon from '@/components/ui/AppIcon';
import HeroConsultationForm from '@/app/components/HeroConsultationForm';
import {
  formatQuizSummaryNote,
  parseSelectLensEventDetail,
  readStoredQuizSelection,
  type LensResult,
} from '@/lib/lens-quiz-data';
import { trackEvent } from '@/lib/gtag';
import { getOfficeContext, type OfficeContext } from '@/lib/tracking-params';
import { handleSpotlightMouseMove, smoothScrollToElement } from '@/lib/ui';

const HeroLensQuiz = dynamic(() => import('@/app/components/HeroLensQuiz'), {
  loading: () => (
    <div
      role="status"
      aria-live="polite"
      className="min-h-[360px] flex flex-col items-center justify-center text-center py-10"
    >
      <div className="w-8 h-8 rounded-full border-2 border-primary/25 border-t-primary animate-spin mb-3" />
      <p className="text-xs font-semibold text-slate-300">Loading 60-Second Lens Quiz...</p>
    </div>
  ),
});

type HeroView = 'booking' | 'quiz';

export default function HeroInteractiveCard() {
  const [activeTab, setActiveTab] = useState<HeroView>('booking');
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
    trackEvent({
      action: 'hero_card_tab_switch',
      category: 'Engagement',
      label: `${tab} (${source})`,
    });
  }, []);

  useEffect(() => {
    const syncOffice = () => {
      setOffice(getOfficeContext());
    };
    syncOffice();

    if (window.location.hash === '#hero-quiz' || window.location.hash === '#lens-quiz') {
      setActiveTab('quiz');
    }

    const handleHashChange = () => {
      if (window.location.hash === '#booking') {
        setActiveTab('booking');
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
          setMatchedLens(null);
          setActiveTab('booking');
        }
      }
    };

    const handleOpenTab = (e: Event) => {
      const tab = (e as CustomEvent).detail as HeroView;
      if (tab === 'quiz' || tab === 'booking') {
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

          {activeTab === 'booking' ? (
            <div id="panel-hero-booking" className="relative z-10">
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
            </div>
          ) : (
            <div id="panel-hero-quiz" className="relative z-10">
              <button
                type="button"
                onClick={() => switchTab('booking', 'back_to_form')}
                className="mb-3 inline-flex items-center gap-1.5 min-h-[44px] px-3 -ml-1 rounded-xl text-sm font-semibold text-[#F6E6C4] hover:text-primary hover:bg-white/[0.05] transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <Icon name="ArrowLeftIcon" size={15} className="shrink-0" />
                <span>Back to Consultation Form</span>
              </button>

              <HeroLensQuiz onLockInLens={handleLockInLens} />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
