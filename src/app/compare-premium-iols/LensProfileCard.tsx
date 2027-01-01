'use client';

import React from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { renderFootnoteText } from '@/lib/ui';
import type { LensDetailProfile, LensKey } from './compareData';

interface LensProfileCardProps {
  profile: LensDetailProfile;
  onJumpToLens: (lensKey: LensKey) => void;
  onSelectLensForConsult: (lensKey: LensKey) => void;
}

export default function LensProfileCard({
  profile,
  onJumpToLens,
  onSelectLensForConsult,
}: LensProfileCardProps) {
  return (
    <article id={`lens-${profile.lensKey}`} className="scroll-mt-24 atelier-vitrine">
      <div
        className={`atelier-vitrine-core p-5 sm:p-7 lg:p-8 overflow-hidden ${profile.accentBorder}`}
      >
        <div className="specular-top-light" aria-hidden="true" />
        {/* Top Band: Studio Image & Identity + Technology Foundation & Unique Properties */}
        <div className="grid lg:grid-cols-12 gap-6 lg:gap-8 items-start">
          {/* Left Identity Column */}
          <div className="lg:col-span-4 flex flex-col">
            <div className="relative aspect-square w-full max-w-[260px] lg:max-w-none mx-auto rounded-2xl overflow-hidden bg-[#07090d] border border-white/10 mb-5">
              <AppImage
                src={profile.imageSrc}
                alt={profile.imageAlt}
                fill
                sizes="(max-width: 1024px) 260px, 340px"
                className="object-cover"
              />
              <span
                className={`absolute top-3 left-3 z-10 px-2.5 py-1 rounded-full border text-xs font-mono font-bold uppercase tracking-wider bg-[#07090d]/92 ${profile.accentBadge}`}
              >
                {profile.opticalBadge}
              </span>
            </div>

            <span
              className={`inline-flex w-fit items-center text-xs font-mono font-bold uppercase tracking-wider px-2.5 py-1 rounded-full border mb-3 ${profile.accentBadge}`}
            >
              {profile.persona}
            </span>

            <h3 className="font-display text-2xl sm:text-[1.75rem] font-semibold text-white leading-tight">
              {profile.lensName}
            </h3>
            <p className={`text-xs font-semibold mt-1 mb-2.5 ${profile.accentText}`}>
              {profile.manufacturer} · {profile.lensType}
            </p>
            <p className="text-sm text-slate-200 leading-relaxed mb-4">
              {renderFootnoteText(profile.summary)}
            </p>

            <div className="py-2.5 px-3 rounded-xl bg-white/[0.03] border border-white/[0.08] text-xs font-mono text-slate-200 leading-snug mb-5">
              {profile.keyMetric}
            </div>

            <div className="flex flex-col sm:flex-row lg:flex-col gap-2.5 mt-auto">
              <Link
                href={profile.href}
                className="btn-premium-secondary inline-flex items-center justify-center gap-2 w-full px-5 py-2.5 rounded-full text-sm font-bold text-white text-center min-h-[48px] transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <span>{profile.ctaLabel}</span>
                <Icon name="ArrowRightIcon" size={14} className={profile.accentText} />
              </Link>
              <button
                type="button"
                onClick={() => onSelectLensForConsult(profile.lensKey)}
                className="btn-premium-primary group inline-flex items-center justify-between gap-2 w-full px-2 py-2 rounded-full text-sm font-extrabold text-black min-h-[48px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
              >
                <span className="w-8 h-8 shrink-0" aria-hidden="true" />
                <span className="flex-1 text-center">Evaluate This Lens</span>
                <span className="w-8 h-8 rounded-full flex items-center justify-center shrink-0">
                  <Icon
                    name="ArrowRightIcon"
                    size={14}
                    className="text-black transition-transform group-hover:translate-x-0.5"
                  />
                </span>
              </button>
            </div>
          </div>

          {/* Right Technology & Unique Properties Column */}
          <div className="lg:col-span-8 flex flex-col gap-5">
            {/* Technology Foundation Card */}
            <div
              className={`rounded-2xl border border-white/[0.09] p-5 sm:p-6 ${profile.accentSoftBg}`}
            >
              <div className="flex items-center gap-2.5 mb-2">
                <span className="w-8 h-8 rounded-lg bg-[#07090d]/80 border border-white/10 flex items-center justify-center shrink-0">
                  <Icon name="CpuChipIcon" size={17} className={profile.accentText} />
                </span>
                <p
                  className={`text-xs font-mono font-bold uppercase tracking-[0.12em] ${profile.accentText}`}
                >
                  Technology Foundation
                </p>
              </div>
              <h4 className="font-display text-lg sm:text-xl font-semibold text-white leading-snug mb-4">
                {profile.technologyName}
              </h4>

              <div className="grid sm:grid-cols-2 gap-3 mb-4">
                <div className="rounded-xl bg-[#07090d]/80 border border-white/[0.08] p-3.5">
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200 mb-1">
                    Light Efficiency
                  </p>
                  <p className="text-sm text-white font-medium leading-relaxed">
                    {renderFootnoteText(profile.lightEfficiency)}
                  </p>
                </div>
                <div className="rounded-xl bg-[#07090d]/80 border border-white/[0.08] p-3.5">
                  <p className="text-xs font-mono font-bold uppercase tracking-wider text-slate-200 mb-1">
                    Biomaterial &amp; Platform
                  </p>
                  <p className="text-sm text-white font-medium leading-relaxed">
                    {renderFootnoteText(profile.platformMaterial)}
                  </p>
                </div>
              </div>

              <p className="text-sm text-slate-200 leading-relaxed">
                {renderFootnoteText(profile.technologyExplanation)}
              </p>
            </div>

            {/* Unique Properties Block */}
            <div className="rounded-2xl bg-white/[0.02] border border-white/[0.08] p-5 sm:p-6">
              <div className="flex items-center gap-2.5 mb-4">
                <span className="w-8 h-8 rounded-lg bg-white/[0.05] border border-white/10 flex items-center justify-center shrink-0">
                  <Icon name="SparklesIcon" size={17} className={profile.accentText} />
                </span>
                <h4 className="text-sm sm:text-base font-bold text-white tracking-tight">
                  What Makes It Unique
                </h4>
              </div>

              <ul className="grid sm:grid-cols-2 gap-3.5">
                {profile.uniqueProperties.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
                  >
                    <span
                      className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"
                      aria-hidden="true"
                    />
                    <span>{renderFootnoteText(item)}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Middle Band: Strengths vs. Weaknesses & Trade-Offs */}
        <div className="grid md:grid-cols-2 gap-5 mt-5">
          {/* Strengths Panel */}
          <div className="rounded-2xl bg-emerald-500/[0.04] border border-emerald-500/25 p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Icon name="CheckCircleIcon" size={20} className="text-emerald-400 shrink-0" />
              <h4 className="text-base font-bold text-white">Strengths</h4>
            </div>
            <ul className="space-y-3.5">
              {profile.strengths.map((item) => (
                <li
                  key={item.lead}
                  className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-white font-semibold">{item.lead}:</strong>{' '}
                    {renderFootnoteText(item.detail)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Weaknesses & Trade-Offs Panel */}
          <div className="rounded-2xl bg-amber-500/[0.04] border border-amber-500/25 p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Icon name="ExclamationTriangleIcon" size={20} className="text-amber-400 shrink-0" />
              <h4 className="text-base font-bold text-white">Weaknesses &amp; Trade-Offs</h4>
            </div>
            <ul className="space-y-3.5">
              {profile.weaknesses.map((item) => (
                <li
                  key={item.lead}
                  className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-white font-semibold">{item.lead}:</strong>{' '}
                    {renderFootnoteText(item.detail)}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Band: Ideal Candidate vs. Who Should Consider a Different Alternative */}
        <div className="grid md:grid-cols-2 gap-5 mt-5">
          {/* Ideal Candidate Panel */}
          <div className="rounded-2xl bg-white/[0.03] border border-white/10 p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Icon name="CheckBadgeIcon" size={20} className={`shrink-0 ${profile.accentText}`} />
              <h4 className="text-base font-bold text-white">Ideal Candidate</h4>
            </div>
            <ul className="space-y-3.5">
              {profile.idealCandidates.map((item) => (
                <li
                  key={item.lead}
                  className="flex items-start gap-2.5 text-sm text-slate-200 leading-relaxed"
                >
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-primary mt-2 shrink-0"
                    aria-hidden="true"
                  />
                  <span>
                    <strong className="text-white font-semibold">{item.lead}:</strong>{' '}
                    {renderFootnoteText(item.detail)}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          {/* Consider Alternatives Panel */}
          <div className="rounded-2xl bg-[#07090d] border border-white/10 p-5 sm:p-6">
            <div className="flex items-center gap-2.5 mb-4">
              <Icon name="ArrowPathIcon" size={20} className="text-slate-300 shrink-0" />
              <h4 className="text-base font-bold text-white">
                Who Should Consider a Different Alternative
              </h4>
            </div>
            <ul className="space-y-3">
              {profile.considerAlternatives.map((alt) => (
                <li
                  key={alt.scenario}
                  className="rounded-xl bg-white/[0.025] border border-white/[0.08] p-3.5"
                >
                  <p className="text-sm font-semibold text-white leading-snug mb-1.5">
                    {alt.scenario}
                  </p>
                  <p className="text-xs sm:text-[13px] text-slate-300 leading-relaxed mb-2.5">
                    {renderFootnoteText(alt.reason)}
                  </p>
                  <button
                    type="button"
                    onClick={() => onJumpToLens(alt.recommendedLensKey)}
                    className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-white/[0.05] hover:bg-white/[0.1] border border-white/15 hover:border-primary/50 text-xs font-bold text-[#F5E4C3] min-h-[44px] transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                  >
                    <span>Consider {alt.recommendedLensName}</span>
                    <Icon name="ArrowRightIcon" size={13} className="text-primary shrink-0" />
                  </button>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </article>
  );
}
