'use client';

import React from 'react';
import Icon from '@/components/ui/AppIcon';
import { renderFootnoteText } from '@/lib/ui';

/**
 * Clinical decision callout explaining how surgeons differentiate between
 * Clareon Vivity and TECNIS PureSee when comparison metrics appear similar.
 */
export default function VivityPureSeeCallout() {
  return (
    <div className="mt-8 atelier-vitrine">
      <div className="atelier-vitrine-core p-6 sm:p-8 overflow-hidden">
        <div className="specular-top-light" aria-hidden="true" />
        <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">
          <div className="w-11 h-11 rounded-2xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 text-primary">
            <Icon name="ScaleIcon" size={22} />
          </div>
          <div className="space-y-4 flex-1">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.16em] text-primary mb-1">
                Clinical Decision Guide
              </p>
              <h3 className="font-display text-lg sm:text-xl font-semibold text-foreground tracking-tight">
                How Our Surgeons Choose Between Vivity and PureSee
              </h3>
            </div>
            <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed font-normal">
              On paper, Vivity and PureSee share nearly identical distance, screen, and night-glare
              scores. In the exam room, Dr. Marano and Dr. Raouf match your corneal anatomy to the
              distinct strength of each optic:
            </p>
            <div className="grid sm:grid-cols-2 gap-4 pt-1">
              <div className="relative rounded-2xl bg-gradient-to-b from-[#0d1422] to-[#080b13] border border-[#00a3ff]/25 p-4 sm:p-5 overflow-hidden">
                <div
                  className="absolute top-0 inset-x-6 h-[1px] bg-gradient-to-r from-transparent via-[#38bdf8]/50 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="text-xs font-bold uppercase tracking-[0.12em] text-[#7dd3fc] mb-2">
                  TECNIS PureSee™
                </div>
                <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed font-normal">
                  {renderFootnoteText(
                    'Crafted from Abbe 55 low-dispersion acrylic (engineered to reduce color fringing and preserve crisp dim-light contrast), PureSee is the only FDA-approved EDOF lens in our lineup with no FDA contrast sensitivity loss warning [3].'
                  )}
                </p>
              </div>
              <div className="relative rounded-2xl bg-gradient-to-b from-[#16130d] to-[#0b0a08] border border-primary/30 p-4 sm:p-5 overflow-hidden">
                <div
                  className="absolute top-0 inset-x-6 h-[1px] bg-gradient-to-r from-transparent via-primary/60 to-transparent pointer-events-none"
                  aria-hidden="true"
                />
                <div className="text-xs font-bold uppercase tracking-[0.12em] text-primary mb-2">
                  Clareon® Vivity®
                </div>
                <p className="text-sm sm:text-[15px] text-slate-200 leading-relaxed font-normal">
                  {renderFootnoteText(
                    'Backed by a 6-year real-world US track record [2] on Alcon’s 0.0-glistening Clareon® platform (permanently clear material that resists micro-clouding over decades) [6]. Ideal when proven predictability and forgiving optics matter most.'
                  )}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
