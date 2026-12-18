'use client';

import { useEffect, useState } from 'react';
import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { extractDialedPhone, trackEvent, trackPhoneClick } from '@/lib/gtag';
import { HERO_SURGEONS, HERO_TRANSPARENCY_ROWS, HERO_TRUST_METRICS } from '@/lib/hero-data';
import {
  getNjOfficeStatus,
  updateUrlHash,
  type NjOfficeStatus,
  type OfficeContext,
} from '@/lib/tracking-params';
import { renderFootnoteText, smoothScrollToElement } from '@/lib/ui';

export default function HeroAuthorityDock({ office }: { office: OfficeContext }) {
  const [officeStatus, setOfficeStatus] = useState<NjOfficeStatus>({
    isOpen: true,
    isSameDayCallback: false,
    badgeText: '',
    shortStatus: '',
  });

  useEffect(() => {
    setOfficeStatus(getNjOfficeStatus());
  }, []);
  const jumpToSection = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string,
    action: string,
    label: string
  ) => {
    e.preventDefault();
    smoothScrollToElement(id);
    updateUrlHash(id);
    trackEvent({ action, category: 'Engagement', label });
  };

  return (
    <div className="w-full max-w-2xl">
      {/* Unified 4-Pillar Laser-Engraved Pedigree Matrix */}
      <div className="hero-metric-matrix w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1px] rounded-[calc(1.125rem-1px)] overflow-hidden bg-white/[0.08]">
          {HERO_TRUST_METRICS.map((item) => (
            <div key={item.value} className="hero-metric-cell min-w-0 px-3.5 py-2.5 sm:py-3">
              <div className="flex items-start gap-2 mb-0.5">
                <Icon name={item.icon} size={15} className="text-primary shrink-0 mt-0.5" />
                <span className="text-[14.5px] sm:text-sm font-bold tracking-tight text-white leading-snug">
                  {item.value}
                </span>
              </div>
              <span className="block pl-[23px] text-[13px] sm:text-xs font-medium text-slate-200 leading-snug">
                {renderFootnoteText(item.label)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Cohesive Clinical Transparency Enclosure */}
      <div className="mt-3.5 rounded-2xl bg-[#0b0f19]/90 border border-white/[0.08] divide-y divide-white/[0.07] overflow-hidden">
        {HERO_TRANSPARENCY_ROWS.map((row) => (
          <a
            key={row.id}
            href={`#${row.id}`}
            onClick={(e) => jumpToSection(e, row.id, row.action, row.eventLabel)}
            className="min-h-[44px] px-3.5 py-3 flex items-center justify-between gap-3 group hover:bg-white/[0.03] transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-primary focus-visible:outline-none"
          >
            <span className="flex items-center gap-2.5 min-w-0 text-[13.5px] sm:text-[13px] leading-snug">
              <span
                className={`w-7 h-7 rounded-lg border flex items-center justify-center shrink-0 ${row.badgeClass}`}
              >
                <Icon name={row.icon} size={14} className={row.iconClass} />
              </span>
              <span className="text-slate-200 min-w-0">
                <strong className="text-white font-semibold">{row.title}</strong>{' '}
                {renderFootnoteText(row.body, { withoutLink: true })}
              </span>
            </span>
            <Icon
              name="ArrowRightIcon"
              size={14}
              className="text-primary shrink-0 transition-transform group-hover:translate-x-0.5"
            />
          </a>
        ))}
      </div>

      {/* Executive Surgeon Portrait Atelier & Concierge Call Bar */}
      <div className="mt-4 pt-4 border-t border-white/[0.08] flex flex-col sm:flex-row lg:flex-col xl:flex-row items-start sm:items-center lg:items-start xl:items-center justify-between gap-3.5">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex -space-x-2.5 shrink-0">
            {HERO_SURGEONS.map((s) => (
              <div
                key={s.alt}
                className="relative w-12 h-12 sm:w-[52px] sm:h-[52px] rounded-full overflow-hidden border border-primary/80 ring-2 ring-[#080a12] shadow-[0_0_18px_rgba(197,160,89,0.28)] bg-slate-900"
              >
                <AppImage
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="52px"
                  className="object-cover object-top"
                />
              </div>
            ))}
          </div>
          <div className="text-[13.5px] sm:text-xs leading-snug min-w-0">
            <p className="font-bold text-white">Matthew Marano Jr., MD &amp; Sherief Raouf, MD</p>
            <p className="text-slate-200/90 mt-0.5">
              Board-Certified · LENSAR ALLY® Femtosecond Laser
            </p>
          </div>
        </div>

        <a
          key={office.phoneHref}
          href={office.phoneHref}
          suppressHydrationWarning
          aria-label={`Call Marano Eye Care ${office.conciergeLabel} at ${office.phoneDisplay}`}
          onClick={(e) => {
            const dialed = extractDialedPhone(e.currentTarget, office.phoneDisplay);
            trackPhoneClick('Hero Secondary Call', dialed);
          }}
          className="hidden lg:inline-flex group relative overflow-hidden items-center gap-3 pl-2 pr-4 py-2 rounded-full bg-gradient-to-b from-[#171c2b]/95 via-[#101420]/95 to-[#0a0d15] hover:from-[#1d2437] hover:via-[#141a29] hover:to-[#0d111c] border border-white/[0.13] border-t-primary/50 hover:border-primary/70 shadow-[inset_0_1px_0_rgba(255,243,214,0.22),inset_0_-1px_0_rgba(0,0,0,0.6),0_10px_26px_-6px_rgba(0,0,0,0.68)] hover:shadow-[inset_0_1px_0_rgba(255,245,220,0.38),0_14px_32px_-6px_rgba(0,0,0,0.82),0_0_26px_rgba(197,160,89,0.2)] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] hover:-translate-y-[1px] active:translate-y-0 active:scale-[0.985] min-h-[52px] shrink-0 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#070910] focus-visible:outline-none"
        >
          <span
            aria-hidden="true"
            className="pointer-events-none absolute top-0 inset-x-5 h-[1px] bg-gradient-to-r from-transparent via-[#F6E6C4]/60 to-transparent"
          />
          <span className="relative flex items-center justify-center w-9 h-9 rounded-full shrink-0 bg-gradient-to-b from-[#262015] via-[#181510] to-[#0f0d0a] border border-primary/55 shadow-[inset_0_1px_0_rgba(255,238,195,0.32),0_3px_10px_rgba(0,0,0,0.55)] group-hover:from-[#f6dc99] group-hover:via-primary group-hover:to-[#ad7d24] group-hover:border-[#ffe8b3] transition-all duration-300 ease-[cubic-bezier(0.16,1,0.3,1)]">
            <Icon
              name="PhoneIcon"
              variant="solid"
              size={15}
              className="text-[#F6E6C4] group-hover:text-[#070910] transition-colors duration-300"
            />
          </span>
          <span className="flex flex-col items-start text-left leading-none">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.16em] text-[#F5E4C3] mb-1">
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  officeStatus.isOpen
                    ? 'bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.85)]'
                    : 'bg-primary shadow-[0_0_6px_rgba(197,160,89,0.85)]'
                }`}
                aria-hidden="true"
              />
              <span>{office.conciergeLabel}</span>
            </span>
            <strong className="text-sm sm:text-[15px] font-bold tracking-[0.025em] tabular-nums text-white group-hover:text-[#FFF8E7] transition-colors">
              <span suppressHydrationWarning>{office.phoneDisplay}</span>
            </strong>
          </span>
          <Icon
            name="ChevronRightIcon"
            size={14}
            className="text-primary/80 group-hover:text-[#F6E6C4] group-hover:translate-x-0.5 transition-all duration-300 shrink-0"
          />
        </a>
      </div>
    </div>
  );
}
