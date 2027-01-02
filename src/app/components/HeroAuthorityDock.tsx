'use client';

import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import { HERO_SURGEONS, HERO_TRUST_METRICS } from '@/lib/hero-data';
import { renderFootnoteText } from '@/lib/ui';

export default function HeroAuthorityDock() {
  return (
    <div className="w-full">
      {/* Unified Full-Width 4-Pillar Laser-Engraved Pedigree Rail */}
      <div className="hero-metric-matrix w-full">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-[1px] rounded-[calc(1.125rem-1px)] overflow-hidden bg-white/[0.08]">
          {HERO_TRUST_METRICS.map((item) => (
            <div
              key={item.value}
              className="hero-metric-cell min-w-0 px-3.5 py-3 lg:px-3.5 xl:px-4 xl:py-3.5 flex flex-col items-center justify-center text-center"
            >
              <div className="flex items-center justify-center gap-2 mb-0.5 min-w-0 max-w-full">
                <Icon name={item.icon} size={16} className="text-primary shrink-0" />
                <span className="text-[14.5px] lg:text-[14px] xl:text-[15px] font-bold tracking-tight text-white leading-snug xs:whitespace-nowrap">
                  {item.value}
                </span>
              </div>
              <span className="block text-[13.5px] lg:text-[13px] xl:text-[13.5px] font-medium text-slate-100 leading-snug xs:whitespace-nowrap">
                {renderFootnoteText(item.label)}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Executive Signature & Surgeon Candor Strip */}
      <div className="mt-3.5 pt-3.5 border-t border-white/[0.08] flex flex-col xl:flex-row xl:items-center xl:justify-between gap-2.5 xl:gap-4">
        {/* Desktop Surgeon Portrait Signature (Mobile surfaces portraits above the fold in HeroSection) */}
        <div className="hidden lg:flex items-center gap-2.5 shrink-0">
          <div className="flex -space-x-2 shrink-0">
            {HERO_SURGEONS.map((s) => (
              <div
                key={s.alt}
                className="relative w-10 h-10 rounded-full overflow-hidden border border-primary/80 ring-2 ring-[#080a12] shadow-[0_0_16px_rgba(197,160,89,0.25)] bg-slate-900"
              >
                <AppImage
                  src={s.src}
                  alt={s.alt}
                  fill
                  sizes="40px"
                  className="object-cover object-top"
                />
              </div>
            ))}
          </div>
          <div className="leading-snug">
            <p className="text-[14px] font-bold text-white whitespace-nowrap">
              Matthew Marano Jr., MD &amp; Sherief Raouf, MD
            </p>
            <p className="text-[12.5px] text-slate-100 mt-0.5 whitespace-nowrap">
              Board-Certified Surgeons · Zero Delegation · LENSAR ALLY® Laser
            </p>
          </div>
        </div>

        {/* Calm Non-Interactive Clinical Candor Note */}
        <div className="flex items-start lg:items-center gap-2 text-[13.5px] lg:text-[13px] text-slate-100 leading-snug">
          <Icon
            name="ShieldCheckIcon"
            size={16}
            className="text-emerald-400 shrink-0 mt-0.5 lg:mt-0"
          />
          <p className="lg:whitespace-nowrap">
            <strong className="text-white font-semibold">Surgeon Candor Pledge:</strong> We
            recommend Medicare-covered standard lenses whenever safer for your eyes.
          </p>
        </div>
      </div>
    </div>
  );
}
