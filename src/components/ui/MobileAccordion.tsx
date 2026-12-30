'use client';

import React, { useState } from 'react';
import Icon from '@/components/ui/AppIcon';

interface MobileAccordionProps {
  label: string;
  badge?: string;
  children: React.ReactNode;
  className?: string;
}

/**
 * Keeps full content always visible on md:+ (desktop/tablet) while letting 65+ mobile visitors
 * expand verbose secondary breakdowns on demand. Content remains in the SSR DOM for SEO.
 */
export default function MobileAccordion({
  label,
  badge,
  children,
  className = '',
}: MobileAccordionProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className={className}>
      <button
        type="button"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        className="md:hidden w-full min-h-[52px] px-4 py-3 rounded-2xl bg-white/[0.04] hover:bg-white/[0.07] border border-primary/35 flex items-center justify-between gap-3 text-left transition-colors touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
        <span className="min-w-0 flex-1">
          <span className="block text-[14px] font-bold text-white leading-snug">{label}</span>
          {badge && (
            <span className="block text-[13px] font-medium text-[#F6E6C4] mt-0.5">{badge}</span>
          )}
        </span>
        <span
          className={`w-8 h-8 rounded-full bg-primary/15 border border-primary/40 flex items-center justify-center shrink-0 transition-transform duration-200 ${
            open ? 'rotate-180' : ''
          }`}
          aria-hidden="true"
        >
          <Icon name="ChevronDownIcon" size={16} className="text-primary" />
        </span>
      </button>

      <div className={open ? 'block mt-4 md:mt-0' : 'hidden md:block'}>{children}</div>
    </div>
  );
}
