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
      {/* Desktop (lg+): Calm secondary anchor so HeroInteractiveCard owns primary conversion focus */}
      <div className="hidden lg:flex items-center gap-4">
        <a
          href="#vision"
          onClick={(e) => {
            e.preventDefault();
            smoothScrollToElement('vision');
            updateUrlHash('vision');
            trackEvent({
              action: 'hero_desktop_secondary_click',
              category: 'Engagement',
              label: 'Explore Vision Simulator',
            });
          }}
          className="btn-premium-secondary rounded-full min-h-[48px] px-5 inline-flex items-center justify-center gap-2 text-sm font-bold whitespace-nowrap touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <Icon name="EyeIcon" size={16} className="text-[#F6E6C4] shrink-0" />
          <span>Explore Vision Simulator</span>
          <Icon name="ArrowDownIcon" size={14} className="text-primary shrink-0" />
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
          <span>Reserve Evaluation</span>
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
          className="btn-premium-secondary w-full sm:w-auto sm:inline-flex rounded-full min-h-[48px] px-5 text-[15px] tabular-nums flex items-center justify-center gap-2.5 whitespace-nowrap touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <Icon name="PhoneIcon" variant="solid" size={15} className="text-[#F6E6C4] shrink-0" />
          <span suppressHydrationWarning>Call {office.phoneDisplay}</span>
          {officeStatus.isOpen && (
            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-300 border-l border-white/15 pl-2.5">
              <span
                className="w-1.5 h-1.5 rounded-full bg-emerald-400 shrink-0"
                aria-hidden="true"
              />
              <span>Open</span>
            </span>
          )}
        </a>
      </div>

      <p className="mt-2.5 text-[13.5px] sm:text-sm text-slate-200 leading-relaxed max-w-xl">
        <span className="block">Includes a complimentary 15-minute lens review.</span>
        <span className="block">
          Medicare covers core surgery &amp; exams.
          {officeStatus.shortStatus ? (
            <span className="lg:hidden text-slate-300">
              {' '}
              Hours:{' '}
              {officeStatus.isHoliday ? 'Closed today (Holiday).' : 'Mon–Thu 9–5, Fri 8–4 ET.'}
            </span>
          ) : null}
        </span>
      </p>
    </div>
  );
}
