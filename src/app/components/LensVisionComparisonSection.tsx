'use client';

import { useState, useRef, useEffect } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import AppIcon from '@/components/ui/AppIcon';
import Image from 'next/image';
import styles from './LensVisionComparisonSection.module.css';
import { trackEvent } from '@/lib/gtag';
import { updateUrlHash } from '@/lib/tracking-params';
import { renderFootnoteText, smoothScrollToElement } from '@/lib/ui';

const lenses = [
  {
    id: 'panoptix',
    name: 'PanOptix Pro',
    manufacturer: 'Alcon',
    type: 'Trifocal IOL',
    tagline: 'True glasses independence at all distances.',
    color: '#8B5CF6',
    featured: true,
    badge: 'Full Trifocal',
    twColor: 'text-[#ddd6fe]',
    twBadgeBg: 'bg-[#8B5CF6]/20',
    twBadgeBorder: 'border-[#a78bfa]/40',
    twBadgeText: 'text-[#ddd6fe]',
    twCtaBorder: 'border-[#8B5CF640]',
    twSpecBar: 'bg-[#8B5CF6]',
    images: {
      day: {
        distance: '/assets/images/day_driving_pro.jpg',
        intermediate: '/assets/images/sharp_day_intermediate_pro.jpg',
        near: '/assets/images/panoptix_day_near_pro.jpg',
      },
      night: {
        distance: '/assets/images/panoptix_night_pro_v2.jpg',
        intermediate: '/assets/images/panoptix_night_pro_v2.jpg',
        near: '/assets/images/panoptix_night_pro_v2.jpg',
      },
    },
    specs: [
      { label: 'Distance Vision', value: 'Excellent', score: 97 },
      { label: 'Intermediate (Screens)', value: 'Excellent', score: 95 },
      { label: 'Near (Reading)', value: 'Excellent', score: 90 },
      { label: 'Night Vision Quality', value: 'Mild Halos', score: 72 },
    ],
    highlights: [
      '91.6% complete glasses independence in clinical studies [1]',
      '99.2% of patients would choose this lens again [5]',
      'Full visual spectrum (Near, Intermediate, Distance) [1]',
      '94% light utilization (50% less scatter vs. original) [5]',
    ],
    bestFor:
      'Patients who want maximum freedom from glasses for reading, phone screens, and driving.',
    blur: {
      day: { distance: 0, intermediate: 0, near: 0 },
      night: { distance: 0, intermediate: 0, near: 0 },
    },
    glareLabel: {
      day: 'Minimal',
      night: 'Mild Halos',
    },
  },
  {
    id: 'vivity',
    name: 'Clareon Vivity',
    manufacturer: 'Alcon',
    type: 'EDOF IOL',
    tagline: 'Maximum range. Minimum disturbance.',
    color: '#c5a059',
    featured: false,
    badge: 'Most Popular',
    twColor: 'text-[#f8e4b4]',
    twBadgeBg: 'bg-[#c5a059]/20',
    twBadgeBorder: 'border-[#c5a059]/45',
    twBadgeText: 'text-[#f8e4b4]',
    twCtaBorder: 'border-[#c5a05940]',
    twSpecBar: 'bg-[#c5a059]',
    images: {
      day: {
        distance: '/assets/images/day_driving_pro.jpg',
        intermediate: '/assets/images/sharp_day_intermediate_pro.jpg',
        near: '/assets/images/vivity_day_near_pro.jpg',
      },
      night: {
        distance: '/assets/images/vivity_night_pro.jpg',
        intermediate: '/assets/images/vivity_night_pro.jpg',
        near: '/assets/images/vivity_night_pro.jpg',
      },
    },
    specs: [
      { label: 'Distance Vision', value: 'Excellent', score: 95 },
      { label: 'Intermediate (Screens)', value: 'Excellent', score: 92 },
      { label: 'Near (Reading)', value: 'Functional', score: 55 },
      { label: 'Night Vision Quality', value: 'Excellent', score: 92 },
    ],
    highlights: [
      'Non-diffractive X-WAVE™ Technology [2]',
      'Freedom from glasses for screens and distance [2]',
      'Similar night halo profile to a standard lens [2]',
      '0.0-glistening Clareon® polymer for lifelong clarity [6]',
    ],
    bestFor:
      'Active patients who use screens heavily and want extended range with the fewest visual disturbances.',
    blur: {
      day: { distance: 0, intermediate: 0, near: 0 },
      night: { distance: 0, intermediate: 0, near: 0.8 },
    },
    glareLabel: {
      day: 'None',
      night: 'Very Low',
    },
  },
  {
    id: 'puresee',
    name: 'TECNIS PureSee',
    manufacturer: 'J&J MedTech',
    type: 'Latest Refractive EDOF',
    tagline: 'Purely refractive EDOF with uncompromised low-light contrast [3].',
    color: '#00A3FF',
    featured: false,
    badge: 'Latest EDOF',
    twColor: 'text-[#bae6fd]',
    twBadgeBg: 'bg-[#00A3FF]/20',
    twBadgeBorder: 'border-[#38bdf8]/40',
    twBadgeText: 'text-[#bae6fd]',
    twCtaBorder: 'border-[#00A3FF40]',
    twSpecBar: 'bg-[#00A3FF]',
    images: {
      day: {
        distance: '/assets/images/day_driving_pro.jpg',
        intermediate: '/assets/images/sharp_day_intermediate_pro.jpg',
        near: '/assets/images/puresee_day_near_pro.jpg',
      },
      night: {
        distance: '/assets/images/vivity_night_pro.jpg',
        intermediate: '/assets/images/vivity_night_pro.jpg',
        near: '/assets/images/vivity_night_pro.jpg',
      },
    },
    specs: [
      { label: 'Distance Vision', value: 'Excellent', score: 98 },
      { label: 'Intermediate (Screens)', value: 'Excellent', score: 92 },
      { label: 'Near (Reading)', value: 'Functional', score: 60 },
      { label: 'Night Vision Quality', value: 'Excellent', score: 98 },
    ],
    highlights: [
      'Purely refractive optics with zero diffractive rings [3]',
      'Uncompromised Contrast Sensitivity (no FDA contrast loss warning) [3]',
      'Continuous vision to functional reading range (~16 in / 40 cm) [3]',
      'Monofocal-like night vision & glare safety profile [3]',
    ],
    bestFor:
      'Patients who want continuous arm’s-length and functional near vision with the monofocal-like night clarity and contrast of a standard lens.',
    blur: {
      day: { distance: 0, intermediate: 0, near: 0 },
      night: { distance: 0, intermediate: 0, near: 0.8 },
    },
    glareLabel: {
      day: 'None',
      night: 'Monofocal-like',
    },
  },
  {
    id: 'monofocal',
    name: 'Standard Monofocal',
    manufacturer: 'Various',
    type: 'Single Vision IOL',
    tagline:
      'Traditional coverage. Single focus point; glasses required for near and intermediate.',
    color: '#64748B',
    featured: false,
    badge: 'Baseline',
    twColor: 'text-slate-200',
    twBadgeBg: 'bg-slate-500/20',
    twBadgeBorder: 'border-slate-400/35',
    twBadgeText: 'text-slate-200',
    twCtaBorder: 'border-[#64748B40]',
    twSpecBar: 'bg-[#64748B]',
    images: {
      day: {
        distance: '/assets/images/monofocal_day_distance_pro.jpg',
        intermediate: '/assets/images/monofocal_day_intermediate_pro.jpg',
        near: '/assets/images/monofocal_day_near_pro_v2.jpg',
      },
      night: {
        distance: '/assets/images/monofocal_night_pro.jpg',
        intermediate: '/assets/images/monofocal_night_pro.jpg',
        near: '/assets/images/monofocal_night_pro.jpg',
      },
    },
    specs: [
      { label: 'Distance Vision', value: 'Excellent', score: 98 },
      { label: 'Intermediate (Screens)', value: 'Functional', score: 45 },
      { label: 'Near (Reading)', value: 'Glasses Dependent', score: 20 },
      { label: 'Night Vision Quality', value: 'Excellent', score: 98 },
    ],
    highlights: [
      'Restores basic single-focus distance vision only [4]',
      'Dependent on glasses for screens & reading [4]',
      'Covered by Medicare Part B & medical insurance [8]',
      'Permanent acrylic lens with fixed single focus [4]',
    ],
    bestFor:
      'Patients comfortable relying on reading glasses for daily tasks who prefer a standard, insurance-covered distance lens.',
    blur: {
      day: { distance: 0, intermediate: 0, near: 0 },
      night: { distance: 0, intermediate: 5.5, near: 16 },
    },
    glareLabel: {
      day: 'None',
      night: 'None',
    },
  },
];

const lensRgbMap: Record<string, string> = {
  panoptix: '139, 92, 246',
  vivity: '197, 160, 89',
  puresee: '0, 163, 255',
  monofocal: '100, 116, 139',
};

type Distance = 'distance' | 'intermediate' | 'near';
type TimeOfDay = 'day' | 'night';

const distanceLabels: Record<Distance, { label: string; desc: string; icon: string }> = {
  distance: { label: 'Distance', desc: 'Driving, TV & Outdoors (6+ ft)', icon: 'EyeIcon' },
  intermediate: {
    label: 'Intermediate',
    desc: 'Screens, Dashboard & Cooking (24")',
    icon: 'ComputerDesktopIcon',
  },
  near: { label: 'Near', desc: 'Reading & Smartphone (14–16")', icon: 'BookOpenIcon' },
};

function blurClass(px: number): string {
  if (px <= 0) return 'scale-[1.05]';
  if (px <= 0.4) return 'blur-[0.4px] scale-[1.05]';
  if (px <= 0.8) return 'blur-[0.8px] scale-[1.05]';
  if (px <= 1.5) return 'blur-[1.5px] scale-[1.05]';
  if (px <= 2.5) return 'blur-[2.5px] scale-[1.05]';
  if (px <= 5) return 'blur-[5px] scale-[1.05]';
  if (px <= 6) return 'blur-[6px] scale-[1.05]';
  if (px <= 6.5) return 'blur-[6.5px] scale-[1.05]';
  if (px <= 15) return 'blur-[15px] scale-[1.05]';
  return 'blur-[16px] scale-[1.05]';
}

const visualStatusOverlays: Record<
  string,
  Record<
    TimeOfDay,
    Record<Distance, { text: string; status: 'clear' | 'warning' | 'error' | 'info' }>
  >
> = {
  monofocal: {
    day: {
      distance: { text: 'Distance Vision: Clear (Glasses-Free)', status: 'clear' },
      intermediate: {
        text: 'Intermediate (Dashboard): Blurry (Glasses Needed)',
        status: 'warning',
      },
      near: { text: 'Near (Reading): Blurry (Reading Glasses Required)', status: 'warning' },
    },
    night: {
      distance: { text: 'Distance: Clear Driving (Baseline Safety)', status: 'clear' },
      intermediate: { text: 'Intermediate: Blurry (Glasses Needed)', status: 'warning' },
      near: { text: 'Near: Blurry (Reading Glasses Required)', status: 'warning' },
    },
  },
  puresee: {
    day: {
      distance: { text: 'Distance Vision: Pristine Clear (Glasses-Free)', status: 'clear' },
      intermediate: { text: 'Intermediate: Clear Computer & Dashboard', status: 'clear' },
      near: { text: 'Near (Reading): Functional (Phones & Menus)', status: 'info' },
    },
    night: {
      distance: {
        text: 'Distance: Crisp Night Driving (Monofocal Glare Profile)',
        status: 'clear',
      },
      intermediate: { text: 'Intermediate: Clear Computer & Dashboard', status: 'clear' },
      near: { text: 'Near: Functional (Dashboard & Phone)', status: 'info' },
    },
  },
  vivity: {
    day: {
      distance: { text: 'Distance Vision: Clear & Sharp (Glasses-Free)', status: 'clear' },
      intermediate: { text: 'Intermediate: Clear Computer & Dashboard', status: 'clear' },
      near: { text: 'Near (Reading): Functional (Readers for fine print)', status: 'info' },
    },
    night: {
      distance: { text: 'Distance: Clear Night Driving (Very Low Glare)', status: 'clear' },
      intermediate: { text: 'Intermediate: Clear Computer & Dashboard', status: 'clear' },
      near: { text: 'Near: Functional (Readers for fine print)', status: 'info' },
    },
  },
  panoptix: {
    day: {
      distance: { text: 'Distance Vision: Clear & Sharp (Glasses-Free)', status: 'clear' },
      intermediate: { text: 'Intermediate: Clear Computer & Dashboard', status: 'clear' },
      near: { text: 'Near (Reading): Full Freedom (No Readers Needed)', status: 'clear' },
    },
    night: {
      distance: { text: 'Distance: Functional Night Driving (Mild Halos)', status: 'warning' },
      intermediate: { text: 'Intermediate: Clear Computer & Dashboard', status: 'clear' },
      near: { text: 'Near (Reading): Full Freedom (No Readers Needed)', status: 'clear' },
    },
  },
};

const visionDescriptions: Record<string, Record<Distance, string>> = {
  monofocal: {
    distance:
      'Clear distance vision for driving and watching TV. Requires glasses for intermediate and reading ranges [4].',
    intermediate:
      'Screens and dashboard dials are blurry. Reading glasses or computer-specific lenses are required [4].',
    near: 'Fine print, smartphones, and menus stay blurred, so reading glasses are needed for all close tasks [4].',
  },
  puresee: {
    distance:
      'Pristine distance clarity. High-contrast driving and outdoor vision with a standard-monofocal safety profile [3].',
    intermediate:
      'Clear, continuous intermediate focus. Effortless computer work, dashboard dials, and tablet viewing [3].',
    near: 'Functional near vision. Easily check text messages, read car console screens, and view menus at arm’s length [3].',
  },
  vivity: {
    distance:
      'Sharp distance vision for driving, golf, and outdoors with minimal glare (<2% severe halos in FDA trials) [2].',
    intermediate:
      'Seamless intermediate vision. Effortless computer work, cooking, and viewing dashboard indicators [2].',
    near: 'Functional near vision. Easily check text messages and read menus, though low-power readers may assist prolonged fine-print reading [2].',
  },
  panoptix: {
    distance:
      'Excellent distance vision. Sharp, clear 20/20 view for driving, movies, and everyday outdoor activities [1].',
    intermediate:
      'Exceptional intermediate focus tuned for natural screen reach (24 in / 60 cm), dashboard dials, and store shelves [1].',
    near: 'Crisp near focus at natural reading distance (16 in / 40 cm) for books, phones, and menus, with 91.6% glasses-free in clinical studies [1].',
  },
};

const nightVisionDescriptions: Record<string, string> = {
  monofocal:
    'Pristine night driving. Standard single-focus lens with no added glare, halos, or starbursts around headlights [4].',
  puresee:
    'Crisp, monofocal-like night driving. Purely refractive optics preserve natural contrast with zero diffractive rings [3].',
  vivity:
    'Very low glare and minimal halos around headlights (<2% severe halos in FDA trials) for confident night driving [2].',
  panoptix:
    'Mild halos or starburst rings around headlights due to trifocal rings; ENLIGHTEN® NXT cuts scatter by 50% and most patients adapt within weeks [1, 5].',
};

export default function LensVisionComparisonSection() {
  const router = useRouter();
  const [activeDistance, setActiveDistance] = useState<Distance>('distance');
  const [timeOfDay, setTimeOfDay] = useState<TimeOfDay>('day');
  const [activePremiumLensId, setActivePremiumLensId] = useState<string>('panoptix');
  const [activeMobileLensId, setActiveMobileLensId] = useState<string>('panoptix');
  const [isPeekingBaseline, setIsPeekingBaseline] = useState<boolean>(false);
  const [glowPosition, setGlowPosition] = useState<{ x: string; y: string } | null>(null);
  const [hoveredLensId, setHoveredLensId] = useState<string | null>(null);
  const ambientGlowRef = useRef<HTMLDivElement>(null);

  const sectionRef = useRef<HTMLElement>(null);
  const mouseMoveRafRef = useRef<number | null>(null);
  const reducedMotionRef = useRef<boolean | null>(null);

  const [visitedLenses, setVisitedLenses] = useState<string[]>(['panoptix', 'monofocal']);
  const [visitedStates, setVisitedStates] = useState<string[]>(['day-distance']);

  useEffect(() => {
    return () => {
      if (mouseMoveRafRef.current !== null) {
        cancelAnimationFrame(mouseMoveRafRef.current);
      }
    };
  }, []);

  useEffect(() => {
    setVisitedLenses((prev) =>
      prev.includes(activePremiumLensId) ? prev : [...prev, activePremiumLensId]
    );
  }, [activePremiumLensId]);

  useEffect(() => {
    setVisitedLenses((prev) =>
      prev.includes(activeMobileLensId) ? prev : [...prev, activeMobileLensId]
    );
  }, [activeMobileLensId]);

  useEffect(() => {
    const currentStateKey = `${timeOfDay}-${activeDistance}`;
    setVisitedStates((prev) =>
      prev.includes(currentStateKey) ? prev : [...prev, currentStateKey]
    );
  }, [timeOfDay, activeDistance]);

  const selectPremiumLens = (id: string) => {
    setActivePremiumLensId(id);
    setActiveMobileLensId(id);
    trackEvent({
      action: 'lens_comparison_premium_tab_select',
      category: 'Engagement',
      label: id,
    });
  };

  const selectMobileLens = (id: string) => {
    setActiveMobileLensId(id);
    if (id !== 'monofocal') {
      setActivePremiumLensId(id);
    }
  };

  const handleCardClick = (id: string) => {
    if (id === 'panoptix') {
      trackEvent({
        action: 'lens_card_click_to_panoptix_page',
        category: 'Navigation',
        label: 'PanOptix Card Click to /panoptix-pro',
      });
      router.push('/panoptix-pro');
      return;
    }
    if (id === 'vivity') {
      trackEvent({
        action: 'lens_card_click_to_vivity_page',
        category: 'Navigation',
        label: 'Vivity Card Click to /clareon-vivity',
      });
      router.push('/clareon-vivity');
      return;
    }
    if (id === 'puresee') {
      trackEvent({
        action: 'lens_card_click_to_puresee_page',
        category: 'Navigation',
        label: 'PureSee Card Click to /tecnis-puresee',
      });
      router.push('/tecnis-puresee');
      return;
    }
    if (id === 'monofocal') {
      setActiveMobileLensId('monofocal');
    } else {
      selectPremiumLens(id);
    }
    trackEvent({
      action: 'lens_comparison_card_click',
      category: 'Engagement',
      label: id,
    });
    // Scroll to the simulator viewport container
    smoothScrollToElement('iol-simulator');
  };

  const handleTimeOfDayChange = (t: TimeOfDay) => {
    setTimeOfDay(t);
    if (t === 'night') {
      setActiveDistance('distance');
    }
    trackEvent({
      action: 'lens_comparison_time_select',
      category: 'Engagement',
      label: t,
    });
  };

  const handleMouseEnter = (e: React.MouseEvent<HTMLDivElement>, lensId: string) => {
    setHoveredLensId(lensId);
    const cardRect = e.currentTarget.getBoundingClientRect();
    (e.currentTarget as unknown as { _cachedRect?: DOMRect })._cachedRect = cardRect;
    const sectionElement = document.getElementById('lenses');
    if (sectionElement) {
      const sectionRect = sectionElement.getBoundingClientRect();
      const x = cardRect.left - sectionRect.left + cardRect.width / 2;
      const y = cardRect.top - sectionRect.top + cardRect.height / 2;
      setGlowPosition({ x: `${x}px`, y: `${y}px` });
    }
  };

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    if (mouseMoveRafRef.current !== null) {
      cancelAnimationFrame(mouseMoveRafRef.current);
      mouseMoveRafRef.current = null;
    }
    setHoveredLensId(null);
    setGlowPosition(null);
    delete (e.currentTarget as unknown as { _cachedRect?: DOMRect })._cachedRect;
    delete (e.currentTarget as unknown as { _cachedSpotlight?: HTMLDivElement | null })
      ._cachedSpotlight;
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (reducedMotionRef.current === null && typeof window !== 'undefined') {
      reducedMotionRef.current =
        window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false;
    }
    if (reducedMotionRef.current) {
      return;
    }
    const target = e.currentTarget;
    const clientX = e.clientX;
    const clientY = e.clientY;
    if (mouseMoveRafRef.current !== null) {
      cancelAnimationFrame(mouseMoveRafRef.current);
    }
    mouseMoveRafRef.current = requestAnimationFrame(() => {
      mouseMoveRafRef.current = null;
      let rect = (target as unknown as { _cachedRect?: DOMRect })._cachedRect;
      if (!rect) {
        rect = target.getBoundingClientRect();
        (target as unknown as { _cachedRect?: DOMRect })._cachedRect = rect;
      }
      const x = clientX - rect.left;
      const y = clientY - rect.top;
      let spotlight = (target as unknown as { _cachedSpotlight?: HTMLDivElement | null })
        ._cachedSpotlight;
      if (spotlight === undefined) {
        spotlight = target.querySelector(`.${styles.spotlightGlow}`) as HTMLDivElement | null;
        (target as unknown as { _cachedSpotlight?: HTMLDivElement | null })._cachedSpotlight =
          spotlight;
      }
      if (spotlight) {
        spotlight.style.setProperty('--mouse-x', `${x}px`);
        spotlight.style.setProperty('--mouse-y', `${y}px`);
      }
    });
  };

  const renderSimulatorImages = (lensId: string) => {
    const lens = lenses.find((l) => l.id === lensId);
    if (!lens) return null;
    return (
      <>
        {/* Layer 1: Day Distance */}
        {visitedStates.includes('day-distance') && (
          <Image
            src={lens.images.day.distance}
            alt={`${lens.name} daytime distance vision`}
            fill
            className={`absolute inset-0 object-cover transition-opacity duration-500 ease-in-out ${
              timeOfDay === 'day' && activeDistance === 'distance'
                ? 'opacity-100 z-10'
                : 'opacity-0 z-0 pointer-events-none'
            } ${blurClass(lens.blur.day.distance)}`}
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="lazy"
          />
        )}

        {/* Layer 2: Day Intermediate */}
        {visitedStates.includes('day-intermediate') && (
          <Image
            src={lens.images.day.intermediate}
            alt={`${lens.name} daytime intermediate vision`}
            fill
            className={`absolute inset-0 object-cover transition-opacity duration-500 ease-in-out ${
              timeOfDay === 'day' && activeDistance === 'intermediate'
                ? 'opacity-100 z-10'
                : 'opacity-0 z-0 pointer-events-none'
            } ${blurClass(lens.blur.day.intermediate)}`}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        )}

        {/* Layer 3: Day Near */}
        {visitedStates.includes('day-near') && (
          <Image
            src={lens.images.day.near}
            alt={`${lens.name} daytime near vision`}
            fill
            className={`absolute inset-0 object-cover transition-opacity duration-500 ease-in-out ${
              timeOfDay === 'day' && activeDistance === 'near'
                ? 'opacity-100 z-10'
                : 'opacity-0 z-0 pointer-events-none'
            } ${blurClass(lens.blur.day.near)}`}
            sizes="(max-width: 768px) 100vw, 50vw"
          />
        )}

        {/* Layer 4: Night */}
        {visitedStates.some((state) => state.startsWith('night-')) && (
          <Image
            src={lens.images.night.distance}
            alt={`${lens.name} night vision`}
            fill
            className={`absolute inset-0 object-cover transition-opacity duration-500 ease-in-out ${
              timeOfDay === 'night' ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            } ${blurClass(lens.blur.night[activeDistance])}`}
            sizes="(max-width: 768px) 100vw, 50vw"
            loading="lazy"
          />
        )}
      </>
    );
  };

  const renderPremiumSimulatorImages = () => {
    return lenses
      .filter((l) => l.id !== 'monofocal')
      .map((lens) => {
        const isCurrentLens = activePremiumLensId === lens.id;
        const isVisited = visitedLenses.includes(lens.id);
        if (!isVisited) return null;
        return (
          <div
            key={lens.id}
            className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
              isCurrentLens ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
            }`}
          >
            {renderSimulatorImages(lens.id)}
          </div>
        );
      });
  };

  const mobileDisplayLensId = isPeekingBaseline ? 'monofocal' : activeMobileLensId;
  const activePremiumLens = lenses.find((l) => l.id === activePremiumLensId) || lenses[0];
  const activeMobileConfigLens = lenses.find((l) => l.id === activeMobileLensId) || lenses[0];

  const currentGlowLensId = hoveredLensId ?? activePremiumLensId;
  const currentGlowLens = lenses.find((l) => l.id === currentGlowLensId) || lenses[0];

  useEffect(() => {
    if (!sectionRef.current) return;
    sectionRef.current.style.setProperty('--lens-color', activePremiumLens.color);
    sectionRef.current.style.setProperty('--lens-color-rgb', lensRgbMap[activePremiumLens.id]);
  }, [activePremiumLens]);

  useEffect(() => {
    if (!ambientGlowRef.current) return;
    const x = glowPosition
      ? glowPosition.x
      : currentGlowLensId === 'panoptix'
        ? '65%'
        : currentGlowLensId === 'vivity'
          ? '50%'
          : '35%';
    const y = glowPosition ? glowPosition.y : '50%';
    const opacity = glowPosition ? '0.40' : '0.22';
    const glowBg = `radial-gradient(ellipse at center, ${currentGlowLens.id === 'panoptix' ? 'rgba(139,92,246,0.08)' : currentGlowLens.id === 'vivity' ? 'rgba(197,160,89,0.08)' : currentGlowLens.id === 'puresee' ? 'rgba(0,163,255,0.07)' : 'rgba(100,116,139,0.05)'} 0%, rgba(0,0,0,0) 70%)`;

    ambientGlowRef.current.style.setProperty('--glow-x', x);
    ambientGlowRef.current.style.setProperty('--glow-y', y);
    ambientGlowRef.current.style.setProperty('--glow-opacity', opacity);
    ambientGlowRef.current.style.setProperty('--glow-bg', glowBg);
  }, [glowPosition, currentGlowLensId, currentGlowLens]);

  const renderMobileSimulatorImages = () => {
    return lenses.map((lens) => {
      const isCurrentLens = mobileDisplayLensId === lens.id;
      const isVisited = visitedLenses.includes(lens.id);
      if (!isVisited) return null;
      return (
        <div
          key={lens.id}
          className={`absolute inset-0 transition-opacity duration-500 ease-in-out ${
            isCurrentLens ? 'opacity-100 z-10' : 'opacity-0 z-0 pointer-events-none'
          }`}
        >
          {renderSimulatorImages(lens.id)}
        </div>
      );
    });
  };

  return (
    <section
      ref={sectionRef}
      id="vision-simulator"
      className="py-12 sm:py-20 lg:py-24 relative overflow-hidden scroll-mt-24 sm:scroll-mt-28 bg-section-simulator"
    >
      {/* Cinematic darkroom perimeter vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_95%_75%_at_50%_50%,transparent_50%,rgba(0,0,0,0.7)_100%)] pointer-events-none" />
      <div className="absolute inset-0 vision-section-bg opacity-25 pointer-events-none" />

      {/* Cinematic Stage Lighting & Lateral Aperture Horizon */}
      <div className="absolute inset-x-0 top-1/4 h-[420px] bg-gradient-to-b from-primary/[0.04] via-sky-500/[0.03] to-transparent pointer-events-none z-0" />
      <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-violet-500/[0.03] to-transparent pointer-events-none z-0" />
      <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-primary/[0.04] to-transparent pointer-events-none z-0" />

      {/* Dynamic Sliding Background Glow that follows the active lens selection or mouse hover */}
      <div ref={ambientGlowRef} className={styles.ambientGlow} />

      <div className="relative z-10 max-w-[1440px] mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="text-center mb-8 sm:mb-12">
          <p className="text-xs font-bold uppercase tracking-[0.18em] sm:tracking-[0.4em] text-primary mb-4 animate-fade-in">
            Interactive Vision Simulator
          </p>
          <h2 className="font-display text-4xl sm:text-5xl md:text-6xl font-normal sm:font-medium text-foreground mb-6 leading-tight">
            See Your <span className="font-semibold text-gradient-primary">Future Vision</span>
          </h2>
          <p className="text-base sm:text-lg text-muted-foreground max-w-2xl mx-auto leading-relaxed">
            Toggle between daytime tasks and night driving to see what a basic Medicare lens leaves
            blurry, and what advanced optics bring into focus.
          </p>
        </div>

        <div
          id="iol-simulator"
          className="optical-bezel rounded-3xl p-2 sm:p-3.5 lg:p-5 mb-10 sm:mb-12 relative z-10 scroll-mt-24 sm:scroll-mt-28"
        >
          <div className="rounded-[1.6rem] p-3 sm:p-5 lg:p-8 bg-[#090b11]/90 backdrop-blur-xl">
            {/* Integrated Toggles Bar */}
            <div className="flex flex-col gap-6 pb-6 mb-8 border-b border-white/[0.06]">
              {/* Centered Environment Panel */}
              <div className="flex flex-col gap-4 sm:gap-6 p-3 sm:p-6 rounded-2xl sm:rounded-3xl bg-white/[0.02] border border-white/[0.06] shadow-[inset_0_1px_1px_rgba(255,255,255,0.03)] backdrop-blur-lg max-w-4xl mx-auto w-full">
                <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-stretch">
                  {/* Column 1: Lighting Time */}
                  <div className="md:col-span-4 flex flex-col justify-center md:border-r border-white/[0.06] md:pr-6">
                    <span className="text-[10px] text-primary/80 font-bold uppercase tracking-[0.2em] mb-2.5 block text-center md:text-left">
                      Lighting Environment
                    </span>
                    <div
                      role="group"
                      aria-label="Simulated lighting environment"
                      className="relative flex p-1 bg-black/40 border border-white/[0.06] rounded-2xl w-full"
                    >
                      {/* Sliding background */}
                      <div
                        className={`absolute top-1 bottom-1 left-1 w-[calc(50%-4px)] rounded-xl transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
                          timeOfDay === 'day'
                            ? 'translate-x-0 bg-amber-500/10 border border-amber-500/20 shadow-[0_2px_8px_rgba(245,158,11,0.15)]'
                            : 'translate-x-[calc(100%+4px)] bg-blue-500/10 border border-blue-500/20 shadow-[0_2px_8px_rgba(59,130,246,0.15)]'
                        }`}
                      />
                      {(['day', 'night'] as TimeOfDay[]).map((t) => (
                        <button
                          key={t}
                          type="button"
                          aria-pressed={timeOfDay === t}
                          onClick={() => handleTimeOfDayChange(t)}
                          className={`relative z-10 flex-1 flex items-center justify-center gap-2 min-h-[48px] py-3 rounded-xl text-xs sm:text-sm font-bold transition-colors duration-300 touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${
                            timeOfDay === t
                              ? t === 'night'
                                ? 'text-[#93C5FD]'
                                : 'text-[#FCD34D]'
                              : 'text-slate-200 hover:text-white'
                          }`}
                        >
                          <AppIcon
                            name={t === 'day' ? 'SunIcon' : 'MoonIcon'}
                            size={16}
                            variant="solid"
                            className={
                              timeOfDay === t
                                ? t === 'day'
                                  ? 'text-[#F59E0B]'
                                  : 'text-[#60A5FA]'
                                : 'text-slate-300'
                            }
                          />
                          <span>{t === 'day' ? 'Daytime' : 'Night Driving'}</span>
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Column 2: Focus Distance */}
                  <div className="md:col-span-8 flex flex-col justify-center">
                    <span className="text-[10px] text-primary/80 font-bold uppercase tracking-[0.2em] mb-2.5 block text-center md:text-left">
                      Simulated Focus Distance
                    </span>
                    {timeOfDay === 'day' ? (
                      <div
                        role="group"
                        aria-label="Simulated focus distance"
                        className="relative p-1 bg-black/40 border border-white/[0.06] rounded-2xl w-full grid grid-cols-3 gap-1 shadow-inner"
                      >
                        {/* Sliding Highlight Track */}
                        <div data-active={activeDistance} className={styles.distanceHighlight} />
                        {(Object.keys(distanceLabels) as Distance[]).map((d) => {
                          const isActive = activeDistance === d;
                          const details = distanceLabels[d];
                          return (
                            <button
                              key={d}
                              type="button"
                              aria-pressed={isActive}
                              onClick={() => {
                                setActiveDistance(d);
                                trackEvent({
                                  action: 'lens_comparison_distance_select',
                                  category: 'Engagement',
                                  label: d,
                                });
                              }}
                              className={`relative z-10 flex flex-col items-center justify-center p-2.5 sm:p-3 min-h-[52px] rounded-xl border text-center transition-colors duration-300 group active:scale-[0.97] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none border-transparent ${
                                isActive
                                  ? 'text-white font-bold'
                                  : 'bg-transparent text-slate-200 hover:text-white font-semibold'
                              }`}
                            >
                              <AppIcon
                                name={details.icon}
                                size={17}
                                className={`mb-1.5 sm:mb-2 transition-transform duration-300 group-hover:scale-110 ${
                                  isActive
                                    ? 'text-primary'
                                    : 'text-slate-300 group-hover:text-white'
                                }`}
                              />
                              <span className="block text-xs font-bold leading-none">
                                {details.label}
                              </span>
                              <span className="hidden sm:block text-[9px] text-slate-300 font-medium mt-1 truncate max-w-full">
                                {details.desc.split('(')[0].trim()}
                              </span>
                            </button>
                          );
                        })}
                      </div>
                    ) : (
                      <div className="flex items-center gap-4 p-3 rounded-xl bg-blue-950/10 border border-blue-900/20 text-left w-full h-full min-h-[74px]">
                        <AppIcon
                          name="ExclamationTriangleIcon"
                          size={24}
                          className="text-[#60A5FA] shrink-0"
                        />
                        <div>
                          <p className="text-xs font-bold text-white leading-none mb-1">
                            Distance Focus Locked
                          </p>
                          <p className="text-[10px] text-muted-foreground/90 font-light leading-relaxed">
                            Night simulation focuses specifically on distance headlight glare and
                            halos (critical for driving safety).
                          </p>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>

            {/* Desktop Simulator Viewport (md and up) */}
            <div className="hidden md:grid grid-cols-2 gap-x-8 lg:gap-x-12 gap-y-4">
              {/* Left Header */}
              <div className="flex items-center justify-between px-5 py-3 bg-white/[0.02] border border-white/[0.06] rounded-t-2xl border-b-0">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-gray-500 shadow-[0_0_8px_rgba(107,114,128,0.6)]" />
                  <span className="text-xs font-bold uppercase tracking-wider text-muted-foreground/90">
                    Baseline Vision
                  </span>
                </div>
                <span className="text-[10px] font-bold text-muted-foreground/80 uppercase tracking-widest bg-white/[0.04] border border-white/[0.06] px-2.5 py-0.5 rounded-lg">
                  Standard Monofocal
                </span>
              </div>

              {/* Right Header */}
              <div className="flex items-center justify-center 2xl:justify-between px-3 lg:px-5 py-2 bg-white/[0.02] border border-white/[0.06] rounded-t-2xl border-b-0 min-w-0">
                <div className="hidden 2xl:flex items-center gap-2 shrink-0">
                  <span
                    data-lens={activePremiumLens.id}
                    className={`w-2 h-2 rounded-full transition-all duration-500 animate-pulse ${styles.indicatorDot}`}
                  />
                  <span className="text-xs font-bold uppercase tracking-wider text-white">
                    Compare Premium Lens
                  </span>
                </div>
                <div
                  role="group"
                  aria-label="Premium comparison lens selector"
                  className="flex p-1 bg-black/60 rounded-full border border-white/[0.08] gap-1 shadow-inner max-w-full overflow-x-auto scrollbar-none"
                >
                  {lenses
                    .filter((l) => l.id !== 'monofocal')
                    .map((lens) => {
                      const isActive = activePremiumLensId === lens.id;
                      return (
                        <button
                          key={lens.id}
                          type="button"
                          aria-pressed={isActive}
                          onClick={() => selectPremiumLens(lens.id)}
                          data-lens={lens.id}
                          className={`px-2.5 lg:px-3.5 py-2 md:min-h-[44px] rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-300 active:scale-[0.97] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none flex items-center gap-1.5 border ${
                            isActive
                              ? `scale-[1.02] ${styles.activePremiumBtn}`
                              : 'text-slate-200 hover:text-white border-transparent'
                          }`}
                        >
                          <span
                            data-lens={lens.id}
                            className={`w-1.5 h-1.5 rounded-full transition-transform duration-300 ${isActive ? `${styles.sceneTagDot} scale-[1.2]` : styles.lensDot}`}
                          />
                          <span>
                            {lens.id === 'panoptix'
                              ? 'PanOptix Pro'
                              : lens.id === 'vivity'
                                ? 'Clareon Vivity'
                                : 'TECNIS PureSee'}
                          </span>
                        </button>
                      );
                    })}
                </div>
              </div>

              {/* Left Image Viewport */}
              <div className="relative aspect-[4/3] rounded-b-2xl overflow-hidden bg-black/40 border border-white/[0.08] border-t-0 shadow-[0_10px_30px_rgba(0,0,0,0.4)] group">
                {renderSimulatorImages('monofocal')}
                {/* Glass Reflection Overlay */}
                <div className={styles.glassReflection} />
                {/* Optical Reticle Crosshairs */}
                <div className="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t border-l border-white/30 pointer-events-none z-20" />
                <div className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t border-r border-white/30 pointer-events-none z-20" />
                <div className="absolute bottom-14 left-2.5 w-3.5 h-3.5 border-b border-l border-white/30 pointer-events-none z-20" />
                <div className="absolute bottom-14 right-2.5 w-3.5 h-3.5 border-b border-r border-white/30 pointer-events-none z-20" />
                {/* Scene Tag */}
                <div className="absolute top-3 left-3 pointer-events-none z-20">
                  <span className="bg-black/60 backdrop-blur-md text-white text-[9px] px-2 py-0.5 rounded-full uppercase tracking-wider font-semibold">
                    {timeOfDay === 'day' ? 'Day' : 'Night'} · Monofocal
                  </span>
                </div>
                {/* Spec Stamp */}
                <div className="absolute top-3 right-3 pointer-events-none z-20 hidden xl:block">
                  <span className="text-[9px] font-mono text-white/50 bg-black/60 backdrop-blur-md px-2 py-0.5 rounded border border-white/10 uppercase tracking-wider">
                    MONOFOCAL · 13.0MM · FIXED 1-PLANE
                  </span>
                </div>
                {/* In-Image Visual Explanation Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/85 via-black/60 to-transparent backdrop-blur-[2px] z-20">
                  <div className="flex items-center gap-2">
                    {(() => {
                      const overlay = visualStatusOverlays.monofocal[timeOfDay][activeDistance];
                      return (
                        <>
                          <AppIcon
                            name={
                              overlay.status === 'clear'
                                ? 'CheckCircleIcon'
                                : 'ExclamationTriangleIcon'
                            }
                            size={16}
                            variant="solid"
                            className={
                              overlay.status === 'clear' ? 'text-emerald-400' : 'text-amber-500'
                            }
                          />
                          <span className="text-xs font-medium text-white/95">{overlay.text}</span>
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>

              {/* Right Image Viewport */}
              <div
                data-lens={activePremiumLens.id}
                className={`relative aspect-[4/3] rounded-b-2xl overflow-hidden bg-black/40 border border-t-0 transition-all duration-500 group ${styles.premiumViewport}`}
              >
                {renderPremiumSimulatorImages()}
                {/* Glass Reflection Overlay */}
                <div className={styles.glassReflection} />
                {/* Optical Reticle Crosshairs */}
                <div className="absolute top-2.5 left-2.5 w-3.5 h-3.5 border-t border-l border-primary/40 pointer-events-none z-20" />
                <div className="absolute top-2.5 right-2.5 w-3.5 h-3.5 border-t border-r border-primary/40 pointer-events-none z-20" />
                <div className="absolute bottom-14 left-2.5 w-3.5 h-3.5 border-b border-l border-primary/40 pointer-events-none z-20" />
                <div className="absolute bottom-14 right-2.5 w-3.5 h-3.5 border-b border-r border-primary/40 pointer-events-none z-20" />
                {/* Scene Tag */}
                <div className="absolute top-4 left-4 pointer-events-none z-20">
                  <span
                    data-lens={activePremiumLens.id}
                    className={`bg-black/75 backdrop-blur-md text-[10px] px-3 py-1.5 rounded-xl uppercase tracking-wider font-bold border flex items-center gap-2 transition-all duration-500 ${styles.sceneTag}`}
                  >
                    <span
                      data-lens={activePremiumLens.id}
                      className={`w-2 h-2 rounded-full ${styles.sceneTagDot}`}
                    />
                    <span>
                      {timeOfDay === 'day' ? 'Daytime' : 'Night driving'} · {activePremiumLens.name}
                    </span>
                  </span>
                </div>
                {/* Spec Stamp */}
                <div className="absolute top-4 right-4 pointer-events-none z-20 hidden xl:block">
                  <span className="text-[9px] font-mono text-primary/90 bg-black/70 backdrop-blur-md px-2.5 py-1 rounded border border-primary/30 uppercase tracking-wider">
                    {activePremiumLens.id === 'panoptix'
                      ? 'PANOPTIX PRO · TRIPLE FOCI · 4.5MM DIFFRACTIVE'
                      : activePremiumLens.id === 'vivity'
                        ? 'CLAREON VIVITY · X-WAVE™ · NON-DIFFRACTIVE'
                        : 'TECNIS PURESEE · REFRACTIVE EDOF · 0 RINGS'}
                  </span>
                </div>
                {/* In-Image Visual Explanation Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/85 via-black/60 to-transparent backdrop-blur-[2px] z-20">
                  <div className="flex items-center gap-2">
                    {(() => {
                      const overlay =
                        visualStatusOverlays[activePremiumLensId][timeOfDay][activeDistance];
                      return (
                        <>
                          <AppIcon
                            name={
                              overlay.status === 'clear'
                                ? 'CheckCircleIcon'
                                : overlay.status === 'info'
                                  ? 'InformationCircleIcon'
                                  : 'ExclamationTriangleIcon'
                            }
                            size={16}
                            variant="solid"
                            className={
                              overlay.status === 'clear'
                                ? 'text-emerald-400'
                                : overlay.status === 'info'
                                  ? 'text-sky-400'
                                  : 'text-amber-500'
                            }
                          />
                          <span className="text-xs font-medium text-white/95">{overlay.text}</span>
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>

              {/* Left Description */}
              <p
                className="text-sm sm:text-base text-slate-200 leading-relaxed min-h-[3rem] px-2"
                aria-live="polite"
              >
                {renderFootnoteText(
                  timeOfDay === 'night'
                    ? nightVisionDescriptions.monofocal
                    : visionDescriptions.monofocal[activeDistance]
                )}
              </p>

              {/* Right Description */}
              <p
                className="text-sm sm:text-base text-white leading-relaxed min-h-[3rem] px-2"
                aria-live="polite"
              >
                {renderFootnoteText(
                  timeOfDay === 'night'
                    ? nightVisionDescriptions[activePremiumLensId]
                    : visionDescriptions[activePremiumLensId][activeDistance]
                )}
              </p>
            </div>

            {/* Mobile Simulator Viewport (less than md) */}
            <div className="md:hidden flex flex-col gap-5">
              {/* Mobile Consolidated Lens Selector */}
              <div className="flex flex-col w-full gap-2">
                <span className="text-xs text-primary font-bold uppercase tracking-[0.08em] sm:tracking-[0.2em] text-center">
                  Select Lens to Simulate
                </span>
                <div
                  role="group"
                  aria-label="Lens comparison selector"
                  className="grid grid-cols-2 p-1.5 bg-black/60 rounded-2xl border border-white/[0.08] w-full gap-1.5 shadow-inner"
                >
                  {lenses.map((lens) => {
                    const isActive = activeMobileLensId === lens.id;
                    return (
                      <button
                        key={lens.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => selectMobileLens(lens.id)}
                        data-lens={lens.id}
                        className={`min-w-0 flex flex-col items-center justify-center px-2 py-2.5 min-h-[56px] rounded-xl text-center transition-all duration-300 active:scale-[0.97] touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none border ${
                          isActive
                            ? `scale-[1.02] ${styles.mobileLensBtn}`
                            : 'text-slate-200 hover:text-white border-transparent'
                        }`}
                      >
                        <span className="text-[14px] font-bold leading-snug flex items-center justify-center gap-1.5 max-w-full">
                          <span
                            data-lens={lens.id}
                            className={`w-1.5 h-1.5 rounded-full inline-block shrink-0 ${isActive ? styles.mobileLensDot : styles.lensDot}`}
                          />
                          <span>
                            {lens.id === 'monofocal'
                              ? 'Monofocal'
                              : lens.id === 'panoptix'
                                ? 'PanOptix Pro'
                                : lens.id === 'vivity'
                                  ? 'Clareon Vivity'
                                  : 'TECNIS PureSee'}
                          </span>
                        </span>
                        <span className="block text-xs text-slate-200 font-semibold mt-0.5 uppercase tracking-wider">
                          {lens.id === 'monofocal'
                            ? 'Baseline'
                            : lens.id === 'panoptix'
                              ? 'Trifocal'
                              : lens.id === 'vivity'
                                ? 'EDOF'
                                : 'Refractive'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Mobile Viewport Image Box */}
              <div
                data-lens={activeMobileConfigLens.id}
                className={`relative aspect-[4/3] rounded-2xl overflow-hidden bg-black/40 border transition-all duration-500 shadow-md ${styles.mobileViewport}`}
              >
                {renderMobileSimulatorImages()}
                {/* Glass Reflection Overlay */}
                <div className={styles.glassReflection} />
                {/* Optical Reticle Crosshairs */}
                <div className="absolute top-2 left-2 w-3 h-3 border-t border-l border-white/30 pointer-events-none z-20" />
                <div className="absolute top-2 right-2 w-3 h-3 border-t border-r border-white/30 pointer-events-none z-20" />
                <div className="absolute bottom-14 left-2 w-3 h-3 border-b border-l border-white/30 pointer-events-none z-20" />
                <div className="absolute bottom-14 right-2 w-3 h-3 border-b border-r border-white/30 pointer-events-none z-20" />

                {/* Hold to Compare Floating Button (only when premium lens is selected) */}
                {activeMobileLensId !== 'monofocal' && (
                  <button
                    type="button"
                    aria-pressed={isPeekingBaseline}
                    onPointerDown={() => setIsPeekingBaseline(true)}
                    onPointerUp={() => setIsPeekingBaseline(false)}
                    onPointerCancel={() => setIsPeekingBaseline(false)}
                    onPointerLeave={() => setIsPeekingBaseline(false)}
                    onKeyDown={(e) => {
                      if (e.key === ' ' || e.key === 'Enter') {
                        e.preventDefault();
                        setIsPeekingBaseline(true);
                      }
                    }}
                    onKeyUp={(e) => {
                      if (e.key === ' ' || e.key === 'Enter') {
                        setIsPeekingBaseline(false);
                      }
                    }}
                    onBlur={() => setIsPeekingBaseline(false)}
                    onContextMenu={(e) => e.preventDefault()}
                    className="absolute top-2.5 right-2.5 sm:top-3 sm:right-3 z-30 min-h-[44px] px-3.5 py-2 bg-black/85 hover:bg-black/95 active:bg-primary active:text-black text-xs font-bold text-white rounded-xl border border-white/25 transition-all shadow-lg active:scale-95 touch-none select-none flex items-center gap-1.5 focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                    aria-label="Press and hold to compare with standard Monofocal lens"
                  >
                    <span className="relative flex h-2 w-2 shrink-0">
                      <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-primary opacity-75"></span>
                      <span className="relative inline-flex rounded-full h-2 w-2 bg-primary"></span>
                    </span>
                    <span className="sm:hidden">Hold Compare</span>
                    <span className="hidden sm:inline">Hold to Compare Monofocal</span>
                  </button>
                )}

                {/* Status Overlay */}
                <div className="absolute top-2.5 left-2.5 sm:top-4 sm:left-4 pointer-events-none z-20">
                  <span
                    data-lens={isPeekingBaseline ? 'monofocal' : activeMobileLensId}
                    className={`bg-black/75 backdrop-blur-md text-[10px] px-2.5 sm:px-3 py-1 sm:py-1.5 rounded-xl uppercase tracking-wider font-bold border flex items-center gap-1.5 sm:gap-2 transition-all duration-500 ${styles.mobileSceneTag}`}
                  >
                    <span
                      data-lens={isPeekingBaseline ? 'monofocal' : activeMobileLensId}
                      className={`w-2 h-2 rounded-full shrink-0 ${styles.mobileSceneTagDot}`}
                    />
                    <span className="truncate max-w-[110px] xs:max-w-[140px] sm:max-w-none">
                      {isPeekingBaseline
                        ? 'Monofocal'
                        : lenses.find((l) => l.id === activeMobileLensId)?.name}
                    </span>
                  </span>
                </div>

                {/* In-Image Visual Explanation Overlay */}
                <div className="absolute bottom-0 inset-x-0 p-4 bg-gradient-to-t from-black/85 via-black/60 to-transparent backdrop-blur-[2px] z-20">
                  <div className="flex items-center gap-2">
                    {(() => {
                      const overlay =
                        visualStatusOverlays[mobileDisplayLensId][timeOfDay][activeDistance];
                      return (
                        <>
                          <AppIcon
                            name={
                              overlay.status === 'clear'
                                ? 'CheckCircleIcon'
                                : overlay.status === 'info'
                                  ? 'InformationCircleIcon'
                                  : 'ExclamationTriangleIcon'
                            }
                            size={16}
                            variant="solid"
                            className={
                              overlay.status === 'clear'
                                ? 'text-emerald-400'
                                : overlay.status === 'info'
                                  ? 'text-sky-400'
                                  : 'text-amber-500'
                            }
                          />
                          <span className="text-xs font-medium text-white/95">{overlay.text}</span>
                        </>
                      );
                    })()}
                  </div>
                </div>
              </div>

              {/* Mobile Description */}
              <p
                className="text-sm sm:text-base text-white leading-relaxed min-h-[3rem] px-1"
                aria-live="polite"
              >
                {renderFootnoteText(
                  timeOfDay === 'night'
                    ? isPeekingBaseline || activeMobileLensId === 'monofocal'
                      ? nightVisionDescriptions.monofocal
                      : nightVisionDescriptions[activeMobileLensId]
                    : isPeekingBaseline
                      ? visionDescriptions.monofocal[activeDistance]
                      : visionDescriptions[activeMobileLensId][activeDistance]
                )}
              </p>
            </div>
          </div>
        </div>

        {/* Detailed Specs Grid (Below Simulator) */}
        <div id="lenses" className="scroll-mt-24 sm:scroll-mt-28 pt-6 sm:pt-10">
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 lg:gap-8 items-stretch relative z-10">
            {lenses.map((lens, i) => {
              const isHovered = hoveredLensId === lens.id;
              const isActive = hoveredLensId ? isHovered : lens.id === activeMobileLensId;
              const delays = ['delay-75', 'delay-150', 'delay-300', 'delay-450'];

              return (
                <div
                  key={lens.id}
                  className={`relative flex flex-col h-full ${styles.cardWrapper} animate-fade-up fill-both ${delays[i]}`}
                >
                  {/* Mild ambient glow behind each lens card */}
                  <div
                    data-lens={lens.id}
                    className={`${styles.cardAmbientGlow} ${
                      isActive ? styles.cardAmbientGlowActive : ''
                    }`}
                    aria-hidden="true"
                  />

                  <div
                    onMouseEnter={(e) => handleMouseEnter(e, lens.id)}
                    onMouseLeave={handleMouseLeave}
                    onMouseMove={handleMouseMove}
                    onClick={(e) => {
                      if ((e.target as HTMLElement)?.closest('a')) return;
                      if (
                        typeof window !== 'undefined' &&
                        window.matchMedia('(hover: hover) and (pointer: fine)').matches
                      ) {
                        handleCardClick(lens.id);
                      }
                    }}
                    data-lens={lens.id}
                    className={`group relative rounded-[32px] p-[2px] transition-spring flex flex-col h-full lg:hover:-translate-y-2 lg:cursor-pointer border overflow-hidden z-10 ${
                      isActive
                        ? `bg-gradient-to-b from-white/[0.12] to-white/0 border-transparent ${styles.specCard}`
                        : 'bg-gradient-to-b from-white/[0.08] to-white/0 border-white/[0.08] shadow-[0_10px_30px_rgba(0,0,0,0.35)] hover:shadow-[0_20px_45px_rgba(0,0,0,0.5)]'
                    }`}
                  >
                    {/* Dynamic Mouse Spotlight Glow */}
                    <div data-lens={lens.id} className={styles.spotlightGlow} />
                    <div className="relative rounded-[30px] p-5 lg:p-6 flex flex-col h-full bg-[#0c0e16] backdrop-blur-2xl transition-spring shadow-[inset_0_1px_1px_rgba(255,255,255,0.07),0_8px_24px_rgba(0,0,0,0.4)] z-10">
                      {/* Badge */}
                      <div className="flex items-center justify-between mb-4">
                        <span
                          className={`inline-flex items-center px-3 py-1 rounded-full text-xs sm:text-sm font-extrabold uppercase tracking-wider border ${lens.twBadgeBg} ${lens.twBadgeText} ${lens.twBadgeBorder}`}
                        >
                          {lens.badge}
                        </span>
                      </div>

                      {/* Lens Name */}
                      <div className="mb-4 min-h-[64px]">
                        <p className="text-xs sm:text-sm text-primary font-bold uppercase tracking-wider mb-1">
                          {lens.manufacturer} · {lens.type}
                        </p>
                        <h3 className="font-display text-lg sm:text-xl lg:text-2xl font-semibold text-white">
                          {lens.name}
                        </h3>
                      </div>

                      {/* Specs bars */}
                      <div className="space-y-4 mb-6">
                        {lens.specs.map((spec) => (
                          <div key={spec.label} className="space-y-1.5">
                            <div className="flex justify-between items-baseline text-[14.5px] sm:text-sm gap-2">
                              <span className="text-slate-100 font-semibold min-w-0">
                                {spec.label}
                              </span>
                              <span className={`font-bold shrink-0 text-right ${lens.twColor}`}>
                                {spec.value}
                              </span>
                            </div>
                            <div
                              className="h-2 bg-black/50 border border-white/10 shadow-[inset_0_1px_2px_rgba(0,0,0,0.5)] rounded-full overflow-hidden"
                              role="progressbar"
                              aria-valuenow={spec.score}
                              aria-valuemin={0}
                              aria-valuemax={100}
                              aria-label={`${spec.label} score`}
                            >
                              <div
                                className={`h-full rounded-full transition-spring opacity-95 ${lens.twSpecBar}`}
                                style={{ width: `${spec.score}%` }}
                              />
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Highlights */}
                      <ul className="space-y-3 mb-6 flex-1">
                        {lens.highlights.map((h) => (
                          <li
                            key={h}
                            className="flex items-start gap-2.5 text-sm sm:text-base text-slate-200 font-medium leading-relaxed"
                          >
                            <AppIcon
                              name="CheckCircleIcon"
                              size={16}
                              className={`mt-0.5 shrink-0 ${lens.twColor}`}
                            />
                            <span>{renderFootnoteText(h)}</span>
                          </li>
                        ))}
                      </ul>

                      {/* Best for */}
                      <div className="border-t border-white/[0.08] pt-5 mb-5 lg:min-h-[136px] flex flex-col justify-start">
                        <p className="text-xs sm:text-sm font-bold uppercase tracking-wider text-primary mb-1.5">
                          Best for
                        </p>
                        <p className="text-[15px] sm:text-sm text-slate-200 font-normal leading-relaxed">
                          {lens.bestFor}
                        </p>
                      </div>

                      {lens.id === 'panoptix' ? (
                        <Link
                          href="/panoptix-pro"
                          data-lens={lens.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            trackEvent({
                              action: 'panoptix_spec_card_cta_click',
                              category: 'Navigation',
                              label: 'PanOptix Spec CTA to /panoptix-pro',
                            });
                          }}
                          className={`mt-auto w-full h-[48px] px-4 rounded-xl text-[13px] xl:text-sm font-bold text-center whitespace-nowrap transition-all duration-300 active:scale-[0.97] flex items-center justify-center gap-2 border touch-manipulation relative overflow-hidden group/cta focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${styles.ctaButton}`}
                        >
                          <span>PanOptix Pro Guide</span>
                          <svg
                            data-lens={lens.id}
                            className={`w-3.5 h-3.5 transform transition-transform duration-300 shrink-0 ${styles.ctaArrow}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </svg>
                        </Link>
                      ) : lens.id === 'vivity' ? (
                        <Link
                          href="/clareon-vivity"
                          data-lens={lens.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            trackEvent({
                              action: 'vivity_spec_card_cta_click',
                              category: 'Navigation',
                              label: 'Vivity Spec CTA to /clareon-vivity',
                            });
                          }}
                          className={`mt-auto w-full h-[48px] px-4 rounded-xl text-[13px] xl:text-sm font-bold text-center whitespace-nowrap transition-all duration-300 active:scale-[0.97] flex items-center justify-center gap-2 border touch-manipulation relative overflow-hidden group/cta focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${styles.ctaButton}`}
                        >
                          <span>Clareon Vivity Guide</span>
                          <svg
                            data-lens={lens.id}
                            className={`w-3.5 h-3.5 transform transition-transform duration-300 shrink-0 ${styles.ctaArrow}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </svg>
                        </Link>
                      ) : lens.id === 'puresee' ? (
                        <Link
                          href="/tecnis-puresee"
                          data-lens={lens.id}
                          onClick={(e) => {
                            e.stopPropagation();
                            trackEvent({
                              action: 'puresee_spec_card_cta_click',
                              category: 'Navigation',
                              label: 'PureSee Spec CTA to /tecnis-puresee',
                            });
                          }}
                          className={`mt-auto w-full h-[48px] px-4 rounded-xl text-[13px] xl:text-sm font-bold text-center whitespace-nowrap transition-all duration-300 active:scale-[0.97] flex items-center justify-center gap-2 border touch-manipulation relative overflow-hidden group/cta focus-visible:ring-2 focus-visible:ring-[#00a3ff] focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${styles.ctaButton}`}
                        >
                          <span>TECNIS PureSee Guide</span>
                          <svg
                            data-lens={lens.id}
                            className={`w-3.5 h-3.5 transform transition-transform duration-300 shrink-0 ${styles.ctaArrow}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </svg>
                        </Link>
                      ) : (
                        <a
                          href="#booking"
                          data-lens={lens.id}
                          onClick={(e) => {
                            e.preventDefault();
                            e.stopPropagation();
                            window.dispatchEvent(
                              new CustomEvent('select-lens', { detail: lens.id })
                            );
                            try {
                              sessionStorage.setItem('preselect-lens', lens.id);
                            } catch {
                              // ignore in SSR or restricted storage
                            }
                            smoothScrollToElement('booking');
                            updateUrlHash('booking');
                          }}
                          className={`mt-auto w-full h-[48px] px-4 rounded-xl text-[13px] xl:text-sm font-bold text-center whitespace-nowrap transition-all duration-300 active:scale-[0.97] flex items-center justify-center gap-2 border touch-manipulation relative overflow-hidden group/cta focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${styles.ctaButton}`}
                        >
                          <span>Evaluate Monofocal</span>
                          <svg
                            data-lens={lens.id}
                            className={`w-3.5 h-3.5 transform transition-transform duration-300 shrink-0 ${styles.ctaArrow}`}
                            fill="none"
                            stroke="currentColor"
                            viewBox="0 0 24 24"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M14 5l7 7m0 0l-7 7m7-7H3"
                            />
                          </svg>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {/* Legend / FAQ */}
        <div className="mt-12 sm:mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
          {[
            {
              title: 'One Permanent Window',
              desc: 'Your clouded lens is replaced only once [4]. Upgrading now ends decades of swapping between computer and reading glasses.',
              icon: 'EyeIcon',
            },
            {
              title: 'Engineered for Night Confidence',
              desc: 'Ring-free EDOF designs (Vivity & PureSee) preserve monofocal-like headlight clarity on dark New Jersey highways [2, 3].',
              icon: 'MoonIcon',
            },
            {
              title: 'Verified by 3D Biometry',
              desc: 'Dr. Marano and Dr. Raouf map your cornea and macula first, recommending an upgrade only when your eyes will thrive.',
              icon: 'SparklesIcon',
            },
          ].map((item, i) => (
            <div
              key={i}
              className="glass-card border border-white/[0.05] bg-white/[0.01] hover:border-primary/20 hover:bg-white/[0.03] rounded-2xl p-5 sm:p-6 transition-all duration-500 relative overflow-hidden group"
            >
              {/* Radial background hover glow */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-primary/5 rounded-full blur-2xl pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-700" />

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center shrink-0 border border-primary/10 group-hover:border-primary/30 group-hover:bg-primary/20 transition-all duration-500">
                  <AppIcon name={item.icon} size={18} className="text-primary" />
                </div>
                <div className="space-y-1">
                  <h4 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors duration-300">
                    {item.title}
                  </h4>
                  <p className="text-xs text-muted-foreground leading-relaxed font-light">
                    {renderFootnoteText(item.desc)}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Toric Astigmatism Section */}
        <div className="mt-12 sm:mt-16 glass-card border border-primary/20 bg-primary/5 rounded-[2rem] p-6 sm:p-10 flex flex-col items-center text-center gap-6 relative overflow-hidden max-w-[1200px] mx-auto w-full">
          {/* Subtle gold glow inside */}
          <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-[60px] pointer-events-none" />
          <div className="space-y-4 max-w-full w-full">
            <h4 className="font-display text-lg sm:text-xl lg:text-2xl font-semibold text-foreground text-center">
              Laser-Aligned Astigmatism Correction:{' '}
              <span className="text-primary font-bold">Digital Toric Optics</span> Included at{' '}
              <span className="text-primary font-bold">$0 Extra</span>
            </h4>
            <p className="text-base sm:text-lg text-white leading-relaxed font-normal text-left sm:text-center max-w-4xl mx-auto">
              {renderFootnoteText(
                'Because LENSAR ALLY® maps your iris in 3D before surgery [7], Dr. Marano and Dr. Raouf align custom Toric optics to the exact degree, included at $0 additional upgrade fee with every Clareon® Vivity®, PanOptix® Pro, and TECNIS PureSee™ lens. (Single-focus Toric monofocals carry a separate fee above standard Medicare coverage [8].)'
              )}
            </p>
          </div>
        </div>

        {/* Interactive Quiz Bridge Banner */}
        <div className="mt-10 p-6 sm:p-8 rounded-3xl bg-gradient-to-r from-primary/[0.12] via-primary/[0.04] to-transparent border border-primary/30 flex flex-col sm:flex-row items-center justify-between gap-6 shadow-[0_8px_32px_rgba(0,0,0,0.4)]">
          <div className="text-center sm:text-left">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary mb-2">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
              Not Sure Which Lens Fits Your Routine?
            </span>
            <h4 className="font-display text-xl sm:text-2xl font-light text-foreground">
              Take the{' '}
              <span className="font-semibold text-gradient-primary">60-Second Lens Match Quiz</span>
            </h4>
            <p className="text-sm text-muted-foreground mt-1 max-w-xl leading-relaxed">
              Answer 3 quick lifestyle questions to discover whether PanOptix Pro, Clareon Vivity,
              or TECNIS PureSee is engineered for your daily routine.
            </p>
          </div>
          <Link
            href="/#lens-quiz"
            onClick={(e) => {
              e.preventDefault();
              const quizEl = document.getElementById('lens-quiz');
              if (quizEl) {
                smoothScrollToElement('lens-quiz');
                updateUrlHash('lens-quiz');
              } else {
                router.push('/#lens-quiz');
              }
              trackEvent({
                action: 'lens_bridge_quiz_click',
                category: 'Engagement',
                label: 'Bridge CTA - Interactive Quiz',
              });
            }}
            className="inline-flex items-center justify-center gap-2.5 px-6 py-3 rounded-full bg-primary text-[#000000] font-bold text-sm hover:bg-accent transition-all duration-300 shadow-md hover:shadow-primary/20 shrink-0 min-h-[48px] touch-manipulation focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
          >
            <span>Start Lens Quiz</span>
            <AppIcon name="ArrowRightIcon" size={16} />
          </Link>
        </div>

        <p className="text-center text-xs sm:text-sm text-white/90 mt-8 sm:mt-10 max-w-4xl mx-auto px-4 uppercase tracking-[0.08em] leading-relaxed font-medium">
          Simulations are for educational purposes only. Chart ratings reflect published clinical
          data (PanOptix: 13-study meta-analysis of 513 patients on the original PanOptix platform
          while Pro studies mature; Vivity: Alcon FDA data; PureSee: J&amp;J MedTech FDA data).
          Individual outcomes vary; a 3D surgeon evaluation with Dr. Marano or Dr. Raouf is required
          for diagnosis and treatment planning.
        </p>
      </div>
    </section>
  );
}
