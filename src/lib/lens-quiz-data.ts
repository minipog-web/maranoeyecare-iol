export interface QuizOption {
  label: string;
  shortLabel: string;
  sublabel?: string;
  icon: string;
  next: string; // question id or 'result:LENS_KEY'
}

export interface QuizQuestion {
  id: string;
  text: string;
  shortText: string;
  subtext?: string;
  options: QuizOption[];
}

export interface LensResult {
  key: 'vivity' | 'panoptix' | 'puresee' | 'monofocal';
  name: string;
  shortName: string;
  formLabel: string;
  tagline: string;
  highlights: string[];
  badge: string;
  src: string;
  alt: string;
  href: string;
}

export const PRESELECT_LENS_KEY = 'preselect-lens';
export const PRESELECT_QUIZ_ANSWERS_KEY = 'preselect-quiz-answers';
export const PRESELECT_QUIZ_NOTE_KEY = 'preselect-quiz-note';

export interface SelectLensEventDetail {
  lensKey: string;
  answers?: string[];
  quizNote?: string;
}

export function formatQuizSummaryNote(lens: LensResult, answers: string[]): string {
  return `Lens Quiz Match: ${lens.name}${answers.length ? ` (${answers.join(' → ')})` : ''}`;
}

export function saveQuizLensSelection(
  lens: LensResult,
  answers: string[]
): { lensKey: LensResult['key']; answers: string[]; quizNote: string } {
  const quizNote = formatQuizSummaryNote(lens, answers);
  if (typeof window !== 'undefined') {
    try {
      sessionStorage.setItem(PRESELECT_LENS_KEY, lens.key);
      sessionStorage.setItem(PRESELECT_QUIZ_ANSWERS_KEY, JSON.stringify(answers));
      sessionStorage.setItem(PRESELECT_QUIZ_NOTE_KEY, quizNote);
    } catch {
      // ignore storage errors
    }
    window.dispatchEvent(
      new CustomEvent<SelectLensEventDetail>('select-lens', {
        detail: { lensKey: lens.key, answers, quizNote },
      })
    );
  }
  return { lensKey: lens.key, answers, quizNote };
}

export function readStoredQuizSelection(): {
  lensKey: string | null;
  answers: string[];
  quizNote: string;
} {
  if (typeof window === 'undefined') {
    return { lensKey: null, answers: [], quizNote: '' };
  }
  try {
    const lensKey = sessionStorage.getItem(PRESELECT_LENS_KEY);
    const rawAnswers = sessionStorage.getItem(PRESELECT_QUIZ_ANSWERS_KEY);
    const quizNote = sessionStorage.getItem(PRESELECT_QUIZ_NOTE_KEY) || '';
    let answers: string[] = [];
    if (rawAnswers) {
      const parsed: unknown = JSON.parse(rawAnswers);
      if (Array.isArray(parsed)) {
        answers = parsed.filter((item): item is string => typeof item === 'string');
      }
    }
    return { lensKey, answers, quizNote };
  } catch {
    return { lensKey: null, answers: [], quizNote: '' };
  }
}

export function clearStoredQuizSelection(): void {
  if (typeof window === 'undefined') return;
  try {
    sessionStorage.removeItem(PRESELECT_LENS_KEY);
    sessionStorage.removeItem(PRESELECT_QUIZ_ANSWERS_KEY);
    sessionStorage.removeItem(PRESELECT_QUIZ_NOTE_KEY);
  } catch {
    // ignore storage errors
  }
}

export function parseSelectLensEventDetail(detail: unknown): {
  lensKey: string | null;
  answers?: string[];
  quizNote?: string;
} {
  if (typeof detail === 'string') {
    return { lensKey: detail };
  }
  if (detail && typeof detail === 'object') {
    const candidate = detail as SelectLensEventDetail;
    const lensKey = typeof candidate.lensKey === 'string' ? candidate.lensKey : null;
    const answers = Array.isArray(candidate.answers)
      ? candidate.answers.filter((item): item is string => typeof item === 'string')
      : undefined;
    const quizNote = typeof candidate.quizNote === 'string' ? candidate.quizNote : undefined;
    return { lensKey, answers, quizNote };
  }
  return { lensKey: null };
}

export const HERO_LENS_RESULTS: Record<LensResult['key'], LensResult> = {
  vivity: {
    key: 'vivity',
    name: 'Clareon® Vivity®',
    shortName: 'Vivity®',
    formLabel: 'Clareon Vivity (EDOF)',
    tagline: 'Ring-Free Extended-Depth Lens · Optimal night clarity [2]',
    highlights: [
      'Seamless focus from open road to dashboard & laptop [2]',
      'Smooth, ring-free design (<2% severe halos in FDA trials) [2]',
      '6-year US track record on permanently clear Clareon® acrylic [2, 6]',
    ],
    badge: 'Most Popular',
    src: '/assets/images/vivity_iol_real.jpg',
    alt: 'Clareon Vivity extended depth of focus intraocular lens',
    href: '/clareon-vivity',
  },
  panoptix: {
    key: 'panoptix',
    name: 'Clareon® PanOptix® Pro',
    shortName: 'PanOptix® Pro',
    formLabel: 'PanOptix Pro (Trifocal)',
    tagline: 'Full-Range Trifocal · Maximum freedom from readers [1]',
    highlights: [
      'Crisp near (16 in), screen (24 in) & distance vision [1]',
      'Read books, menus, labels & texts without glasses [1]',
      '94% light utilization · 99.2% would choose again [5]',
    ],
    badge: 'Max Reading Freedom',
    src: '/assets/images/panoptix_iol_real.jpg',
    alt: 'Clareon PanOptix Pro trifocal intraocular lens',
    href: '/panoptix-pro',
  },
  puresee: {
    key: 'puresee',
    name: 'TECNIS PureSee™',
    shortName: 'PureSee™',
    formLabel: 'TECNIS PureSee (Refractive EDOF)',
    tagline: 'Ring-Free Refractive Lens · Uncompromised low-light contrast [3]',
    highlights: [
      'Continuous distance, screen & everyday phone clarity [3]',
      'Zero diffractive rings for crisp, low-glare night driving [3]',
      'Uncompromised Contrast Sensitivity (no FDA contrast loss warning) [3]',
    ],
    badge: 'Latest Refractive EDOF',
    src: '/assets/images/puresee_iol_real.jpg',
    alt: 'TECNIS PureSee purely refractive extended depth of focus lens',
    href: '/tecnis-puresee',
  },
  monofocal: {
    key: 'monofocal',
    name: 'Standard Monofocal',
    shortName: 'Monofocal',
    formLabel: 'Standard Monofocal',
    tagline: 'Medicare-Covered · Dependable single-distance clarity [4, 8]',
    highlights: [
      'Covered by Medicare Part B & commercial medical plans [8]',
      'Crisp distance vision with decades-proven safety [4]',
      'Glasses worn daily for dashboards, laptops & reading [4]',
    ],
    badge: 'Medicare Covered',
    src: '/assets/images/monofocal_iol_real.jpg',
    alt: 'Standard Monofocal single-focus intraocular lens',
    href: '/cataract-education',
  },
};

export const HERO_QUIZ_QUESTIONS: Record<string, QuizQuestion> = {
  q1: {
    id: 'q1',
    text: 'What matters most for your vision after cataract surgery?',
    shortText: 'What matters most for your vision after surgery?',
    subtext: '2–3 quick questions to match your routine with the right FDA-approved lens.',
    options: [
      {
        label: 'Leave reading glasses behind across near, screen & far distances',
        shortLabel: 'Leave reading glasses behind for good',
        sublabel: 'Read texts, books, menus & screens unaided',
        icon: 'BookOpenIcon',
        next: 'q_reading_priority',
      },
      {
        label: 'Effortless distance & computer vision for an active lifestyle',
        shortLabel: 'Effortless distance & screen clarity',
        sublabel: 'Golf, laptops, cooking & driving with minimal glare',
        icon: 'SunIcon',
        next: 'q_active_routine',
      },
      {
        label: 'Exceptional night driving clarity with minimal glare',
        shortLabel: 'Crisp, confident night driving',
        sublabel: 'Monofocal-like night clarity against oncoming headlights',
        icon: 'MoonIcon',
        next: 'q_night_priority',
      },
      {
        label: 'Standard distance clarity covered by Medicare / insurance',
        shortLabel: 'Basic distance covered by Medicare',
        sublabel: 'Single-focus lens; readers used for screens & print [4, 8]',
        icon: 'ShieldCheckIcon',
        next: 'result:monofocal',
      },
    ],
  },
  q_reading_priority: {
    id: 'q_reading_priority',
    text: 'How important is reading tiny print without readers?',
    shortText: 'How important is reading tiny print without glasses?',
    subtext: 'Think medication labels, dimmed restaurant menus, and novels in bed.',
    options: [
      {
        label: 'Essential: I want maximum freedom from reading glasses',
        shortLabel: 'Essential: maximum reading freedom',
        sublabel: 'Trifocal focus from 16 in to distance (91.6% spectacle independence*) [1]',
        icon: 'DevicePhoneMobileIcon',
        next: 'result:panoptix',
      },
      {
        label: 'Important, but frequent night highway driving comes first',
        shortLabel: 'Important, but night driving comes first',
        sublabel: 'Compare full trifocal near vs. ring-free night clarity',
        icon: 'MoonIcon',
        next: 'q_night_tradeoff',
      },
    ],
  },
  q_night_tradeoff: {
    id: 'q_night_tradeoff',
    text: 'After dark, which trade-off fits you best?',
    shortText: 'After dark, which trade-off fits you best?',
    subtext: 'Every optic balances close reading power against night headlight profile.',
    options: [
      {
        label: 'Mild temporary halos in exchange for all-day reading freedom',
        shortLabel: 'All-day reading freedom (mild early halos)',
        sublabel: '99.2% of PanOptix patients would choose it again [5]',
        icon: 'EyeIcon',
        next: 'result:panoptix',
      },
      {
        label: 'Exceptional night clarity; occasional readers for tiny print',
        shortLabel: 'Confident dark-highway vision',
        sublabel: 'TECNIS PureSee™ uses zero rings for pure contrast [3]',
        icon: 'SparklesIcon',
        next: 'result:puresee',
      },
    ],
  },
  q_active_routine: {
    id: 'q_active_routine',
    text: 'Which daily routine sounds most like yours?',
    shortText: 'Which daily routine sounds most like yours?',
    subtext: 'Matches your daily routine to the right lens design.',
    options: [
      {
        label: 'Golf, outdoor sports, driving & daily dashboard/laptop screens',
        shortLabel: 'Golf, outdoor sports & daily screens',
        sublabel: 'Clareon® Vivity®: proven ring-free lens (<2% severe halos) [2]',
        icon: 'SunIcon',
        next: 'result:vivity',
      },
      {
        label: 'Night commutes, low-light dining & multi-monitor desk work',
        shortLabel: 'Night commutes & multi-monitor work',
        sublabel: 'TECNIS PureSee™: ring-free design with peak contrast [3]',
        icon: 'ComputerDesktopIcon',
        next: 'result:puresee',
      },
      {
        label: 'Hours of close reading: maximum freedom from readers',
        shortLabel: 'Frequent close reading (books & phones)',
        sublabel: 'Clareon® PanOptix® Pro: near, screen & distance focus [1]',
        icon: 'BookOpenIcon',
        next: 'result:panoptix',
      },
    ],
  },
  q_night_priority: {
    id: 'q_night_priority',
    text: 'Which night-vision advantage appeals to you most?',
    shortText: 'Which night-vision advantage matters most?',
    subtext: 'Both Vivity and PureSee avoid light-splitting diffractive rings.',
    options: [
      {
        label: 'Uncompromised low-light contrast (no FDA contrast loss warning)',
        shortLabel: 'Sharpest low-light & dusk contrast',
        sublabel: 'TECNIS PureSee™: no FDA contrast loss warning [3]',
        icon: 'BeakerIcon',
        next: 'result:puresee',
      },
      {
        label: '6-year US track record of smooth, forgiving natural vision',
        shortLabel: 'Proven smooth, forgiving natural focus',
        sublabel: 'Clareon® Vivity®: #1 implanted EDOF lens in the US [2]',
        icon: 'StarIcon',
        next: 'result:vivity',
      },
      {
        label: 'Confident night driving, but maximum reading range still wins',
        shortLabel: 'Reading without glasses still wins',
        sublabel: 'Clareon® PanOptix® Pro: 94% light utilization & full near range [1, 5]',
        icon: 'BookOpenIcon',
        next: 'result:panoptix',
      },
    ],
  },
};
