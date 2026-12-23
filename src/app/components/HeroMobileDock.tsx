'use client';

import Icon from '@/components/ui/AppIcon';
import { extractDialedPhone, trackEvent, trackPhoneClick } from '@/lib/gtag';
import { updateUrlHash, type NjOfficeStatus, type OfficeContext } from '@/lib/tracking-params';
import { smoothScrollToElement } from '@/lib/ui';

export default function HeroMobileDock({
  office,
  officeStatus,
}: {
  office: OfficeContext;
  officeStatus: NjOfficeStatus;
}) {
  const handleMobileAction = (
    e: React.MouseEvent<HTMLAnchorElement>,
    tab: 'quiz' | 'booking',
    targetId: string,
    label: string
  ) => {
    e.preventDefault();
    window.dispatchEvent(new CustomEvent('hero-switch-tab', { detail: tab }));
    smoothScrollToElement(targetId);
    updateUrlHash(targetId);
    trackEvent({ action: 'hero_mobile_cta_click', category: 'Conversion', label });
  };

  return (
    <div className="w-full mb-2 sm:mb-4 lg:mb-6">
      {/* Desktop (lg+): Dual CTA row alongside right-column HeroInteractiveCard */}
      <div className="hidden lg:flex lg:flex-col xl:flex-row items-stretch xl:items-center gap-3">
        <a
          href="#hero-quiz"
          onClick={(e) => handleMobileAction(e, 'quiz', 'hero-quiz', 'Match My Ideal Lens')}
          className="btn-premium-primary rounded-full pl-5 sm:pl-6 pr-2.5 py-2.5 min-h-[52px] flex items-center justify-between gap-2.5 whitespace-normal text-left touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#070910] focus-visible:outline-none"
        >
          <span className="text-[15px] font-extrabold tracking-tight">
            Match My Ideal Lens (60s)
          </span>
          <span
            className="w-8 h-8 rounded-full flex items-center justify-center shrink-0"
            aria-hidden="true"
          >
            <Icon name="ArrowDownIcon" size={16} className="lg:-rotate-90 transition-transform" />
          </span>
        </a>

        <a
          href="#booking"
          onClick={(e) => handleMobileAction(e, 'booking', 'booking', 'Reserve Surgeon Evaluation')}
          className="btn-premium-secondary rounded-full min-h-[52px] px-4 sm:px-5 flex items-center justify-center gap-2 text-[15px] sm:text-sm font-bold whitespace-normal text-center touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <Icon name="CalendarDaysIcon" size={15} className="text-[#F6E6C4] shrink-0" />
          <span>Reserve Surgeon Evaluation</span>
        </a>
      </div>

      {/* Mobile & Tablet (< lg): Primary Consultation CTA + Call Button above the fold */}
      <div className="lg:hidden flex flex-col sm:flex-row gap-2.5">
        <a
          href="#booking"
          onClick={(e) =>
            handleMobileAction(e, 'booking', 'booking', 'Book Free Consultation (Mobile Hero)')
          }
          className="btn-premium-primary w-full sm:w-auto sm:inline-flex rounded-full min-h-[50px] px-5 text-[15px] font-extrabold flex items-center justify-center gap-2 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <Icon name="CalendarDaysIcon" size={16} className="text-black shrink-0" />
          <span>Book Cataract Consultation</span>
        </a>

        <a
          key={`mobile-cta-${office.phoneHref}`}
          href={office.phoneHref}
          suppressHydrationWarning
          aria-label={`Call Marano Eye Care ${office.conciergeLabel} at ${office.phoneDisplay}`}
          onClick={(e) => {
            const dialed = extractDialedPhone(e.currentTarget, office.phoneDisplay);
            trackPhoneClick('Hero Mobile Call', dialed);
          }}
          className="btn-premium-secondary w-full sm:w-auto sm:inline-flex rounded-full min-h-[48px] px-5 text-[14.5px] tabular-nums flex items-center justify-center gap-2.5 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <Icon name="PhoneIcon" variant="solid" size={15} className="text-[#F6E6C4] shrink-0" />
          <span suppressHydrationWarning>Call {office.phoneDisplay}</span>
          {officeStatus.shortStatus && (
            <span className="hidden xs:inline-flex items-center gap-1.5 text-[11px] font-semibold text-slate-200 border-l border-white/15 pl-2.5">
              <span
                className={`w-1.5 h-1.5 rounded-full shrink-0 ${
                  officeStatus.isOpen ? 'bg-emerald-400' : 'bg-primary'
                }`}
                aria-hidden="true"
              />
              <span>
                {officeStatus.isOpen
                  ? officeStatus.shortStatus.includes('8 AM')
                    ? 'Open 8–4 ET'
                    : 'Open 9–5 ET'
                  : officeStatus.isHoliday
                    ? 'Closed · Holiday'
                    : 'Mon–Thu 9–5 · Fri 8–4'}
              </span>
            </span>
          )}
        </a>
      </div>

      <p className="mt-2 sm:mt-2.5 text-[13px] sm:text-xs text-slate-200 leading-snug sm:leading-relaxed max-w-xl">
        <span className="block">Includes a complimentary 15-minute lens review.</span>
        <span className="block">Medicare covers core surgery &amp; exams at our NJ offices.</span>
      </p>
    </div>
  );
}
