import React from 'react';
import Icon from '@/components/ui/AppIcon';

const AFFILIATIONS = [
  {
    id: 'nj-top-doc',
    name: 'NJ Monthly Top Doctor',
    badge: '15 Consecutive Years',
    icon: 'TrophyIcon',
  },
  {
    id: 'aao',
    name: 'AAO Fellow',
    badge: 'American Academy of Ophthalmology',
    icon: 'EyeIcon',
  },
  {
    id: 'ascrs',
    name: 'ASCRS Member',
    badge: 'Cataract & Refractive Society',
    icon: 'SparklesIcon',
  },
  {
    id: 'abo',
    name: 'ABO Certified',
    badge: 'American Board of Ophthalmology',
    icon: 'ShieldCheckIcon',
  },
  {
    id: 'castle-connolly',
    name: 'Castle Connolly',
    badge: 'Top Doctor 2024–2026',
    icon: 'StarIcon',
  },
];

export default function CertificationLogos() {
  return (
    <aside
      aria-label="Clinical affiliations and board certifications"
      className="border-y border-primary/20 bg-section-certifications py-6 sm:py-8 overflow-hidden relative shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
    >
      {/* Engraved plaque directional sheen */}
      <div
        className="absolute inset-0 bg-gradient-to-r from-transparent via-primary/[0.04] to-transparent pointer-events-none"
        aria-hidden="true"
      />

      <div className="max-w-[88rem] mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="flex flex-col items-center text-center gap-4 sm:gap-5">
          {/* Label Header */}
          <div className="flex items-center justify-center gap-2 flex-wrap">
            <span className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.2em] text-primary">
              <span
                className="inline-flex rounded-full h-1.5 w-1.5 bg-primary"
                aria-hidden="true"
              />
              Clinical Affiliations &amp; Board Certifications
            </span>
          </div>

          {/* Badges Row */}
          <div className="flex flex-wrap lg:flex-nowrap items-stretch justify-center gap-2.5 xl:gap-3 w-full">
            {AFFILIATIONS.map((item) => (
              <div
                key={item.id}
                className="flex items-center text-left rounded-xl px-3 py-2.5 bg-gradient-to-b from-white/[0.05] via-[#0e1322]/90 to-[#0a0d18]/95 border border-white/[0.09] shadow-sm lg:flex-1 lg:min-w-0"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <div className="flex items-center justify-center w-8 h-8 xl:w-9 xl:h-9 rounded-lg bg-gradient-to-br from-primary/20 via-primary/5 to-white/[0.02] border border-primary/30 text-primary shrink-0">
                    <Icon name={item.icon} size={16} className="text-primary" />
                  </div>

                  <div className="min-w-0">
                    <div className="flex items-center gap-1">
                      <p className="text-[13px] xl:text-sm font-bold tracking-normal text-foreground leading-snug">
                        {item.name}
                      </p>
                      <Icon name="CheckBadgeIcon" size={13} className="text-primary shrink-0" />
                    </div>
                    <p className="text-xs text-slate-200 mt-0.5 font-medium leading-snug">
                      {item.badge}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Supporting Copy */}
          <p className="text-sm text-slate-200 leading-relaxed max-w-2xl mx-auto">
            Verified credentials across New Jersey hospital leadership and national ophthalmic
            societies.
          </p>
        </div>
      </div>
    </aside>
  );
}
