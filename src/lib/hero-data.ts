export const HERO_TRUST_METRICS = [
  {
    icon: 'CpuChipIcon',
    value: 'LENSAR ALLY® Laser Precision',
    label: 'Custom, blade-free mapping',
  },
  {
    icon: 'CheckBadgeIcon',
    value: 'Toric Astigmatism Included',
    label: 'No extra upgrade fee at Marano Eye Care',
  },
  {
    icon: 'TrophyIcon',
    value: '35+ Years of Surgical Excellence',
    label: 'Board-certified Northern NJ specialists',
  },
  {
    icon: 'SparklesIcon',
    value: 'Lifetime Clarity',
    label: 'Engineered to never cloud or require replacement',
  },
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
  { src: '/assets/images/Marano-1777328574709.jpg', alt: 'Matthew Marano Jr., MD' },
  { src: '/assets/images/Raouf.jpg', alt: 'Sherief Raouf, MD' },
] as const;
