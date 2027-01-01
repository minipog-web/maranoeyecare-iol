import React from 'react';
import Icon from '@/components/ui/AppIcon';

interface MedicalReviewBadgeProps {
  lastUpdated?: string;
  isoDate?: string;
  compact?: boolean;
  centered?: boolean;
}

export default function MedicalReviewBadge({
  lastUpdated = 'January 2027',
  isoDate = '2027-01-01',
  compact = false,
  centered = false,
}: MedicalReviewBadgeProps) {
  return (
    <div
      className={`inline-flex flex-col ${centered ? 'items-center text-center' : ''} ${
        compact ? 'gap-1 px-3.5 py-2.5 text-xs' : 'gap-1.5 px-4 py-3 text-xs sm:text-[13px]'
      } w-fit max-w-full rounded-2xl border border-white/[0.09] bg-[#0c101b]/95 text-slate-200 leading-relaxed shadow-[inset_0_1px_0_rgba(255,255,255,0.06)]`}
    >
      <div
        className={`flex flex-wrap items-center gap-x-2.5 gap-y-1 ${
          centered ? 'justify-center' : ''
        }`}
      >
        <span className="inline-flex items-center gap-1.5 font-bold text-primary uppercase tracking-[0.1em]">
          <Icon name="ShieldCheckIcon" size={15} className="text-primary shrink-0" />
          <span>Medically Reviewed</span>
        </span>
        <span className="hidden sm:inline text-white/25" aria-hidden="true">
          ·
        </span>
        <span>
          By{' '}
          <a
            href="https://www.maranoeyecare.com/provider/matthew-j-marano-jr-md"
            target="_blank"
            rel="noopener noreferrer"
            className="relative font-semibold text-white hover:text-primary underline decoration-primary/40 underline-offset-2 transition-colors rounded after:content-[''] after:absolute after:-inset-y-3 after:-inset-x-1 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            Matthew Marano Jr., MD
          </a>{' '}
          &amp;{' '}
          <a
            href="https://www.maranoeyecare.com/provider/sherief-raouf-md"
            target="_blank"
            rel="noopener noreferrer"
            className="relative font-semibold text-white hover:text-primary underline decoration-primary/40 underline-offset-2 transition-colors rounded after:content-[''] after:absolute after:-inset-y-3 after:-inset-x-1 focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
          >
            Sherief Raouf, MD
          </a>
        </span>
      </div>
      <span className="text-slate-300 font-medium whitespace-normal text-xs sm:text-[13px] tracking-normal">
        Board-Certified NJ Ophthalmologists · Updated <time dateTime={isoDate}>{lastUpdated}</time>
      </span>
    </div>
  );
}
