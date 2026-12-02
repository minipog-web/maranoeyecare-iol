export const HERO_TRUST_METRICS = [
  {
    icon: 'CpuChipIcon',
    value: 'LENSAR ALLY® Robotic Laser',
    label: '100% blade-free 3D micro-precision',
  },
  {
    icon: 'CheckBadgeIcon',
    value: '$0 Toric Astigmatism Upgrade',
    label: 'Included at no extra fee on premium IOLs',
  },
  {
    icon: 'TrophyIcon',
    value: '40,000+ Procedures Performed',
    label: '15× NJ Top Doc & Cornea Fellowship care',
  },
  {
    icon: 'SparklesIcon',
    value: 'Permanent Lifetime Clarity',
    label: 'Medical acrylic never clouds or ages',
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
    title: 'Medicare Covers Core Surgery',
    body: '· Upgrades from ~$170/mo (0% APR) & HSA/FSA',
  },
  {
    id: 'candidacy',
    action: 'hero_candidacy_pledge_click',
    eventLabel: 'Hero 20% Candor Pledge',
    icon: 'ShieldCheckIcon',
    badgeClass: 'bg-emerald-500/10 border-emerald-500/25',
    iconClass: 'text-emerald-400',
    title: '20% Surgeon Candor Pledge:',
    body: 'We advise standard lenses whenever safer for your eyes',
  },
] as const;

export const HERO_SURGEONS = [
  { src: '/assets/images/Marano-1777328574709.jpg', alt: 'Matthew Marano Jr., MD' },
  { src: '/assets/images/Raouf.jpg', alt: 'Sherief Raouf, MD' },
] as const;
