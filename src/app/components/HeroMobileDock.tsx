'use client';

import Icon from '@/components/ui/AppIcon';
import { trackEvent, trackPhoneClick } from '@/lib/gtag';
import type { OfficeContext } from '@/lib/tracking-params';
import { smoothScrollToElement } from '@/lib/ui';

export default function HeroMobileDock({ office }: { office: OfficeContext }) {
  const handleMobileAction = (
    e: React.MouseEvent<HTMLAnchorElement>,
    tab: 'quiz' | 'booking',
    targetId: string,
    label: string
  ) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('hero-switch-tab', { detail: tab }));
    smoothScrollToElement(targetId);
    window.history.pushState(null, '', `#${targetId}`);
    trackEvent({ action: 'hero_mobile_cta_click', category: 'Conversion', label });
  };

  return (
    <div className="w-full mb-6">
      <div className="flex flex-col sm:flex-row lg:flex-col xl:flex-row items-stretch sm:items-center lg:items-stretch xl:items-center gap-3">
        <a
          href="#hero-quiz"
          onClick={(e) => handleMobileAction(e, 'quiz', 'hero-quiz', 'Find Your Ideal Lens')}
          className="btn-premium-primary rounded-full pl-6 pr-2.5 py-2.5 min-h-[52px] flex items-center justify-between gap-3 whitespace-nowrap touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#070910] focus-visible:outline-none"
        >
          <span className="text-[15px] font-extrabold tracking-tight">Find Your Ideal Lens</span>
          <span
            className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <Icon name="ArrowDownIcon" size={16} className="lg:-rotate-90 transition-transform" />
          </span>
        </a>

        <a
          href="#booking"
          onClick={(e) =>
            handleMobileAction(e, 'booking', 'booking', 'Schedule Your Lens Screening')
          }
          className="btn-premium-secondary rounded-full min-h-[52px] px-5 flex items-center justify-center gap-2 text-[15px] sm:text-sm font-bold whitespace-normal text-center touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <Icon name="CalendarDaysIcon" size={15} className="text-[#F6E6C4] shrink-0" />
          <span>Schedule Your Lens Screening</span>
        </a>
      </div>

      <p className="mt-2.5 text-[14px] sm:text-xs text-slate-200 leading-relaxed max-w-xl">
        Complimentary 15-minute IOL education &amp; candidacy screening. Comprehensive medical
        cataract evaluations are billed to insurance.
      </p>

      <div className="mt-2.5 sm:hidden">
        <a
          key={`mobile-cta-${office.phoneHref}`}
          href={office.phoneHref}
          suppressHydrationWarning
          aria-label={`Call Marano Eye Care at ${office.phoneDisplay}`}
          onClick={(e) => {
            const rawHref = e.currentTarget.getAttribute('href') || office.phoneHref;
            const dialed = rawHref.replace(/^tel:/i, '').trim() || office.phoneDisplay;
            trackPhoneClick(
              'Hero Mobile Call',
              dialed === office.phoneHref.replace(/^tel:/i, '') ? office.phoneDisplay : dialed
            );
          }}
          className="w-full rounded-full min-h-[50px] px-4 bg-[#121622] hover:bg-[#191f30] border border-primary/45 text-white font-bold text-[15px] tabular-nums flex items-center justify-center gap-2 transition-colors active:scale-[0.98] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <Icon name="PhoneIcon" variant="solid" size={15} className="text-[#F6E6C4] shrink-0" />
          <span suppressHydrationWarning>Call {office.phoneDisplay}</span>
        </a>
      </div>
    </div>
  );
}
