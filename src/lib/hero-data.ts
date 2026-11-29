export const HERO_TRUST_METRICS = [
  { icon: 'TrophyIcon', value: '15×', label: 'NJ Top Doctor' },
  { icon: 'CheckBadgeIcon', value: '40,000+', label: 'Surgeries' },
  { icon: 'StarIcon', value: '4.9★', label: '650+ Reviews' },
  { icon: 'ShieldCheckIcon', value: 'Medicare', label: '& Major Plans' },
] as const;

export const HERO_TRANSPARENCY_ROWS = [
  {
    id: 'financing',
    action: 'hero_financing_click',
    eventLabel: 'Hero Medicare & 0% APR Financing Link',
    icon: 'CreditCardIcon',
    badgeClass: 'bg-primary/10 border-primary/30',
    iconClass: 'text-primary',
    title: '0% APR (~$170/mo) & HSA/FSA',
    body: '· Medicare covers core surgery',
  },
  {
    id: 'candidacy',
    action: 'hero_candidacy_pledge_click',
    eventLabel: 'Hero 20% Candor Pledge',
    icon: 'ShieldCheckIcon',
    badgeClass: 'bg-emerald-500/10 border-emerald-500/25',
    iconClass: 'text-emerald-400',
    title: 'Surgeon Candor Pledge:',
    body: '~20% advised to keep standard Medicare lenses when safer',
  },
] as const;

export const HERO_SURGEONS = [
  { src: '/assets/images/Marano-1777328574709.jpg', alt: 'Dr. Matthew Marano Jr., MD' },
  { src: '/assets/images/Raouf.jpg', alt: 'Dr. Sherief Raouf, MD' },
] as const;
