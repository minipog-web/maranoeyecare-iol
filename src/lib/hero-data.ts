export type HeroOpticalLensKey = 'vivity' | 'panoptix' | 'puresee';

export interface HeroOpticalLens {
  key: HeroOpticalLensKey;
  name: string;
  shortName: string;
  category: string;
  chipLabel: string;
  clinicalNote: string;
  summary: string;
  src: string;
  alt: string;
  href: string;
  accentRgb: string;
  accentBadgeClass: string;
  accentBarClass: string;
  range: {
    distance: number;
    screen: number;
    reading: number;
  };
}

export const HERO_OPTICAL_LENSES: readonly HeroOpticalLens[] = [
  {
    key: 'vivity',
    name: 'Clareon® Vivity®',
    shortName: 'Vivity®',
    category: 'Ring-Free EDOF',
    chipLabel: 'Night Clarity',
    clinicalNote: 'Monofocal-like night clarity · <2% severe halos [2]',
    summary:
      'Smooth X-WAVE™ optics stretch focus from highway signs to laptops with minimal glare risk [2].',
    src: '/assets/images/vivity_iol_real.jpg',
    alt: 'Studio macro photograph of Clareon Vivity ring-free extended depth of focus intraocular lens',
    href: '/clareon-vivity',
    accentRgb: '197, 160, 89',
    accentBadgeClass: 'text-[#F6E6C4] bg-primary/15 border-primary/40',
    accentBarClass: 'from-[#C9A052] to-[#F6E2B3]',
    range: { distance: 100, screen: 100, reading: 72 },
  },
  {
    key: 'panoptix',
    name: 'Clareon® PanOptix® Pro',
    shortName: 'PanOptix® Pro',
    category: 'Full-Range Trifocal',
    chipLabel: 'Max Reading',
    clinicalNote: '94% light transmission · 99.2% would choose again [5]',
    summary:
      'Dedicated 16-inch reading peak plus screen and distance clarity for maximum freedom from glasses [1].',
    src: '/assets/images/panoptix_iol_real.jpg',
    alt: 'Studio macro photograph of Clareon PanOptix Pro trifocal intraocular lens',
    href: '/panoptix-pro',
    accentRgb: '167, 139, 250',
    accentBadgeClass: 'text-violet-200 bg-violet-500/15 border-violet-400/40',
    accentBarClass: 'from-violet-500 to-violet-300',
    range: { distance: 100, screen: 100, reading: 100 },
  },
  {
    key: 'puresee',
    name: 'TECNIS PureSee™',
    shortName: 'PureSee™',
    category: 'Pure Refractive EDOF',
    chipLabel: 'Peak Contrast',
    clinicalNote: 'Zero diffractive rings · Uncompromised low-light contrast [3]',
    summary:
      'Purely refractive ring-free optics engineered for razor-sharp dusk driving and crisp screen detail [3].',
    src: '/assets/images/puresee_iol_real.jpg',
    alt: 'Studio macro photograph of TECNIS PureSee purely refractive intraocular lens',
    href: '/tecnis-puresee',
    accentRgb: '56, 189, 248',
    accentBadgeClass: 'text-sky-200 bg-sky-500/15 border-sky-400/40',
    accentBarClass: 'from-sky-500 to-sky-300',
    range: { distance: 100, screen: 100, reading: 80 },
  },
] as const;

export const HERO_TRUST_METRICS = [
  {
    icon: 'CpuChipIcon',
    value: 'LENSAR ALLY® 3D Laser',
    label: '$0 extra on all premium lenses',
  },
  {
    icon: 'CheckBadgeIcon',
    value: '$0 Toric Astigmatism',
    label: 'Included on every premium lens',
  },
  {
    icon: 'TrophyIcon',
    value: '40,000+ Eye Surgeries',
    label: '15× NJ Top Doc · Cornea MD',
  },
  {
    icon: 'SparklesIcon',
    value: 'Permanent Acrylic Lens',
    label: 'Never forms cataracts again',
  },
] as const;

export const HERO_SURGEONS = [
  { src: '/assets/images/Marano-1777328574709.jpg', alt: 'Matthew Marano Jr., MD' },
  { src: '/assets/images/Raouf.jpg', alt: 'Sherief Raouf, MD' },
] as const;
