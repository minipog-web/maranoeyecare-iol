'use client';

import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import {
  HERO_LENS_RESULTS,
  HERO_QUIZ_QUESTIONS,
  saveQuizLensSelection,
  type LensResult,
  type QuizOption,
} from '@/lib/lens-quiz-data';
import { CONVERSION_EVENTS, trackEvent, trackQuizStart, trackQuizComplete } from '@/lib/gtag';
import { renderFootnoteText } from '@/lib/ui';

interface HeroLensQuizProps {
  onLockInLens: (lens: LensResult, answers: string[]) => void;
}

const STUDIO_LENS_SHOWCASE = [
  {
    name: 'Vivity®',
    tag: 'Night Clarity',
    src: '/assets/images/vivity_iol_real.jpg',
    alt: 'Clareon Vivity extended depth of focus lens',
  },
  {
    name: 'PanOptix® Pro',
    tag: 'Near-to-Far',
    src: '/assets/images/panoptix_iol_real.jpg',
    alt: 'Clareon PanOptix Pro trifocal lens',
  },
  {
    name: 'PureSee™',
    tag: 'Peak Contrast',
    src: '/assets/images/puresee_iol_real.jpg',
    alt: 'TECNIS PureSee refractive EDOF lens',
  },
];

export default function HeroLensQuiz({ onLockInLens }: HeroLensQuizProps) {
  const [currentId, setCurrentId] = useState<string>('q1');
  const [history, setHistory] = useState<string[]>([]);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<LensResult | null>(null);
  const [calculating, setCalculating] = useState(false);
  const calcTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const questionHeadingRef = useRef<HTMLHeadingElement>(null);
  const resultHeadingRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    return () => {
      if (calcTimerRef.current) clearTimeout(calcTimerRef.current);
    };
  }, []);

  const currentQuestion = HERO_QUIZ_QUESTIONS[currentId];
  const stepNumber = Math.min(history.length + 1, 3);
  const progressPercent = result
    ? 100
    : calculating
      ? 92
      : Math.min(Math.round(((history.length + 0.5) / 3) * 100), 85);

  const handleSelect = (option: QuizOption) => {
    if (calculating) return;

    if (history.length === 0) {
      trackQuizStart();
      trackEvent({
        action: 'hero_quiz_start',
        category: 'Engagement',
        label: option.shortLabel,
      });
      void import('@/app/components/HeroConsultationForm');
    } else {
      trackEvent({
        action: 'hero_quiz_step',
        category: 'Engagement',
        label: `Step ${history.length + 1}: ${option.shortLabel}`,
        customParams: {
          quiz_step: history.length + 1,
          question_id: currentId,
        },
      });
    }

    const nextAnswers = [...answers, option.shortLabel];
    setAnswers(nextAnswers);

    if (option.next.startsWith('result:')) {
      const lensKey = option.next.replace('result:', '') as LensResult['key'];
      const matched = HERO_LENS_RESULTS[lensKey];
      setCalculating(true);

      if (calcTimerRef.current) clearTimeout(calcTimerRef.current);
      calcTimerRef.current = setTimeout(() => {
        calcTimerRef.current = null;
        setCalculating(false);
        setResult(matched);
        trackQuizComplete(matched.name, matched.key);
        saveQuizLensSelection(matched, nextAnswers);
        requestAnimationFrame(() => {
          resultHeadingRef.current?.focus({ preventScroll: true });
        });
      }, 320);
    } else {
      setHistory((prev) => [...prev, currentId]);
      setCurrentId(option.next);
      requestAnimationFrame(() => {
        questionHeadingRef.current?.focus({ preventScroll: true });
      });
    }
  };

  const handleBack = () => {
    if (history.length === 0) return;
    const prevId = history[history.length - 1];
    setHistory((prev) => prev.slice(0, -1));
    setAnswers((prev) => prev.slice(0, -1));
    setCurrentId(prevId);
    requestAnimationFrame(() => {
      questionHeadingRef.current?.focus({ preventScroll: true });
    });
  };

  const handleRestart = () => {
    if (calcTimerRef.current) {
      clearTimeout(calcTimerRef.current);
      calcTimerRef.current = null;
    }
    setCurrentId('q1');
    setHistory([]);
    setAnswers([]);
    setResult(null);
    setCalculating(false);
    requestAnimationFrame(() => {
      questionHeadingRef.current?.focus({ preventScroll: true });
    });
  };

  if (calculating) {
    return (
      <div
        role="status"
        aria-live="polite"
        className="py-12 flex flex-col items-center justify-center text-center"
      >
        <div className="w-12 h-12 rounded-full border-2 border-primary/25 border-t-primary animate-spin mb-4 shadow-[0_0_24px_rgba(197,160,89,0.35)]" />
        <p className="font-display text-lg font-semibold text-white">
          Matching Your Optical Profile...
        </p>
        <p className="text-sm text-slate-200 mt-1">
          Comparing Vivity, PanOptix Pro &amp; TECNIS PureSee
        </p>
      </div>
    );
  }

  if (result) {
    return (
      <div className="space-y-4">
        {/* Match Header */}
        <div className="flex items-center justify-between gap-2">
          <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300 bg-emerald-500/15 border border-emerald-500/35 px-3 py-1 rounded-full">
            <Icon name="CheckBadgeIcon" size={14} className="text-emerald-400 shrink-0" />
            <span>Your Personalized Match</span>
          </span>
          <button
            type="button"
            onClick={handleRestart}
            className="text-xs font-semibold text-slate-200 hover:text-primary transition-colors min-h-[44px] px-3 rounded-lg touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            Retake Quiz
          </button>
        </div>

        {/* Matched Lens Visual Card */}
        <div className="rounded-2xl bg-gradient-to-b from-white/[0.06] to-white/[0.02] border border-primary/40 p-4 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)]">
          <div className="flex items-center gap-3.5 mb-3">
            <div className="relative w-24 h-24 sm:w-28 sm:h-28 rounded-2xl overflow-hidden border border-primary/50 shrink-0 bg-[#07090f] shadow-[0_8px_24px_rgba(0,0,0,0.55),0_0_20px_rgba(197,160,89,0.16)]">
              <AppImage
                src={result.src}
                alt={result.alt}
                fill
                sizes="(max-width: 640px) 128px, 160px"
                className="object-cover scale-[1.08] brightness-[1.1] contrast-[1.05]"
              />
            </div>
            <div className="min-w-0">
              <span className="inline-block text-xs font-bold uppercase tracking-[0.1em] text-[#F5E4C3] mb-0.5">
                {result.badge}
              </span>
              <h2
                ref={resultHeadingRef}
                tabIndex={-1}
                className="font-display text-xl font-semibold text-white leading-tight focus:outline-none"
              >
                {result.name}
              </h2>
              <p className="text-sm text-slate-200 leading-relaxed mt-0.5">
                {renderFootnoteText(result.tagline)}
              </p>
            </div>
          </div>

          <ul className="space-y-1.5 pt-3 border-t border-white/10">
            {result.highlights.map((item) => (
              <li
                key={item}
                className="flex items-start gap-2 text-sm text-slate-100 leading-relaxed"
              >
                <Icon name="CheckCircleIcon" size={15} className="text-primary shrink-0 mt-1" />
                <span>{renderFootnoteText(item)}</span>
              </li>
            ))}
          </ul>

          {/* Co-Created Lifestyle Priorities Summary (Commitment & Consistency) */}
          {answers.length > 0 && (
            <div className="mt-3 pt-2.5 border-t border-white/[0.08]">
              <p className="text-xs font-bold uppercase tracking-[0.08em] text-slate-200 mb-1.5">
                Matched to Your Stated Goals:
              </p>
              <div className="flex flex-wrap gap-1.5">
                {answers.map((ans) => (
                  <span
                    key={ans}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/[0.05] border border-white/10 text-xs font-medium text-[#F5E4C3]"
                  >
                    <Icon name="CheckIcon" size={11} className="text-primary shrink-0" />
                    <span>{ans}</span>
                  </span>
                ))}
              </div>
            </div>
          )}

          {/* Asymmetric Value & Medicare Inclusion Strip */}
          {result.key !== 'monofocal' && (
            <div className="mt-3 flex flex-wrap items-center gap-1.5">
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-full">
                $0 LENSAR ALLY® Laser Included
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-bold text-emerald-300 bg-emerald-500/10 border border-emerald-500/25 px-2.5 py-1 rounded-full">
                $0 Toric Astigmatism Included
              </span>
              <span className="inline-flex items-center gap-1 text-xs font-semibold text-slate-200 bg-white/[0.04] border border-white/10 px-2.5 py-1 rounded-full">
                Medicare Covers Core Surgery
              </span>
            </div>
          )}
        </div>

        {/* Personalized One-Click CTA (Pre-populates matched lens & quiz context) */}
        <div className="space-y-2 pt-0.5">
          <button
            type="button"
            onClick={() => {
              saveQuizLensSelection(result, answers);
              trackEvent({
                action: CONVERSION_EVENTS.QUIZ_SCHEDULE_NOW_CLICK,
                category: 'Conversion',
                label: `Quiz Result CTA: ${result.name}`,
                customParams: {
                  recommended_lens_key: result.key,
                  recommended_lens_name: result.name,
                },
              });
              onLockInLens(result, answers);
            }}
            className="btn-premium-primary w-full rounded-full px-2 py-2 min-h-[54px] flex items-center justify-between gap-2 text-sm sm:text-base font-extrabold leading-snug whitespace-normal touch-manipulation group focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0e17] focus-visible:outline-none"
          >
            <span className="w-9 h-9 shrink-0" aria-hidden="true" />
            <span className="flex-1 text-center">Request a 1-on-1 {result.shortName} Consult</span>
            <span
              className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
              aria-hidden="true"
            >
              <Icon
                name="ArrowRightIcon"
                size={17}
                className="transition-transform group-hover:translate-x-0.5"
              />
            </span>
          </button>
          <p className="text-center text-xs sm:text-[13px] text-slate-200 font-medium leading-relaxed">
            Your {result.shortName} match pre-fills automatically—no need to re-type.
          </p>
        </div>

        <div className="flex items-center justify-between text-xs pt-0.5">
          <span className="text-slate-200">1-on-1 surgeon biometry · HIPAA Protected</span>
          <Link
            href={result.href}
            className="text-primary hover:underline font-semibold inline-flex items-center gap-1 min-h-[44px] px-2 rounded-lg touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            <span>Clinical Guide</span>
            <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* 3-Lens Studio Macro Triptych on Step 1 */}
      {history.length === 0 && (
        <div
          role="group"
          className="grid grid-cols-3 gap-1.5 xs:gap-2 mb-3 sm:mb-4 p-1.5 xs:p-2 rounded-2xl bg-[#080b13]/95 border border-white/[0.09]"
          aria-label="Featured FDA-approved intraocular lenses"
        >
          {STUDIO_LENS_SHOWCASE.map((lens) => (
            <div
              key={lens.name}
              className="flex flex-col items-center p-1 xs:p-1.5 sm:p-2 rounded-xl bg-white/[0.03] border border-white/[0.07] text-center min-w-0"
            >
              <div className="relative w-full aspect-[4/3] sm:aspect-square rounded-xl overflow-hidden border border-primary/40 shadow-[0_6px_18px_rgba(0,0,0,0.55),0_0_16px_rgba(197,160,89,0.14)] bg-[#07090f] mb-1 xs:mb-1.5 sm:mb-2">
                <AppImage
                  src={lens.src}
                  alt={lens.alt}
                  fill
                  loading="eager"
                  sizes="(max-width: 640px) 104px, 136px"
                  className="object-cover scale-[1.08] brightness-[1.12] contrast-[1.06]"
                />
              </div>
              <div className="min-w-0 w-full px-0.5">
                <p className="text-xs sm:text-[13px] font-bold text-white leading-tight break-words">
                  {lens.name}
                </p>
                <p className="text-xs text-[#F6E6C4] font-semibold leading-tight mt-0.5 break-words">
                  {lens.tag}
                </p>
              </div>
            </div>
          ))}
        </div>
      )}

      {/* Header + Step Progress */}
      <div className="flex items-center justify-between gap-2 mb-2.5">
        <div className="flex items-center gap-2">
          {history.length > 0 && (
            <button
              type="button"
              onClick={handleBack}
              aria-label="Previous question"
              className="min-w-[44px] min-h-[44px] rounded-xl bg-white/[0.06] border border-white/15 flex items-center justify-center text-slate-200 hover:border-primary/60 hover:text-primary active:scale-95 transition-[transform,border-color,color] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              <Icon name="ArrowLeftIcon" size={14} />
            </button>
          )}
          <span className="text-xs font-bold uppercase tracking-[0.1em] text-[#F5E4C3]">
            Step {stepNumber} of 3 · Lens Assessment
          </span>
        </div>
        <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#F5E4C3]/95 bg-primary/[0.10] border border-primary/25 px-2.5 py-0.5 rounded-full whitespace-nowrap">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" aria-hidden="true" />
          Instant Match
        </span>
      </div>

      {/* Refined Champagne Progress Bar */}
      <div
        role="progressbar"
        aria-valuenow={progressPercent}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Lens assessment progress"
        className="w-full h-1.5 rounded-full bg-[#090c14] border border-white/[0.06] overflow-hidden mb-3 sm:mb-4"
      >
        <div
          className="h-full w-full bg-gradient-to-r from-[#C9A052] via-[#E5C585] to-[#F6E2B3] rounded-full origin-left transition-transform duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
          style={{ transform: `scaleX(${progressPercent / 100})` }}
        />
      </div>

      {/* Question Prompt */}
      <h2
        ref={questionHeadingRef}
        tabIndex={-1}
        className="font-display text-[1.2rem] sm:text-[1.28rem] font-semibold text-white leading-snug mb-1 focus:outline-none"
      >
        {currentQuestion.shortText}
      </h2>
      {currentQuestion.subtext && (
        <p className="text-sm text-slate-200 mb-3 sm:mb-4 leading-relaxed">
          {currentQuestion.subtext}
        </p>
      )}

      {/* Bespoke Clinical Option Cards */}
      <div className="space-y-2 sm:space-y-2.5">
        {currentQuestion.options.map((option) => (
          <button
            key={option.shortLabel}
            type="button"
            onClick={() => handleSelect(option)}
            className="relative w-full text-left px-3.5 py-3 rounded-2xl bg-gradient-to-b from-[#1b2235] to-[#131827] hover:from-[#222b42] hover:to-[#171e30] border border-white/[0.11] hover:border-primary/60 active:border-primary/60 active:scale-[0.985] [-webkit-tap-highlight-color:transparent] transition-[transform,background-color,border-color,box-shadow] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] group flex items-center gap-3.5 min-h-[58px] touch-manipulation hover:-translate-y-[1px] shadow-[inset_0_1px_0_rgba(255,255,255,0.07),0_6px_16px_rgba(0,0,0,0.32)] hover:shadow-[inset_0_1px_0_rgba(255,240,205,0.16),0_10px_24px_rgba(0,0,0,0.45)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none overflow-hidden"
          >
            {/* Left gold accent bar on hover */}
            <span
              className="absolute left-0 inset-y-2.5 w-[3px] rounded-r-full bg-primary opacity-0 group-hover:opacity-100 transition-opacity"
              aria-hidden="true"
            />
            <span
              className="w-10 h-10 rounded-xl bg-[#0e121d] border border-primary/35 group-hover:border-primary/70 flex items-center justify-center shrink-0 transition-colors shadow-[inset_0_1px_0_rgba(255,240,200,0.14)]"
              aria-hidden="true"
            >
              <Icon
                name={option.icon}
                size={18}
                className="text-[#F5E4C3] group-hover:text-primary transition-colors"
              />
            </span>
            <span className="min-w-0 flex-1">
              <span className="block text-[15px] font-bold text-white group-hover:text-[#F6E6C4] leading-snug">
                {option.shortLabel}
              </span>
              {option.sublabel && (
                <span className="block text-sm text-slate-200 leading-snug mt-0.5">
                  {renderFootnoteText(option.sublabel, { withoutLink: true })}
                </span>
              )}
            </span>
            <span
              className="w-7 h-7 rounded-full bg-white/[0.04] group-hover:bg-primary border border-white/[0.1] group-hover:border-primary text-slate-300 group-hover:text-[#050608] flex items-center justify-center shrink-0 transition-colors duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]"
              aria-hidden="true"
            >
              <Icon
                name="ChevronRightIcon"
                size={14}
                className="group-hover:translate-x-0.5 transition-transform"
              />
            </span>
          </button>
        ))}
      </div>

      {/* Micro-Reassurance Footer */}
      <p className="text-center text-xs sm:text-[13px] text-slate-200 font-medium leading-relaxed pt-4 whitespace-normal">
        Instant match in under 60 seconds · No email or phone required to view
      </p>
    </div>
  );
}
