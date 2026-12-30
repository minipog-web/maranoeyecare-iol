'use client';

import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { HERO_SURGEONS, HERO_TRUST_METRICS } from '@/lib/hero-data';
import { renderFootnoteText } from '@/lib/ui';

export default function HeroAuthorityDock() {
  return (
    <div className="w-full max-w-2xl">
      {/* Unified 4-Pillar Laser-Engraved Pedigree Matrix */}
      <div className="hero-metric-matrix w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-[1px] rounded-[calc(1.125rem-1px)] overflow-hidden bg-white/[0.08]">
          {HERO_TRUST_METRICS.map((item) => (
            <div key={item.value} className="hero-metric-cell min-w-0 px-3.5 py-2.5 sm:py-3">
              <div className="flex items-start gap-2 mb-0.5">
                <Icon name={item.icon} size={15} className="text-primary shrink-0 mt-0.5" />
                <span className="text-[14.5px] sm:text-[15px] font-bold tracking-tight text-white leading-snug">
                  {item.value}
                </span>
              </div>
              <span className="block pl-[23px] text-[13px] sm:text-[13.5px] font-medium text-slate-200 leading-snug">
                {renderFootnoteText(item.label)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Calm Non-Interactive Clinical Candor Note */}
      <div className="mt-3.5 pt-3.5 border-t border-white/[0.08] flex items-start gap-2.5 text-sm text-slate-200 leading-snug">
        <Icon name="ShieldCheckIcon" size={16} className="text-emerald-400 shrink-0 mt-0.5" />
        <p>
          <strong className="text-white font-semibold">Surgeon Candor Pledge:</strong> We recommend
          Medicare-covered standard lenses whenever safer for your eyes.
        </p>
      </div>

      {/* Executive Surgeon Portrait Atelier (Desktop — mobile surfaces portraits above the fold in HeroSection) */}
      <div className="hidden lg:flex mt-4 pt-4 border-t border-white/[0.08] items-center gap-3 min-w-0">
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
        <div className="text-sm leading-snug min-w-0">
          <p className="font-bold text-white">Matthew Marano Jr., MD &amp; Sherief Raouf, MD</p>
          <p className="text-[13px] text-slate-200/90 mt-0.5">
            Board-Certified · LENSAR ALLY® Femtosecond Laser
          </p>
        </div>
      </div>
    </div>
  );
}
