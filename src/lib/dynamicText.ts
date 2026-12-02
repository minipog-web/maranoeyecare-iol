export interface DynamicContent {
  badgeText: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroDesc: string;
  bookingHeadline: string;
  bookingUrgencyTitle: string;
  bookingUrgencyText: string;
  preselectedLens?: 'vivity' | 'panoptix' | 'puresee' | 'monofocal';
}

export const DEFAULT_CONTENT: DynamicContent = {
  badgeText: 'MARANO EYE CARE · LIVINGSTON, DENVILLE & NEWARK, NJ',
  heroTitleLine1: 'One Surgery. One Decision.',
  heroTitleLine2: 'A Lifetime of Effortless Vision.',
  heroDesc:
    'Your natural lens is replaced only once. Combining LENSAR ALLY® robotic laser precision with custom-matched optics, Matthew Marano Jr., MD and Sherief Raouf, MD restore crisp, confident vision—built for how you drive, read, and live.',
  bookingHeadline: 'Reclaim Clear Vision',
  bookingUrgencyTitle: 'Cataracts never clear on their own',
  bookingUrgencyText:
    'Delaying surgery hardens the lens and prolongs recovery. Meet 1-on-1 with your surgeon while laser removal is gentlest.',
};

interface KeywordMapping {
  pattern: RegExp;
  content: Partial<DynamicContent>;
}

const KEYWORD_MAPS: KeywordMapping[] = [
  {
    pattern: /vivity/i,
    content: {
      badgeText: 'Clareon® Vivity® Specialists • Livingston, Denville & Newark',
      heroTitleLine1: 'Clareon Vivity EDOF.',
      heroTitleLine2: 'Seamless Range. Confident Nights.',
      heroDesc:
        'See road signs, car dashboards, and computer screens effortlessly—with monofocal-like night clarity (<2% severe halos in FDA trials) [2] and $0 extra for Toric astigmatism correction.',
      bookingHeadline: 'Evaluate Clareon Vivity With Our Surgeons',
      bookingUrgencyTitle: 'Replaced Once in Your Lifetime',
      bookingUrgencyText:
        'Your cataract lens is permanent [4]. Discover whether non-diffractive Vivity optics fit your corneal anatomy and night-driving routine [2].',
      preselectedLens: 'vivity',
    },
  },
  {
    pattern: /panoptix/i,
    content: {
      badgeText: 'PanOptix® Pro Specialists • Livingston, Denville & Newark',
      heroTitleLine1: 'Clareon PanOptix Pro.',
      heroTitleLine2: 'Leave Reading Glasses Behind.',
      heroDesc:
        'Read texts, menus, laptops, and highway signs without hunting for readers [1]. Alcon’s 94%-light-utilization trifocal restores crisp clarity across near, screen, and far distances [5].',
      bookingHeadline: 'Evaluate PanOptix Pro With Our Surgeons',
      bookingUrgencyTitle: 'Replaced Once in Your Lifetime',
      bookingUrgencyText:
        'Restore full-range focus in one gentle 10-minute laser procedure—with custom Toric astigmatism correction included at $0 extra.',
      preselectedLens: 'panoptix',
    },
  },
  {
    pattern: /puresee/i,
    content: {
      badgeText: 'TECNIS PureSee™ Specialists • Livingston, Denville & Newark',
      heroTitleLine1: 'TECNIS PureSee IOL.',
      heroTitleLine2: 'Continuous Depth. Pure Contrast.',
      heroDesc:
        'Johnson & Johnson’s purely refractive EDOF lens delivers seamless vision from open highways to arm’s-length screens—with monofocal-like night clarity and no FDA contrast loss warning [3].',
      bookingHeadline: 'Evaluate TECNIS PureSee With Our Surgeons',
      bookingUrgencyTitle: 'Zero Diffractive Glare Rings',
      bookingUrgencyText:
        'PureSee shapes light across a smooth refractive surface—preserving dim-light contrast and minimal glare while reducing daily reliance on glasses [3].',
      preselectedLens: 'puresee',
    },
  },
  {
    pattern: /astigmatism|toric/i,
    content: {
      badgeText: 'Toric Astigmatism Specialists • Livingston, Denville & Newark',
      heroTitleLine1: 'Custom Toric Precision.',
      heroTitleLine2: 'Astigmatism Corrected at $0 Extra.',
      heroDesc:
        'Over 60% of cataract patients have corneal astigmatism [7]. While most clinics upcharge for Toric lenses, we include LENSAR ALLY® 3D laser alignment [7] and Toric correction with every premium IOL.',
      bookingHeadline: 'Schedule Your Astigmatism & Cataract Evaluation',
      bookingUrgencyTitle: 'Correct Both in One 10-Minute Step',
      bookingUrgencyText:
        'Cataract replacement is your single window to clear cloudy vision and neutralize corneal astigmatism simultaneously [4, 7].',
    },
  },
  {
    pattern: /doctor|surgeon|marano|raouf/i,
    content: {
      badgeText: 'NJ Top Eye Surgeons • Livingston, Denville & Newark',
      heroTitleLine1: 'Matthew Marano Jr., MD & Sherief Raouf, MD.',
      heroTitleLine2: '40,000+ Microsurgeries Performed.',
      heroDesc:
        'Your eyes are examined, mapped, and operated on personally by a 15× NJ Monthly Top Doctor or Cornea Fellowship subspecialist—never delegated to fellows or optometrists.',
      bookingHeadline: 'Reserve Your 1-on-1 Surgeon Evaluation',
      bookingUrgencyTitle: 'Direct Surgeon Candor',
      bookingUrgencyText:
        'We decline paid lens upgrades for ~20% of inquiries whenever a Medicare-covered monofocal lens is safer for your eyes.',
    },
  },
  {
    pattern: /cataract/i,
    content: {
      badgeText: 'Laser Cataract Specialists • Livingston, Denville & Newark',
      heroTitleLine1: '10-Minute Laser Cataract Care.',
      heroTitleLine2: 'Lifetime Visual Freedom.',
      heroDesc:
        'New glasses cannot clear a clouded natural lens—but one gentle, needle-free replacement cures cataracts permanently while restoring crisp distance, screen, and reading focus.',
      bookingHeadline: 'Schedule Your Cataract Evaluation',
      bookingUrgencyTitle: 'Cataracts never clear on their own',
      bookingUrgencyText:
        'Treating cataracts before they harden reduces laser energy and speeds recovery to 24–48 hours.',
    },
  },
];

/**
 * Resolves the dynamic page content based on incoming search parameters.
 */
export function getDynamicContent(
  searchParams: Record<string, string | string[] | undefined>
): DynamicContent {
  const keyword = searchParams.keyword || searchParams.utm_term || searchParams.utm_campaign || '';
  const searchStr = Array.isArray(keyword) ? keyword.join(' ') : keyword;

  if (!searchStr) {
    return DEFAULT_CONTENT;
  }

  const match = KEYWORD_MAPS.find((item) => item.pattern.test(searchStr));

  if (!match) {
    return DEFAULT_CONTENT;
  }

  return {
    ...DEFAULT_CONTENT,
    ...match.content,
  };
}
