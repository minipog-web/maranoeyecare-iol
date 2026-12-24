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
    <div className="mt-8 rounded-[2rem] border border-white/10 bg-[#07090d] shadow-2xl p-6 sm:p-8">
      <div className="flex flex-col sm:flex-row sm:items-start gap-4 sm:gap-5">
        <div className="w-11 h-11 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center shrink-0 text-primary">
          <Icon name="ScaleIcon" size={22} />
        </div>
        <div className="space-y-4 flex-1">
          <div>
            <p className="text-xs font-mono font-semibold uppercase tracking-[0.14em] text-muted-foreground mb-1">
              Clinical Decision Guide
            </p>
            <h3 className="text-lg sm:text-xl font-semibold text-foreground tracking-tight">
              How Our Surgeons Choose Between Vivity and PureSee
            </h3>
          </div>
          <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed font-normal">
            On paper, Vivity and PureSee share nearly identical distance, screen, and night-glare
            scores. In the exam room, Dr. Marano and Dr. Raouf match your corneal anatomy to the
            distinct strength of each optic:
          </p>
          <div className="grid sm:grid-cols-2 gap-4 pt-1">
            <div className="rounded-2xl bg-white/[0.02] border border-[#00a3ff]/20 p-4 sm:p-5">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-[#7dd3fc] mb-2">
                TECNIS PureSee™
              </div>
              <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed font-normal">
                {renderFootnoteText(
                  'Crafted from Abbe 55 low-dispersion acrylic (engineered to reduce color fringing and preserve crisp dim-light contrast), PureSee is the only FDA-approved EDOF lens in our lineup with no FDA contrast sensitivity loss warning [3].'
                )}
              </p>
            </div>
            <div className="rounded-2xl bg-white/[0.02] border border-primary/20 p-4 sm:p-5">
              <div className="text-xs font-mono font-bold uppercase tracking-wider text-primary mb-2">
                Clareon® Vivity®
              </div>
              <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed font-normal">
                {renderFootnoteText(
                  'Backed by a 6-year real-world US track record [2] on Alcon’s 0.0-glistening Clareon® platform (permanently clear material that resists micro-clouding over decades) [6]. Ideal when proven predictability and forgiving optics matter most.'
                )}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
