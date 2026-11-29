'use client';

import Icon from '@/components/ui/AppIcon';
import { trackEvent, trackPhoneClick } from '@/lib/gtag';
import type { OfficeContext } from '@/lib/tracking-params';
import { smoothScrollToElement } from '@/lib/ui';

export default function HeroMobileDock({ office }: { office: OfficeContext }) {
  const isTargetedCity = office.city === 'Livingston' || office.city === 'Denville';
  const primaryAction = isTargetedCity
    ? { tab: 'booking' as const, id: 'booking', label: `Book ${office.city} Evaluation` }
    : { tab: 'quiz' as const, id: 'hero-quiz', label: 'Find My Ideal Lens (60s Quiz)' };
  const altAction = isTargetedCity
    ? {
        tab: 'quiz' as const,
        id: 'hero-quiz',
        icon: 'SparklesIcon',
        phoneLabel: '60-Sec Lens Quiz',
        tabletLabel: 'Or Take 60-Second Lens Quiz',
        event: 'Mobile 60-Sec Lens Quiz',
      }
    : {
        tab: 'booking' as const,
        id: 'booking',
        icon: 'CalendarDaysIcon',
        phoneLabel: 'Book Evaluation',
        tabletLabel: 'Or Book 1-on-1 Evaluation Directly',
        event: 'Mobile Direct Book Evaluation',
      };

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
    <div className="w-full lg:hidden mb-6">
      <a
        href={`#${primaryAction.id}`}
        onClick={(e) =>
          handleMobileAction(
            e,
            primaryAction.tab,
            primaryAction.id,
            isTargetedCity ? primaryAction.label : 'Take 60-Second Lens Quiz'
          )
        }
        className="btn-premium-primary w-full rounded-full pl-6 pr-2.5 py-2.5 min-h-[54px] flex items-center justify-between gap-3 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-[#070910] focus-visible:outline-none"
      >
        <span className="text-[15px] sm:text-base font-extrabold tracking-tight text-left">
          {primaryAction.label}
        </span>
        <span
          className="w-9 h-9 rounded-full flex items-center justify-center shrink-0"
          aria-hidden="true"
        >
          <Icon name="ArrowDownIcon" size={17} />
        </span>
      </a>

      <div className="grid grid-cols-2 gap-2.5 mt-2.5 sm:hidden">
        <a
          href={`#${altAction.id}`}
          onClick={(e) => handleMobileAction(e, altAction.tab, altAction.id, altAction.event)}
          className="btn-premium-secondary rounded-full min-h-[48px] px-3.5 flex items-center justify-center gap-1.5 text-xs xs:text-[13px] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <Icon name={altAction.icon} size={14} className="text-[#F6E6C4] shrink-0" />
          <span>{altAction.phoneLabel}</span>
        </a>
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
          className="rounded-full min-h-[48px] px-3.5 bg-[#121622] hover:bg-[#191f30] border border-primary/45 text-white font-bold text-xs xs:text-[13px] tabular-nums flex items-center justify-center gap-1.5 transition-colors active:scale-[0.98] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
        >
          <Icon name="PhoneIcon" variant="solid" size={13} className="text-[#F6E6C4] shrink-0" />
          <span suppressHydrationWarning>{office.phoneDisplay}</span>
        </a>
      </div>

      <a
        href={`#${altAction.id}`}
        onClick={(e) =>
          handleMobileAction(
            e,
            altAction.tab,
            altAction.id,
            altAction.event.replace('Mobile', 'Tablet')
          )
        }
        className="hidden sm:flex mt-2.5 btn-premium-secondary w-full rounded-full min-h-[48px] px-5 items-center justify-center gap-2 text-sm touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
      >
        <Icon name={altAction.icon} size={15} className="text-[#F6E6C4] shrink-0" />
        <span>{altAction.tabletLabel}</span>
      </a>
    </div>
  );
}
