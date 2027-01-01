'use client';

import React from 'react';
import { trackEvent } from '@/lib/gtag';
import type { LensPageConfig } from '@/lib/lens-pages-data';
import { smoothScrollToElement } from '@/lib/ui';

interface LensJumpNavProps {
  config: LensPageConfig;
}

export default function LensJumpNav({ config }: LensJumpNavProps) {
  const items = [
    { id: config.physics.sectionId, label: 'Optical Physics' },
    { id: 'scorecard', label: 'Visual Scorecard' },
    { id: 'simulator', label: 'Day & Night Vision' },
    { id: 'benefits-risks', label: 'Benefits & Risks' },
    { id: 'comparison', label: '3-Way Comparison' },
    { id: 'candidates', label: 'Candidacy' },
    { id: 'pricing-laser', label: 'Pricing & Laser' },
    { id: 'specs-logistics', label: 'Specs & Recovery' },
    { id: 'reviews', label: 'Patient Stories' },
    { id: 'faq', label: 'FAQ' },
  ];

  const handleJump = (targetId: string, label: string) => {
    trackEvent({
      action: 'lens_jump_nav_click',
      category: 'Lens Guide',
      label: `${config.analyticsKey}:${label}`,
    });
    smoothScrollToElement(targetId);
  };

  return (
    <div className="w-full bg-[#090b12] border-b border-white/[0.07]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <nav
          aria-label="On this page"
          className="flex items-center gap-2 overflow-x-auto scrollbar-none py-2.5 sm:py-3"
        >
          <span className="hidden lg:inline-block text-[11px] font-bold uppercase tracking-[0.16em] text-slate-300 pr-2 shrink-0">
            Jump to:
          </span>
          {items.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleJump(item.id, item.label)}
              className={`min-h-[44px] px-3.5 py-2 rounded-full text-xs sm:text-[13px] font-semibold whitespace-nowrap text-slate-100 bg-white/[0.035] border border-white/[0.1] hover:border-primary/50 hover:text-primary hover:bg-primary/[0.08] transition-colors shrink-0 touch-manipulation focus-visible:ring-2 focus-visible:outline-none ${config.theme.focusRingClass}`}
            >
              {item.label}
            </button>
          ))}
        </nav>
      </div>
    </div>
  );
}
