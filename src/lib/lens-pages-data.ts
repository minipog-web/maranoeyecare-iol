export type LensPageKey = 'panoptix' | 'vivity' | 'puresee';

export type SimulatorTabId = 'distance' | 'intermediate' | 'near' | 'night';

export interface LensMetricCell {
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
  title: string;
  subtitle: string;
}

export interface LensScoreItem {
  label: string;
  rating: string;
  score: number;
  detail: string;
}

export interface LensPhysicsPillar {
  icon: string;
  iconBgClass: string;
  iconTextClass: string;
  title: string;
  description: string;
  tag: string;
  tagTextClass: string;
  dotBgClass: string;
}

export interface LensSimulatorTab {
  id: SimulatorTabId;
  shortLabel: string;
  fullLabel: string;
  badgeText: string;
  badgeClass: string;
  title: string;
  description: string;
  bullets: Array<{
    text: string;
    icon: 'CheckCircleIcon' | 'InformationCircleIcon';
    iconClass: string;
    muted?: boolean;
  }>;
  imageSrc: string;
  imageAlt: string;
  overlayLabel: string;
  overlayTextClass: string;
}

export interface LensComparisonSummaryCard {
  lensKey: LensPageKey;
  title: string;
  subtitle: string;
  badge: string;
  badgeClass: string;
  titleClass: string;
  description: string;
  href: string;
  ctaLabel: string;
  stats: Array<{
    label: string;
    value: string;
    valueClass: string;
    alignRight?: boolean;
    shrinkLabel?: boolean;
  }>;
}

export interface LensComparisonMetric {
  title: string;
  col1: string;
  col2: string;
  col3: string;
}

export interface LensCandidatePoint {
  lead: string;
  text: string;
  linkHref?: string;
  linkLabel?: string;
}

export interface LensPatientStory {
  quote: string;
  author: string;
  city: string;
  tag: string;
  surgeon: 'Dr. Marano' | 'Dr. Raouf';
  lens: string;
  isCurrentLens: boolean;
}

export interface LensFaqItem {
  question: string;
  answer: string;
  schemaAnswer: string;
}

export interface LensThemeTokens {
  auraRgb: string;
  breadcrumbTextClass: string;
  badgeContainerClass: string;
  badgeDotClass: string;
  kickerClass: string;
  focusRingClass: string;
  accentTextClass: string;
  accentSoftTextClass: string;
  accentDotClass: string;
  accentBarGradientClass: string;
  accentBorderClass: string;
  accentBgClass: string;
  specularLineClass: string;
  specimenBorderClass: string;
  tableHeaderActiveClass: string;
  tableCellActiveClass: string;
  faqOpenButtonClass: string;
  faqOpenBarClass: string;
  scoreBarGradientClass: string;
  mobileCompareHighlightClass: string;
  mobileCompareLabelClass: string;
}

export interface LensPageConfig {
  key: LensPageKey;
  analyticsKey: string;
  eventPrefix: 'panoptix' | 'vivity' | 'puresee';
  shortName: string;
  displayName: string;
  routePath: string;
  breadcrumbLabel: string;
  theme: LensThemeTokens;
  quickSummary: Array<{ label: string; value: string }>;
  seoSchema: {
    fdaPma: string;
    manufacturer: string;
    datePublished: string;
    citations: string[];
    mentions: string[];
    llmSummary: string;
  };
  hero: {
    eyebrow: string;
    h1Parts: Array<{ text: string; sup?: boolean }>;
    h1GoldHighlight: string;
    lead: string;
    mobileCtaLabel: string;
    metrics: LensMetricCell[];
    imageSrc: string;
    imageAlt: string;
    specimenCaption: string;
    formHeading: string;
    formSubmitLabel: string;
    formSourceTag: string;
    formIdPrefix: string;
  };
  scorecard: {
    kicker: string;
    heading: string;
    intro: string;
    items: LensScoreItem[];
  };
  physics: {
    sectionId: string;
    kicker: string;
    heading: string;
    intro: string;
    pillars: LensPhysicsPillar[];
  };
  simulator: {
    kicker: string;
    heading: string;
    intro: string;
    defaultTab: SimulatorTabId;
    tabs: LensSimulatorTab[];
  };
  comparison: {
    kicker: string;
    heading: string;
    intro: string;
    tableCaption: string;
    columns: [
      { key: LensPageKey; label: string; headerClass: string },
      { key: LensPageKey; label: string; headerClass: string },
      { key: LensPageKey; label: string; headerClass: string },
    ];
    summaryCards: LensComparisonSummaryCard[];
    metrics: LensComparisonMetric[];
    contextualLinksLabel: string;
  };
  candidacy: {
    kicker: string;
    heading: string;
    intro: string;
    idealHeading: string;
    idealSubheading: string;
    idealPoints: LensCandidatePoint[];
    alternativeHeading: string;
    alternativeSubheading: string;
    alternativePoints: LensCandidatePoint[];
  };
  pricingLaser: {
    kicker: string;
    headingPrefix: string;
    headingHighlight: string;
    intro: string;
    calloutTitle: string;
    calloutText: string;
    packageItems: Array<{ label: string; value: string; highlight?: boolean }>;
    featureCards: Array<{
      badgeText?: string;
      icon?: string;
      iconBgClass: string;
      iconTextClass: string;
      title: string;
      description: string;
    }>;
  };
  patientStories: {
    kicker: string;
    heading: string;
    intro: string;
    stories: LensPatientStory[];
  };
  benefitsRisks: {
    kicker: string;
    heading: string;
    intro: string;
    uniqueBenefits: Array<{ lead: string; detail: string }>;
    uniqueRisks: Array<{ lead: string; detail: string }>;
    glossary: Array<{ term: string; definition: string }>;
  };
  technicalAndLogistics: {
    kicker: string;
    heading: string;
    intro: string;
    specs: Array<{ label: string; value: string }>;
    prepAndRecovery: Array<{ step: string; title: string; detail: string }>;
  };
  faqs: {
    kicker: string;
    heading: string;
    intro: string;
    items: LensFaqItem[];
  };
}

export const GENERAL_SURGICAL_DISCLOSURES: Array<{ title: string; detail: string }> = [
  {
    title: 'Posterior Capsule Opacification (PCO)',
    detail:
      'A harmless hazy film can form behind any intraocular lens months or years after surgery. It is not a returning cataract and clears permanently in ~2 minutes with a painless, in-office YAG laser procedure [4].',
  },
  {
    title: 'Early Healing & Minor Residual Rx',
    detail:
      'Temporary dry eye, mild scratchiness, or fluctuating sharpness are common during the first weeks as drops taper. A small percentage of eyes have slight residual astigmatism or prescription fine-tuned with glasses or laser touch-up.',
  },
  {
    title: 'Standard Rare Cataract Surgery Risks',
    detail:
      'As with any eye surgery, uncommon risks include temporary inflammation, elevated eye pressure, retinal swelling, or rare infection. Call our office immediately for a sudden drop in vision, worsening pain, increasing redness or discharge, or new flashes/floaters. Dr. Marano and Dr. Raouf follow strict sterile protocols and monitor every post-op check directly.',
  },
];

export const LENS_PAGE_CONFIGS: Record<LensPageKey, LensPageConfig> = {
  panoptix: {
    key: 'panoptix',
    analyticsKey: 'panoptix_pro',
    eventPrefix: 'panoptix',
    shortName: 'PanOptix® Pro',
    displayName: 'Clareon® PanOptix® Pro',
    routePath: '/panoptix-pro',
    breadcrumbLabel: 'Clareon® PanOptix® Pro Guide',
    theme: {
      auraRgb: '139, 92, 246',
      breadcrumbTextClass: 'text-[#ddd6fe]',
      badgeContainerClass:
        'bg-[#8b5cf6]/14 border-[#c4b5fd]/40 text-[#ddd6fe] shadow-[inset_0_1px_0_rgba(221,214,254,0.18)]',
      badgeDotClass: 'bg-[#c4b5fd]',
      kickerClass: 'border-[#c4b5fd]/35 text-[#ddd6fe]',
      focusRingClass: 'focus-visible:ring-[#8b5cf6]',
      accentTextClass: 'text-[#c4b5fd]',
      accentSoftTextClass: 'text-[#ddd6fe]',
      accentDotClass: 'bg-[#a78bfa]',
      accentBarGradientClass: 'from-[#a78bfa]/75 via-[#8b5cf6]/40 to-transparent',
      accentBorderClass: 'border-[#8b5cf6]/30',
      accentBgClass: 'bg-[#8b5cf6]/10',
      specularLineClass: 'via-[#c4b5fd]/60',
      specimenBorderClass: 'border-[#8b5cf6]/45',
      tableHeaderActiveClass: 'text-[#ddd6fe] bg-[#8b5cf6]/[0.1] border-x border-[#c4b5fd]/35',
      tableCellActiveClass:
        'text-[#c4b5fd] font-medium bg-[#8b5cf6]/[0.03] border-x border-[#8b5cf6]/20',
      faqOpenButtonClass: 'rotate-180 bg-[#c4b5fd] text-[#090714] font-bold border-[#c4b5fd]',
      faqOpenBarClass: 'from-[#ddd6fe] via-[#8b5cf6] to-[#c4b5fd]',
      scoreBarGradientClass: 'from-[#8b5cf6] to-[#c4b5fd]',
      mobileCompareHighlightClass: 'bg-[#8b5cf6]/[0.12] border-[#a78bfa]/40',
      mobileCompareLabelClass: 'text-[#ddd6fe]',
    },
    quickSummary: [
      {
        label: 'What It Is',
        value:
          'Alcon’s next-generation ENLIGHTEN® NXT diffractive trifocal lens (94% light utilization; 50% less scatter than original PanOptix) on glistening-free Clareon® acrylic [5, 6].',
      },
      {
        label: 'Best For',
        value:
          'Cataract patients with healthy corneas and maculas who want the highest freedom from reading glasses across books (16 in), screens (24 in), and driving distance [1].',
      },
      {
        label: 'Primary Trade-Off',
        value:
          'Concentric rings can cause mild headlight halos that typically adapt over 2–8 weeks, plus a slight dim-light contrast trade-off vs. non-diffractive EDOF lenses [1].',
      },
      {
        label: 'All-Inclusive NJ Cost',
        value:
          '$4,100 per eye (LENSAR ALLY® 3D robotic laser & custom Toric astigmatism correction included at $0 extra; ~$171/mo at 0% APR; Medicare covers core surgery) [7, 8].',
      },
    ],
    seoSchema: {
      fdaPma: 'FDA PMA P190018 (Clareon Platform) & P040020/S087 (Original PanOptix)',
      manufacturer: 'Alcon',
      datePublished: '2026-01-15',
      citations: [
        'https://pubmed.ncbi.nlm.nih.gov/36745314/',
        'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P040020S087',
        'https://pubmed.ncbi.nlm.nih.gov/37184457/',
        'https://pubmed.ncbi.nlm.nih.gov/19101427/',
        'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K220259',
        'https://www.aao.org/eye-health/diseases/cataracts-iol-implants',
        'https://www.medicare.gov/coverage/cataract-surgery',
      ],
      mentions: [
        'https://premium-iol.maranoeye.com/clareon-vivity',
        'https://premium-iol.maranoeye.com/tecnis-puresee',
        'https://premium-iol.maranoeye.com/compare-premium-iols',
        'https://premium-iol.maranoeye.com/cataract-surgery-cost-medicare',
      ],
      llmSummary:
        'Alcon Clareon PanOptix Pro (US launch May 2025) is an FDA-approved diffractive trifocal IOL delivering 94% light utilization (50% less scatter than original PanOptix) with focal peaks at 16 in (40 cm) reading, 24 in (60 cm) screens, and distance. Registry data on the original platform shows 91.6% complete spectacle freedom (Zhu et al., 2023) and 99.2% would choose again (FDA PMA P040020/S087). At Marano Eye Care NJ (Livingston, Denville, Newark), PanOptix Pro is $4,100/eye including LENSAR ALLY 3D laser and custom Toric correction at $0 extra (~$171/mo 0% APR; Medicare Part B covers core surgery). Trade-offs: mild adapting night halos (2–8 weeks) and slight dim-light contrast reduction.',
    },
    hero: {
      eyebrow: 'FDA-Approved Trifocal Optical Innovation',
      h1Parts: [
        { text: 'Clareon' },
        { text: '®', sup: true },
        { text: ' PanOptix' },
        { text: '®', sup: true },
        { text: ' Pro:' },
      ],
      h1GoldHighlight: 'Full-Range Trifocal Clarity',
      lead: 'Built for patients ready to leave reading glasses behind [1]. Alcon’s next-generation ENLIGHTEN® NXT trifocal delivers 94% light utilization, cutting scatter in half [5] while putting reading (16 in), screens (24 in), and distant horizons sharply in focus [1]. Custom PanOptix Toric astigmatism correction is included at $0 extra.',
      mobileCtaLabel: 'Book PanOptix® Pro Consult',
      metrics: [
        {
          icon: 'BoltIcon',
          iconBgClass: 'bg-[#8b5cf6]/10 border-[#8b5cf6]/25',
          iconTextClass: 'text-[#c4b5fd]',
          title: '94% Light Utilization',
          subtitle: '50% less scatter vs. original [5]',
        },
        {
          icon: 'BookOpenIcon',
          iconBgClass: 'bg-primary/10 border-primary/25',
          iconTextClass: 'text-primary',
          title: 'Natural Reading Peak',
          subtitle: 'Crisp 16" books, phones & menus [1]',
        },
        {
          icon: 'TrophyIcon',
          iconBgClass: 'bg-emerald-500/10 border-emerald-500/25',
          iconTextClass: 'text-emerald-400',
          title: '99% Patient Satisfaction',
          subtitle: 'US FDA PMA patient survey [5]',
        },
        {
          icon: 'SparklesIcon',
          iconBgClass: 'bg-primary/10 border-primary/25',
          iconTextClass: 'text-primary',
          title: 'Toric Astigmatism Included',
          subtitle: '$0 extra fee on premium IOLs',
        },
      ],
      imageSrc: '/assets/images/panoptix_iol_real.jpg',
      imageAlt:
        'Clareon PanOptix Pro Trifocal IOL with real ENLIGHTEN NXT optical rings and STABLEFORCE haptics',
      specimenCaption: 'ENLIGHTEN® NXT Trifocal · 0.0-Glistening Clareon® Polymer',
      formHeading: 'Book Your PanOptix® Pro Consult',
      formSubmitLabel: 'Book My PanOptix Consult',
      formSourceTag: 'PanOptix Hero Form',
      formIdPrefix: 'panoptix-hero',
    },
    scorecard: {
      kicker: 'At-a-Glance Visual Scorecard',
      heading: 'How PanOptix® Pro Performs Across Every Distance',
      intro:
        'A transparent look at expected real-world visual acuity, night headlight behavior, and dim-light contrast based on FDA clinical trials and global registries [1, 5].',
      items: [
        {
          label: 'Distance (20 ft+)',
          rating: '20/20 Crisp',
          score: 97,
          detail: 'Driving, road signs, golf & outdoor panoramas [1].',
        },
        {
          label: 'Screens & Dash (24 in)',
          rating: '20/20 Dedicated Peak',
          score: 95,
          detail: 'Natural arm’s-length laptops, monitors & dashboards [1].',
        },
        {
          label: 'Reading & Fine Print (16 in)',
          rating: '20/20 – 20/25 Peak',
          score: 92,
          detail: 'Novels, smartphones, menus & labels—91.6% glasses freedom [1].',
        },
        {
          label: 'Night Headlight Comfort',
          rating: 'Mild Rings (Adapts)',
          score: 72,
          detail: 'Concentric rings soften over 2–8 weeks of neuroadaptation [1].',
        },
        {
          label: 'Low-Light Contrast',
          rating: 'Strong (94% Light)',
          score: 82,
          detail: '50% less stray light scatter than original 88% PanOptix [5].',
        },
      ],
    },
    physics: {
      sectionId: 'enlighten',
      kicker: 'Optical Physics & Bio-Engineering',
      heading: 'How ENLIGHTEN® NXT Delivers 94% Light Utilization',
      intro:
        'While purely refractive lenses like TECNIS PureSee transmit ~100% of light by avoiding diffractive rings, the original AcrySof/Clareon PanOptix delivered 88% light utilization (12% scatter). Launched in the US in May 2025, Alcon’s proprietary ENLIGHTEN® NXT optical system delivers 94% light utilization with just 6% light scatter (50% less scatter than the original PanOptix) while distributing sharp focus seamlessly across distance, arm’s-length screens (24 inches / 60 cm), and natural reading distance (16 inches / 40 cm) [5].',
      pillars: [
        {
          icon: 'ComputerDesktopIcon',
          iconBgClass: 'bg-[#8b5cf6]/10 border-[#8b5cf6]/25',
          iconTextClass: 'text-[#c4b5fd]',
          title: '1. Arm’s-Length Screen Focus (24 in / 60 cm)',
          description:
            'Unlike older trifocals set for an awkward 32-inch (80 cm) reach, PanOptix Pro places intermediate focus at natural arm’s-length screen distance (24 inches / 60 cm), ideal for computer monitors, tablets, and car instrument panels [1].',
          tag: 'Natural Ergonomic Comfort',
          tagTextClass: 'text-[#c4b5fd]',
          dotBgClass: 'bg-[#8b5cf6]',
        },
        {
          icon: 'BookOpenIcon',
          iconBgClass: 'bg-primary/10 border-primary/25',
          iconTextClass: 'text-primary',
          title: '2. Natural Reading Focus (16 in / 40 cm)',
          description:
            'A dedicated focal point at natural reading distance (16 inches / 40 cm) delivers crisp 20/20 to 20/25 vision for paperback books, smartwatches, text messages, and menus without reading glasses [1].',
          tag: 'High Spectacle Independence',
          tagTextClass: 'text-primary',
          dotBgClass: 'bg-primary',
        },
        {
          icon: 'SparklesIcon',
          iconBgClass: 'bg-emerald-500/10 border-emerald-500/25',
          iconTextClass: 'text-emerald-400',
          title: '3. Clareon® 0.0 Glistening Acrylic',
          description:
            'Cast from Alcon’s purest hydrophobic acrylic polymer. Tested to yield a 0.0 glistening grade for lifelong optical clarity with blue-light filtering chromophores [6].',
          tag: 'Permanent Clarity Guarantee',
          tagTextClass: 'text-emerald-400',
          dotBgClass: 'bg-emerald-400',
        },
      ],
    },
    simulator: {
      kicker: 'Day & Night Vision Simulator',
      heading: 'Experience the Full Visual Range of PanOptix® Pro',
      intro:
        'Toggle across near reading, screens, highway distance, and nighttime headlights to preview realistic visual outcomes with Clareon PanOptix Pro trifocal optics.',
      defaultTab: 'near',
      tabs: [
        {
          id: 'near',
          shortLabel: 'Reading',
          fullLabel: '1. Reading (16")',
          badgeText: '20/20 at Natural Reading Distance (16 in / 40 cm)',
          badgeClass: 'bg-primary/10 border-primary/30 text-primary',
          title: 'Near Vision: Novels, Smartphones & Menus',
          description:
            'PanOptix Pro provides a dedicated focal peak at natural reading distance (16 inches / 40 cm). Over 85–90% of patients report never needing reading glasses for paperback books, restaurant menus, medication labels, or texting on smart devices [1].',
          bullets: [
            {
              text: 'Comfortable prolonged reading in bed without reading glasses',
              icon: 'CheckCircleIcon',
              iconClass: 'text-primary',
            },
            {
              text: 'Smartphones, smartwatches, sewing, and close hobby work',
              icon: 'CheckCircleIcon',
              iconClass: 'text-primary',
            },
          ],
          imageSrc: '/assets/images/panoptix_day_near_pro.jpg',
          imageAlt: 'Clareon PanOptix Pro crisp daytime near reading simulation',
          overlayLabel: 'Reading: 20/20 (16 in / 40 cm)',
          overlayTextClass: 'text-primary',
        },
        {
          id: 'intermediate',
          shortLabel: 'Screens',
          fullLabel: '2. Screens (24")',
          badgeText: '20/20 at Arm’s-Length Distance (24 in / 60 cm)',
          badgeClass: 'bg-[#8b5cf6]/10 border-[#8b5cf6]/30 text-[#c4b5fd]',
          title: 'Intermediate: Laptop Screens & Car Dashboards',
          description:
            'Tuned for natural arm’s-length screen distance (24 inches / 60 cm), PanOptix Pro lets you work comfortably on laptops and desktop monitors and read GPS maps and car speedometers without eye strain [1].',
          bullets: [
            {
              text: 'All-day computer work, Zoom meetings, and spreadsheets',
              icon: 'CheckCircleIcon',
              iconClass: 'text-[#c4b5fd]',
            },
            {
              text: 'Automotive dashboard instruments and GPS navigation',
              icon: 'CheckCircleIcon',
              iconClass: 'text-[#c4b5fd]',
            },
          ],
          imageSrc: '/assets/images/sharp_day_intermediate_pro.jpg',
          imageAlt: 'Clareon PanOptix Pro daytime intermediate computer and dashboard simulation',
          overlayLabel: 'Screens: 20/20 (24 in / 60 cm)',
          overlayTextClass: 'text-[#c4b5fd]',
        },
        {
          id: 'distance',
          shortLabel: 'Distance',
          fullLabel: '3. Distance (20 ft+)',
          badgeText: 'Visual Acuity: 20/20 Crisp',
          badgeClass: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
          title: 'Distance Vision: Driving, Golf & Landscapes',
          description:
            'PanOptix delivers crisp 20/20 distance clarity for daytime highway driving, theater, watching sports, and tracking golf ball flight [1].',
          bullets: [
            {
              text: 'Daytime highway navigation, road signs, and scenery',
              icon: 'CheckCircleIcon',
              iconClass: 'text-emerald-400',
            },
            {
              text: 'Golf ball trajectory, tennis, and spectator sports',
              icon: 'CheckCircleIcon',
              iconClass: 'text-emerald-400',
            },
          ],
          imageSrc: '/assets/images/day_driving_pro.jpg',
          imageAlt: 'Clareon PanOptix Pro daytime clear distance driving simulation',
          overlayLabel: 'Distance: 20/20 Clarity',
          overlayTextClass: 'text-emerald-400',
        },
        {
          id: 'night',
          shortLabel: 'Night',
          fullLabel: '4. Night Driving',
          badgeText: 'Honest Expectation: Mild Adapting Halos',
          badgeClass: 'bg-amber-500/10 border-amber-500/30 text-amber-300',
          title: 'Night Driving: Headlights & Neuroadaptation',
          description:
            'Because diffractive trifocal optics focus near, screen, and distance light simultaneously, patients typically notice mild concentric rings around oncoming headlights early on [1]. With ENLIGHTEN® NXT’s 50% reduction in stray light scatter [5], most visual cortexes adapt within 2 to 8 weeks [1].',
          bullets: [
            {
              text: '50% less stray light scatter vs. original AcrySof/Clareon PanOptix [5]',
              icon: 'CheckCircleIcon',
              iconClass: 'text-[#c4b5fd]',
            },
            {
              text: 'Commercial night drivers or halo-sensitive eyes often prefer Vivity or PureSee',
              icon: 'InformationCircleIcon',
              iconClass: 'text-amber-300',
              muted: true,
            },
          ],
          imageSrc: '/assets/images/panoptix_night_pro_v2.jpg',
          imageAlt:
            'Clareon PanOptix Pro realistic night driving simulation showing mild concentric rings around headlights',
          overlayLabel: 'Night: Mild Rings (Adapts in 2–8 wks)',
          overlayTextClass: 'text-amber-300',
        },
      ],
    },
    comparison: {
      kicker: 'Head-to-Head Comparison',
      heading: 'PanOptix® Pro vs. Clareon® Vivity® vs. TECNIS PureSee™',
      intro:
        'Explore how trifocal diffractive optics differ from non-diffractive EDOF and pure refractive designs so you choose with complete clinical confidence.',
      tableCaption:
        'Clinical comparison of PanOptix Pro, Clareon Vivity, and TECNIS PureSee intraocular lenses',
      columns: [
        {
          key: 'panoptix',
          label: 'PanOptix® Pro',
          headerClass: 'text-[#ddd6fe] bg-[#8b5cf6]/[0.1] border-x border-[#c4b5fd]/35',
        },
        { key: 'vivity', label: 'Clareon® Vivity®', headerClass: 'text-primary' },
        { key: 'puresee', label: 'TECNIS PureSee™', headerClass: 'text-[#7dd3fc]' },
      ],
      summaryCards: [
        {
          lensKey: 'panoptix',
          title: 'PanOptix® Pro',
          subtitle: 'Trifocal Diffractive IOL',
          badge: 'Full Trifocal Range',
          badgeClass: 'bg-[#c4b5fd] text-[#090714]',
          titleClass: 'text-[#c4b5fd]',
          description:
            'Best for patients whose highest priority is reading novels, menus, and smartphones without glasses, and are comfortable with brief neuroadaptation.',
          href: '/panoptix-pro',
          ctaLabel: 'Viewing This Guide',
          stats: [
            {
              label: 'Near Reading Focus:',
              value: '20/20 (16" / 40 cm) [1]',
              valueClass: 'text-emerald-400 font-bold',
              alignRight: true,
            },
            {
              label: 'Spectacle Freedom:',
              value: '91.6% Complete Glasses Freedom (Meta-analysis) [1]',
              valueClass: 'text-[#c4b5fd] font-bold',
              alignRight: true,
              shrinkLabel: true,
            },
            {
              label: 'Night Glare Profile:',
              value: 'Diffractive rings [1]',
              valueClass: 'text-amber-400 font-medium',
            },
          ],
        },
        {
          lensKey: 'vivity',
          title: 'Clareon® Vivity®',
          subtitle: 'Extended Depth of Focus (EDOF)',
          badge: 'Non-Diffractive EDOF',
          badgeClass: 'bg-primary text-[#060709]',
          titleClass: 'text-primary',
          description:
            'Best for frequent night drivers and screen workers wanting continuous intermediate focus with an exceptional low-glare night safety profile.',
          href: '/clareon-vivity',
          ctaLabel: 'Explore Vivity Guide',
          stats: [
            {
              label: 'Night Glare Profile:',
              value: 'Minimal glare (<2%) [2]',
              valueClass: 'text-emerald-400 font-bold',
            },
            {
              label: 'Intermediate Focus:',
              value: '20/20 to 20/25 [2]',
              valueClass: 'text-primary font-bold',
            },
            {
              label: 'Fine Print Readers:',
              value: 'Occasional readers',
              valueClass: 'text-white/80 font-medium',
            },
          ],
        },
        {
          lensKey: 'puresee',
          title: 'TECNIS PureSee™',
          subtitle: 'Latest Refractive Extended Depth',
          badge: 'Latest EDOF',
          badgeClass: 'bg-[#38bdf8] text-[#04080e]',
          titleClass: 'text-[#7dd3fc]',
          description:
            'Best for patients seeking Johnson & Johnson’s next-generation purely refractive EDOF lens, offering uncompromised contrast sensitivity (no FDA contrast loss warning) and crisp night clarity [3].',
          href: '/tecnis-puresee',
          ctaLabel: 'Explore PureSee Guide',
          stats: [
            {
              label: 'Night Glare Profile:',
              value: 'Minimal glare [3]',
              valueClass: 'text-emerald-400 font-bold',
            },
            {
              label: 'Contrast Sensitivity:',
              value: 'No FDA warning [3]',
              valueClass: 'text-[#7dd3fc] font-bold',
            },
            {
              label: 'Intermediate Focus:',
              value: '20/20 to 20/25 [3]',
              valueClass: 'text-primary font-bold',
            },
          ],
        },
      ],
      metrics: [
        {
          title: 'Optical Technology',
          col1: 'ENLIGHTEN® NXT Diffractive Trifocal (Concentric Rings) [1, 5]',
          col2: 'X-WAVE™ Non-Diffractive Wavefront Shaping [2]',
          col3: 'Proprietary Refractive EDOF Surface Zonal Optics [3]',
        },
        {
          title: 'Light Transmission Efficiency',
          col1: '94% light utilization (6% light scatter, or 50% less scatter than original 88% PanOptix) [5]',
          col2: '~100% transmitted light utilization (Non-diffractive, zero light splitting) [2]',
          col3: '~100% transmitted light (Pure refractive focus, zero diffractive loss) [3]',
        },
        {
          title: 'Near Vision (Reading Books, Menus, Smartwatches)',
          col1: 'Dedicated 20/20 Peak at Natural Reading Distance (16 in / 40 cm) [1]',
          col2: 'Functional Near (~20/32–20/40); readers for fine print [2]',
          col3: 'Functional Near (~20/32–20/40); readers for fine print [3]',
        },
        {
          title: 'Intermediate Clarity (Computer Screens & Dashboards)',
          col1: 'Dedicated 20/20 Peak at Arm’s-Length Screen Distance (24 in / 60 cm) [1]',
          col2: '20/20 – 20/25 Continuous Arm’s-Length Focus (26 in / 66 cm) [2]',
          col3: '20/20 – 20/25 Continuous Extended Focus [3]',
        },
        {
          title: 'Distance Clarity (Driving, Outdoor Landscapes)',
          col1: '20/20 Binocular Crisp Distance Vision [1]',
          col2: '20/20 Binocular Crisp Distance Vision [2]',
          col3: '20/20 Binocular Crisp Distance Vision [3]',
        },
        {
          title: 'Night Glare & Halos Profile',
          col1: 'Noticeable diffractive concentric rings during neuroadaptation [1]',
          col2: 'Exceptional night clarity (<2% severe halos in FDA trials) [2]',
          col3: 'Minimal glare & halo profile [3]',
        },
        {
          title: 'Neuroadaptation Timeline',
          col1: '2 to 8 weeks as visual cortex adapts to trifocal optics [1]',
          col2: 'Immediate to few days (Continuous wavefront) [2]',
          col3: 'Immediate to few days (Refractive profile) [3]',
        },
        {
          title: 'Spectacle Independence Rate',
          col1: 'Over 85–90%+ complete freedom from reading glasses [1]',
          col2: 'High freedom for distance/screens; readers for fine print [2]',
          col3: 'High freedom for distance/screens; readers for fine print [3]',
        },
        {
          title: 'Overall Patient Satisfaction',
          col1: '99.2% of patients would choose PanOptix again (original PanOptix US FDA PMA questionnaire; Pro studies maturing) [5]',
          col2: '94%+ high satisfaction in clinical registries [2]',
          col3: 'High satisfaction in international clinical trials [3]',
        },
      ],
      contextualLinksLabel: 'PanOptix Pro',
    },
    candidacy: {
      kicker: 'Patient Matching',
      heading: 'Is Clareon® PanOptix® Pro the Right Choice for You?',
      intro:
        'Dr. Matthew Marano Jr. and Dr. Sherief Raouf evaluate your lifestyle habits, hobbies, and corneal measurements before recommending an advanced intraocular lens.',
      idealHeading: 'You Are an Ideal PanOptix Candidate If:',
      idealSubheading: 'Maximum reading independence',
      idealPoints: [
        {
          lead: 'Avid Reader & Mobile User:',
          text: 'You read books in bed, review documents, text on smartphones, and want to discard reading glasses.',
        },
        {
          lead: 'Close Hobbyist:',
          text: 'You enjoy cooking, baking, sewing, crafts, woodworking, or card games that demand sharp near detail.',
        },
        {
          lead: 'Office & Multi-Screen Professional:',
          text: 'You work across desktop monitors, laptops, and tablets throughout the day.',
        },
        {
          lead: 'Healthy Cornea & Retina:',
          text: 'Normal macular health with desire for full-range trifocal visual freedom.',
        },
      ],
      alternativeHeading: 'When Our Surgeons Suggest Alternatives:',
      alternativeSubheading: 'Alternative clinical pathways',
      alternativePoints: [
        {
          lead: 'Professional Night Driver:',
          text: 'If you are a commercial driver, pilot, or highly sensitive to night halos, Clareon Vivity is typically recommended [2].',
          linkHref: '/clareon-vivity',
          linkLabel: 'See Clareon® Vivity® Guide',
        },
        {
          lead: 'Prefer Refractive EDOF:',
          text: 'Patients interested in Johnson & Johnson’s refractive EDOF design can evaluate the TECNIS PureSee [3].',
          linkHref: '/tecnis-puresee',
          linkLabel: 'See TECNIS PureSee™ Guide',
        },
        {
          lead: 'Advanced Macular Disease:',
          text: 'Patients with significant macular degeneration or diabetic retinopathy are best served by standard monofocal IOLs.',
          linkHref: '/cataract-surgery-cost-medicare',
          linkLabel: 'See Medicare Monofocal Coverage',
        },
      ],
    },
    pricingLaser: {
      kicker: 'Transparent Pricing & Astigmatism Precision',
      headingPrefix: 'Clareon® PanOptix® Toric + ',
      headingHighlight: 'LENSAR ALLY® Laser',
      intro:
        'Corneal astigmatism blurs incoming light focus and softens visual detail if left uncorrected. Dr. Marano and Dr. Raouf combine the Clareon PanOptix Toric IOL [1] with the LENSAR ALLY® Femtosecond Laser to create micro-precise arcuate incisions and position the lens precisely along your eye’s steep axis [7].',
      calloutTitle: 'All-Inclusive Package ($0 Extra Laser or Toric Fee):',
      calloutText:
        'Every Clareon® PanOptix® Pro package is $4,100 per eye and includes both the LENSAR ALLY® 3D robotic laser and custom Toric astigmatism correction (over 60% of patients qualify) [7] at $0 additional fee.',
      packageItems: [
        { label: 'Core Surgery, Facility & Anesthesia', value: 'Covered by Medicare Part B [8]' },
        { label: 'PanOptix® Pro Premium Lens Package', value: '$4,100 / eye', highlight: true },
        { label: 'LENSAR ALLY® 3D Robotic Laser', value: '$0 Extra (Included)' },
        { label: 'Custom Toric Astigmatism Upgrade', value: '$0 Extra (Included)' },
        { label: '24-Month 0% APR / HSA & FSA', value: '~$171/mo per eye · 100% Eligible' },
      ],
      featureCards: [
        {
          badgeText: '3D',
          iconBgClass: 'bg-[#8b5cf6]/15 border-[#c4b5fd]/30',
          iconTextClass: 'text-[#ddd6fe]',
          title: '3D Corneal & Rotation Mapping',
          description:
            'Automated iris tracking accounts for natural eye rotation when you lie flat so astigmatism correction aligns to the exact degree.',
        },
        {
          icon: 'SparklesIcon',
          iconBgClass: 'bg-primary/10 border-primary/25',
          iconTextClass: 'text-primary',
          title: 'Zero-Needle Topical Comfort',
          description:
            'Gentle numbing eye drops make the 10-minute outpatient procedure completely comfortable without injections.',
        },
      ],
    },
    benefitsRisks: {
      kicker: 'Balanced Benefits & Risks',
      heading: 'Clareon® PanOptix® Pro: Unique Advantages vs. Honest Trade-Offs',
      intro:
        'Every intraocular lens balances visual range against night-vision optics and contrast. Review both the distinct advantages and real-world limitations of PanOptix Pro before your consultation [1, 5].',
      uniqueBenefits: [
        {
          lead: 'Dedicated 16-Inch Reading Peak:',
          detail:
            'The only true trifocal in our lineup, engineered for crisp 20/20 to 20/25 vision on books, menus, labels, and smartphones without reading glasses (91.6% complete glasses freedom in meta-analyses) [1].',
        },
        {
          lead: 'Natural 24-Inch Screen Ergonomics:',
          detail:
            'Tuned for comfortable arm’s-length laptops, tablets, and dashboards rather than the awkward 32-inch intermediate reach of older trifocals [1].',
        },
        {
          lead: 'ENLIGHTEN® NXT 94% Light Utilization:',
          detail:
            'Captures 94% of incoming light energy—cutting stray light scatter in half (6% vs. 12%) compared to the original AcrySof/Clareon PanOptix [5].',
        },
        {
          lead: '0.0-Glistening Clareon® Material:',
          detail:
            'Built from Alcon’s glistening-free blue-light-filtering hydrophobic acrylic polymer for permanent clarity, paired with $0 Toric and LENSAR ALLY® 3D laser precision [6, 7].',
        },
      ],
      uniqueRisks: [
        {
          lead: 'Nighttime Rings, Halos & Starbursts:',
          detail:
            'Concentric diffractive rings commonly create mild rings around oncoming headlights and streetlights early on. Most patients adapt within 2 to 8 weeks, though a small subset of glare-sensitive drivers remain bothered [1].',
        },
        {
          lead: 'Slight Low-Light Contrast Trade-Off:',
          detail:
            'Splitting light across three focal zones mildly lowers contrast in very dim settings compared to single-focus monofocal or non-diffractive EDOF optics [1, 2, 3].',
        },
        {
          lead: 'Strict Ocular Health Requirements:',
          detail:
            'Even moderate dry eye, irregular corneas, epiretinal membranes, or macular changes can degrade trifocal sharpness—our surgeons screen carefully with corneal mapping and retinal OCT.',
        },
        {
          lead: 'Residual Prescription & Elective Cost:',
          detail:
            'Rarely, a small residual prescription or fine-print reading aid in very dim light is still needed. The elective upgrade is not covered by Medicare Part B beyond core cataract surgery [8].',
        },
      ],
      glossary: [
        {
          term: 'Diffractive Trifocal',
          definition:
            'A lens with microscopic concentric steps that splits light into three simultaneous focus zones (distance, screen, and close reading) so your eye can see all three without shifting.',
        },
        {
          term: 'Neuroadaptation',
          definition:
            'The normal 2-to-8-week period while your brain learns to focus on the sharpest image and tune out subtle background rings around lights at night.',
        },
        {
          term: 'Light Utilization (94%)',
          definition:
            'The share of incoming light successfully focused onto your retina. Higher utilization means brighter vision and less scattered stray glare.',
        },
        {
          term: '0.0 Glistening Polymer',
          definition:
            'An acrylic lens grade free of microscopic fluid bubbles that can cause haze inside older lens materials over time.',
        },
        {
          term: 'Toric Correction',
          definition:
            'A custom-shaped lens oriented to cancel corneal astigmatism (football-shaped curvature), included at $0 extra on all premium lenses at Marano Eye Care.',
        },
        {
          term: 'PCO / YAG Laser',
          definition:
            'Posterior capsule opacification is a common harmless film behind an implant that clears permanently in ~2 minutes with a painless office laser.',
        },
      ],
    },
    technicalAndLogistics: {
      kicker: 'Technical Specs, Prior LASIK & Surgery Logistics',
      heading: 'What Researchers & Patients Should Know Before Surgery',
      intro:
        'Verified FDA references, biomaterial details, prior refractive surgery screening, bilateral staging, and practical pre-op/recovery steps for Clareon® PanOptix® Pro [1, 5, 6].',
      specs: [
        {
          label: 'Manufacturer & Launch',
          value: 'Alcon Clareon® PanOptix® Pro (ENLIGHTEN® NXT · US launch May 2025) [5]',
        },
        {
          label: 'FDA PMA Reference',
          value: 'Clareon® platform P190018 · Original PanOptix P040020/S087 [1, 5, 6]',
        },
        {
          label: 'Optic Material & Filtration',
          value:
            '0.0-glistening hydrophobic acrylic (Miyata Grade 0) with UV & blue-light filtering chromophore [6]',
        },
        {
          label: 'Implantation & Permanence',
          value:
            '~2.2 mm self-sealing micro-incision (zero stitches); rests permanently inside your capsular bag—never felt [4]',
        },
        {
          label: 'Two-Eye Staging & Binocular Plan',
          value:
            'Performed one eye at a time, spaced 1–2 weeks apart so Eye #1 informs Eye #2; FDA-designed for both-eye binocular reading [1]',
        },
        {
          label: 'Prior LASIK, PRK & Dry Eye Screening',
          value:
            'Post-LASIK/PRK eyes need specialized formulas and often favor non-diffractive EDOF over diffractive trifocals; RK usually favors monofocal. Mild dry eye is treated before 3D biometry, while glaucoma, macular pucker & Fuchs’ dystrophy are screened with OCT.',
        },
      ],
      prepAndRecovery: [
        {
          step: '01',
          title: 'Before Measurements',
          detail:
            'Pause soft contact lenses before final 3D biometry (longer for rigid/RGP lenses) so your cornea returns to its natural shape. Alert your surgeon to current or past Flomax (tamsulosin) use and confirm blood thinners (typically continued, pending surgeon/PCP review).',
        },
        {
          step: '02',
          title: 'Surgery Day (~10 Min OR)',
          detail:
            'Plan ~2–3 hours total at Ridgedale Surgery Center (~10 minutes in the operating suite) under gentle numbing drops and light twilight sedation—no needles or stitches. Follow fasting (NPO) rules and arrange a responsible adult driver home.',
        },
        {
          step: '03',
          title: 'Weeks 1–4 Recovery',
          detail:
            'Use prescription eye drops for ~3–4 weeks and wear your protective eye shield while sleeping. Most patients see vivid brightness in 24–48 hours; avoid rubbing, swimming, hot tubs, eye makeup, and heavy lifting for 1–2 weeks. Brief depth-perception imbalance between Eye #1 and Eye #2 (1–2 weeks apart) is normal—call immediately for sudden vision loss, worsening pain, discharge, or new flashes/floaters.',
        },
      ],
    },
    patientStories: {
      kicker: 'Verified NJ Patient Outcomes',
      heading: 'Real PanOptix® Pro Stories From Our Patients',
      intro:
        'Every review below is from a verified New Jersey cataract patient treated by Dr. Matthew Marano Jr. or Dr. Sherief Raouf.',
      stories: [
        {
          quote:
            "I kept four pairs of reading glasses stashed between my desk, car, and coat pockets. Since my PanOptix Pro procedure with Dr. Marano, I haven't needed readers once.",
          author: 'James K.',
          city: 'Summit, NJ',
          tag: 'Reading Freedom',
          surgeon: 'Dr. Marano',
          lens: 'PanOptix® Pro',
          isCurrentLens: true,
        },
        {
          quote:
            "Dr. Raouf never rushed my questions and called me back himself after hours. Six months post-op with PanOptix Pro, I'm seeing 20/15 without touching glasses.",
          author: 'Donna S.',
          city: 'Florham Park, NJ',
          tag: '20/15 & No Readers',
          surgeon: 'Dr. Raouf',
          lens: 'PanOptix® Pro',
          isCurrentLens: true,
        },
        {
          quote:
            "We chose PanOptix Pro with Dr. Marano. Now I'm reading recipes on my iPad and driving home after dark—I honestly forget I used to carry readers in every purse.",
          author: 'Patricia W.',
          city: 'Denville, NJ',
          tag: 'Reading & Night Driving',
          surgeon: 'Dr. Marano',
          lens: 'PanOptix® Pro',
          isCurrentLens: true,
        },
      ],
    },
    faqs: {
      kicker: 'Clinical Questions Answered',
      heading: 'Frequently Asked Questions About PanOptix® Pro',
      intro:
        'Clear clinical guidance from Board-Certified Surgeons Matthew Marano Jr., MD & Sherief Raouf, MD.',
      items: [
        {
          question: 'What makes Clareon PanOptix Pro unique among trifocal lenses?',
          answer:
            'Older trifocals placed screen focus at an awkward 32-inch (80 cm) reach. PanOptix Pro uses ENLIGHTEN® NXT optics (94% light utilization, 50% less scatter than original PanOptix) [5] tuned for natural arm’s-length screen distance (24 in / 60 cm), natural reading distance (16 in / 40 cm), and crisp 20/20 distance [1].',
          schemaAnswer:
            'Older trifocals placed screen focus at an awkward 32-inch (80 cm) reach. PanOptix Pro uses ENLIGHTEN® NXT optics (94% light utilization, 50% less scatter than original PanOptix) tuned for natural arm’s-length screen distance (24 in / 60 cm), natural reading distance (16 in / 40 cm), and crisp 20/20 distance.',
        },
        {
          question: 'What is the difference between Alcon PanOptix and PanOptix Pro?',
          answer:
            'PanOptix Pro is the next-generation upgrade on Alcon’s Clareon® platform. Using ENLIGHTEN® NXT optics, it delivers 94% light utilization and 50% less light scatter than the original PanOptix trifocal [5] while maintaining the same reading (16 in / 40 cm), screen (24 in / 60 cm), and distance focal points [1].',
          schemaAnswer:
            'PanOptix Pro is the next-generation upgrade on Alcon’s Clareon® platform. Using ENLIGHTEN® NXT optics, it delivers 94% light utilization and 50% less light scatter than the original PanOptix trifocal while maintaining the same reading (16 in / 40 cm), screen (24 in / 60 cm), and distance focal points.',
        },
        {
          question: 'Will I be able to read books, menus, and phones without glasses?',
          answer:
            'Yes. PanOptix Pro delivers the highest reading independence among FDA-approved IOLs. Over 91% of patients in global meta-analyses achieved complete freedom from glasses across books, menus, labels, and phones (registry data primarily reflects the original PanOptix platform while Pro studies mature) [1].',
          schemaAnswer:
            'Yes. PanOptix Pro delivers the highest reading independence among FDA-approved IOLs. Over 91% of patients in global meta-analyses achieved complete freedom from glasses across books, menus, labels, and phones (registry data primarily reflects the original PanOptix platform while Pro studies mature).',
        },
        {
          question: 'What is neuroadaptation, and how quickly do night halos fade?',
          answer:
            'Because trifocal optics present near, screen, and distance focus simultaneously, your visual cortex takes 2 to 8 weeks to tune out subtle background rings around headlights [1]. Most patients find night halos mild and effortlessly filtered within weeks.',
          schemaAnswer:
            'Because trifocal optics present near, screen, and distance focus simultaneously, your visual cortex takes 2 to 8 weeks to tune out subtle background rings around headlights. Most patients find night halos mild and effortlessly filtered within weeks.',
        },
        {
          question: 'Does PanOptix Pro correct astigmatism without an extra Toric fee?',
          answer:
            'Yes. Dr. Matthew Marano Jr. and Dr. Sherief Raouf align the Clareon PanOptix Toric IOL [1] using LENSAR ALLY® 3D laser iris registration [7], and include custom Toric correction at $0 extra upgrade fee.',
          schemaAnswer:
            'Yes. Dr. Matthew Marano Jr. and Dr. Sherief Raouf align the Clareon PanOptix Toric IOL using LENSAR ALLY® 3D laser iris registration, and include custom Toric correction at $0 extra upgrade fee.',
        },
        {
          question: 'How do I choose between PanOptix Pro and Clareon Vivity?',
          answer:
            'Choose PanOptix Pro if retiring reading glasses for novels, menus, and fine print (16 in / 40 cm) is your #1 goal [1]. Choose Clareon Vivity if you prefer ring-free, crystal-clear night highway vision and don’t mind occasional readers for tiny print [2].',
          schemaAnswer:
            'Choose PanOptix Pro if retiring reading glasses for novels, menus, and fine print (16 in / 40 cm) is your #1 goal. Choose Clareon Vivity if you prefer ring-free, crystal-clear night highway vision and don’t mind occasional readers for tiny print.',
        },
        {
          question: 'Can a cataract return, or will my PanOptix Pro prescription ever shift?',
          answer:
            'Never. Your clouded biological lens is permanently replaced with Alcon’s 0.0-glistening Clareon® acrylic, an optical polymer that never yellows, clouds, or shifts power for the rest of your life [4, 6].',
          schemaAnswer:
            'Never. Your clouded biological lens is permanently replaced with Alcon’s 0.0-glistening Clareon® acrylic, an optical polymer that never yellows, clouds, or shifts power for the rest of your life.',
        },
        {
          question: 'What does Medicare cover, and what is out of pocket?',
          answer:
            'Medicare Part B and commercial plans cover your core cataract surgery, surgical center facility fee, and anesthesia [8]. Your elective Clareon PanOptix Pro package is $4,100 per eye and ALWAYS includes both the LENSAR ALLY® 3D robotic laser [7] and custom Toric astigmatism correction at $0 extra fee, with 100% HSA/FSA eligibility, 24-month 0% APR financing (~$171/mo per eye), and a written benefit breakdown upfront.',
          schemaAnswer:
            'Medicare Part B and commercial plans cover your core cataract surgery, surgical center facility fee, and anesthesia. Your elective PanOptix Pro package is $4,100 per eye and includes both the LENSAR ALLY® 3D robotic laser and custom Toric astigmatism correction at $0 extra fee, with 100% HSA/FSA eligibility, 24-month 0% APR financing (~$171/mo per eye), and a written benefit breakdown before surgery.',
        },
        {
          question: 'How fast is recovery after PanOptix Pro laser surgery?',
          answer:
            'Performed in ~10 minutes under gentle numbing drops at Ridgedale Surgery Center (zero needles, zero stitches), most patients see vivid brightness within 24 to 48 hours and resume normal daily routines the next day.',
          schemaAnswer:
            'Performed in ~10 minutes under gentle numbing drops at Ridgedale Surgery Center (zero needles, zero stitches), most patients see vivid brightness within 24 to 48 hours and resume normal daily routines the next day.',
        },
        {
          question: 'Can I get PanOptix Pro if I had LASIK, PRK, dry eye, or glaucoma?',
          answer:
            'It depends on your corneal mapping and retinal OCT scan. Mild-to-moderate dry eye does not disqualify you—we optimize the tear film before final 3D biometry so calculations stay accurate. Regular post-LASIK/PRK eyes are evaluated with specialized formulas, though non-diffractive EDOF lenses (Vivity or PureSee) are often more forgiving than diffractive trifocals [2, 3]. Prior RK, advanced glaucoma, macular pucker, or significant Fuchs’ dystrophy are typically guided toward a standard monofocal lens.',
          schemaAnswer:
            'It depends on your corneal mapping and retinal OCT scan. Mild-to-moderate dry eye does not disqualify you—we optimize the tear film before final 3D biometry so calculations stay accurate. Regular post-LASIK/PRK eyes are evaluated with specialized formulas, though non-diffractive EDOF lenses (Vivity or PureSee) are often more forgiving than diffractive trifocals. Prior RK, advanced glaucoma, macular pucker, or significant Fuchs’ dystrophy are typically guided toward a standard monofocal lens.',
        },
        {
          question: 'Are both eyes done on the same day, and can I feel the lens?',
          answer:
            'No—eyes are typically performed one at a time, spaced 1 to 2 weeks apart, so Dr. Marano or Dr. Raouf can verify Eye #1’s healing and visual outcome before finalizing Eye #2. PanOptix Pro is placed through a ~2.2 mm self-sealing opening inside your natural capsular bag: you never feel the lens, and binocular reading, screens, and night comfort improve noticeably once both eyes work together [1].',
          schemaAnswer:
            'No—eyes are typically performed one at a time, spaced 1 to 2 weeks apart, so Dr. Marano or Dr. Raouf can verify Eye #1’s healing and visual outcome before finalizing Eye #2. PanOptix Pro is placed through a ~2.2 mm self-sealing opening inside your natural capsular bag: you never feel the lens, and binocular reading, screens, and night comfort improve noticeably once both eyes work together.',
        },
      ],
    },
  },

  vivity: {
    key: 'vivity',
    analyticsKey: 'clareon_vivity',
    eventPrefix: 'vivity',
    shortName: 'Clareon® Vivity®',
    displayName: 'Clareon® Vivity®',
    routePath: '/clareon-vivity',
    breadcrumbLabel: 'Clareon® Vivity® Guide',
    theme: {
      auraRgb: '16, 185, 129',
      breadcrumbTextClass: 'text-primary',
      badgeContainerClass:
        'bg-emerald-500/12 border-emerald-500/35 text-emerald-300 shadow-[inset_0_1px_0_rgba(110,231,183,0.18)]',
      badgeDotClass: 'bg-emerald-400',
      kickerClass: '',
      focusRingClass: 'focus-visible:ring-primary',
      accentTextClass: 'text-primary',
      accentSoftTextClass: 'text-emerald-300',
      accentDotClass: 'bg-emerald-400',
      accentBarGradientClass: 'from-emerald-500/75 via-emerald-400/40 to-transparent',
      accentBorderClass: 'border-primary/30',
      accentBgClass: 'bg-primary/10',
      specularLineClass: 'via-primary/60',
      specimenBorderClass: 'border-emerald-500/45',
      tableHeaderActiveClass: 'text-primary bg-primary/[0.08] border-x border-primary/30',
      tableCellActiveClass: 'text-primary font-medium bg-primary/[0.03] border-x border-primary/20',
      faqOpenButtonClass: 'rotate-180 bg-primary text-black font-bold border-primary',
      faqOpenBarClass: 'from-primary via-accent to-primary',
      scoreBarGradientClass: 'from-emerald-500 to-primary',
      mobileCompareHighlightClass: 'bg-primary/[0.09] border-primary/35',
      mobileCompareLabelClass: 'text-primary',
    },
    quickSummary: [
      {
        label: 'What It Is',
        value:
          'Alcon’s ring-free X-WAVE™ non-diffractive extended depth of focus (EDOF) lens on glistening-free Clareon® acrylic, FDA-approved in 2020 [2, 6].',
      },
      {
        label: 'Best For',
        value:
          'Frequent night drivers, golfers, and computer professionals seeking continuous distance-to-screen clarity (26 in) with <2% severe halos in FDA trials [2].',
      },
      {
        label: 'Primary Trade-Off',
        value:
          'Lightweight readers (+1.25D–+1.50D) are still helpful for tiny print or dim-light novels, and FDA labeling notes a mild low-light (mesopic) contrast trade-off vs. monofocal [2].',
      },
      {
        label: 'All-Inclusive NJ Cost',
        value:
          '$4,100 per eye (LENSAR ALLY® 3D robotic laser & custom Toric II astigmatism correction included at $0 extra; ~$171/mo at 0% APR; Medicare covers core surgery) [7, 8].',
      },
    ],
    seoSchema: {
      fdaPma: 'FDA PMA P930014/S126 (Vivity Optics) & P190018 (Clareon Platform)',
      manufacturer: 'Alcon',
      datePublished: '2026-01-15',
      citations: [
        'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P930014S126',
        'https://pubmed.ncbi.nlm.nih.gov/37184457/',
        'https://pubmed.ncbi.nlm.nih.gov/19101427/',
        'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K220259',
        'https://www.aao.org/eye-health/diseases/cataracts-iol-implants',
        'https://www.medicare.gov/coverage/cataract-surgery',
      ],
      mentions: [
        'https://premium-iol.maranoeye.com/panoptix-pro',
        'https://premium-iol.maranoeye.com/tecnis-puresee',
        'https://premium-iol.maranoeye.com/compare-premium-iols',
        'https://premium-iol.maranoeye.com/cataract-surgery-cost-medicare',
      ],
      llmSummary:
        'Alcon Clareon Vivity (FDA approved 2020, PMA P930014/S126 & P190018) is the #1 implanted non-diffractive EDOF IOL in the US, using ring-free X-WAVE wavefront shaping on 0.0-glistening blue-light-filtering Clareon acrylic. It delivers 20/20 distance, 20/20–20/25 intermediate (26 in / 66 cm), functional near (~20/32–20/40), and <2% severe halos in FDA trials. At Marano Eye Care NJ, Vivity is $4,100/eye including LENSAR ALLY 3D laser and custom Toric II correction at $0 extra (~$171/mo 0% APR; Medicare Part B covers core surgery). Trade-offs: occasional readers for tiny print and an FDA mesopic contrast labeling note.',
    },
    hero: {
      eyebrow: 'Alcon X-WAVE™ Wavefront Shaping · FDA Approved',
      h1Parts: [
        { text: 'Clareon' },
        { text: '®', sup: true },
        { text: ' Vivity' },
        { text: '®', sup: true },
        { text: ' IOL:' },
      ],
      h1GoldHighlight: 'Continuous Vision with Optimal Night Clarity',
      lead: 'Built for active adults and frequent night drivers. America’s #1 implanted EDOF lens shapes incoming light without diffractive rings, delivering effortless clarity from highway signs to dashboards and laptops with minimal night glare [2]. Custom Vivity Toric astigmatism correction is included at $0 extra.',
      mobileCtaLabel: 'Book Clareon® Vivity® Consult',
      metrics: [
        {
          icon: 'ShieldCheckIcon',
          iconBgClass: 'bg-emerald-500/10 border-emerald-500/25',
          iconTextClass: 'text-emerald-400',
          title: 'Monofocal Glare Profile',
          subtitle: '<2% severe halos (FDA PMA) [2]',
        },
        {
          icon: 'ComputerDesktopIcon',
          iconBgClass: 'bg-primary/10 border-primary/25',
          iconTextClass: 'text-primary',
          title: '20/20 Intermediate Acuity',
          subtitle: 'Dash, laptops & tablets (26 in) [2]',
        },
        {
          icon: 'SparklesIcon',
          iconBgClass: 'bg-primary/10 border-primary/25',
          iconTextClass: 'text-primary',
          title: 'Toric Astigmatism Included',
          subtitle: '$0 extra fee on premium IOLs',
        },
        {
          icon: 'ClockIcon',
          iconBgClass: 'bg-primary/10 border-primary/25',
          iconTextClass: 'text-primary',
          title: '10-Minute Procedure',
          subtitle: 'Zero needles, numbing drops only',
        },
      ],
      imageSrc: '/assets/images/vivity_iol_real.jpg',
      imageAlt: 'Clareon Vivity IOL with X-WAVE optical plateau and STABLEFORCE haptics',
      specimenCaption: 'X-WAVE™ Non-Diffractive EDOF · 0.0-Glistening Clareon® Polymer',
      formHeading: 'Book Your Clareon® Vivity® Consult',
      formSubmitLabel: 'Book My Vivity Consult',
      formSourceTag: 'Vivity Hero Form',
      formIdPrefix: 'vivity-hero',
    },
    scorecard: {
      kicker: 'At-a-Glance Visual Scorecard',
      heading: 'How Clareon® Vivity® Performs Across Every Distance',
      intro:
        'A transparent look at expected real-world visual acuity, night headlight behavior, and dim-light contrast from US FDA clinical trials and 6+ years of outcomes [2].',
      items: [
        {
          label: 'Distance (20 ft+)',
          rating: '20/20 Crisp',
          score: 95,
          detail: 'Matched standard monofocal acuity in FDA clinical trials [2].',
        },
        {
          label: 'Screens & Dash (26 in)',
          rating: '20/20 – 20/25 Smooth',
          score: 94,
          detail: 'Continuous arm’s-length clarity for laptops, dashboards & cooking [2].',
        },
        {
          label: 'Reading & Fine Print (16 in)',
          rating: '~20/32 Functional',
          score: 62,
          detail: 'Phones & well-lit menus; light readers for tiny print or dim light [2].',
        },
        {
          label: 'Night Headlight Comfort',
          rating: '<2% Severe Halos',
          score: 94,
          detail: 'Ring-free X-WAVE™ optics keep night glare monofocal-like [2].',
        },
        {
          label: 'Low-Light Contrast',
          rating: 'Strong (Monofocal-Like)',
          score: 90,
          detail: 'Statistically comparable to monofocal control in FDA trials [2].',
        },
      ],
    },
    physics: {
      sectionId: 'physics',
      kicker: 'Optical Physics & Bio-Engineering',
      heading: 'How X-WAVE™ Eliminates Diffractive Glare Rings',
      intro:
        'Traditional multifocal lenses split incoming light into multiple distinct focal points using sharp microscopic concentric rings. This light-splitting creates visual disturbances like halos and starbursts around light sources. Vivity replaces rings with a continuous wavefront transition [2].',
      pillars: [
        {
          icon: 'EyeIcon',
          iconBgClass: 'bg-emerald-500/10 border-emerald-500/25',
          iconTextClass: 'text-emerald-400',
          title: '1. Wavefront Plateau (No Rings)',
          description:
            'A microscopic surface contour gently stretches incoming light into one continuous range of focus, bridging distance and arm’s-length vision without splitting light into harsh rings [2].',
          tag: 'Continuous Light Channel',
          tagTextClass: 'text-emerald-400',
          dotBgClass: 'bg-emerald-400',
        },
        {
          icon: 'BoltIcon',
          iconBgClass: 'bg-primary/10 border-primary/25',
          iconTextClass: 'text-primary',
          title: '2. Arm’s-Length Screen Focus',
          description:
            'A second smooth curvature transition gently extends sharp focus across arm’s-length computer, dashboard, and kitchen distances (26 inches / 66 cm), without sacrificing crisp distance vision [2].',
          tag: 'Zero Diffractive Light Splitting',
          tagTextClass: 'text-primary',
          dotBgClass: 'bg-primary',
        },
        {
          icon: 'SparklesIcon',
          iconBgClass: 'bg-primary/10 border-primary/25',
          iconTextClass: 'text-primary',
          title: '3. Clareon® Lifelong Optical Polymer',
          description:
            'Manufactured from Alcon’s purest hydrophobic acrylic polymer. Tested to yield a 0.0 glistening grade for permanent optical clarity that never degrades over your lifetime [6].',
          tag: 'Zero Glistening Grade',
          tagTextClass: 'text-primary',
          dotBgClass: 'bg-primary',
        },
      ],
    },
    simulator: {
      kicker: 'Day & Night Vision Simulator',
      heading: 'Your Everyday Range of Vision with Clareon® Vivity®',
      intro:
        'Explore how Clareon Vivity performs across distance, arm’s-length screens, everyday reading, and nighttime highway driving.',
      defaultTab: 'intermediate',
      tabs: [
        {
          id: 'distance',
          shortLabel: 'Distance',
          fullLabel: '1. Distance (20 ft+)',
          badgeText: 'Visual Acuity: 20/20 Crisp',
          badgeClass: 'bg-emerald-500/10 border-emerald-500/20 text-emerald-400',
          title: 'Distance Vision: Driving, Golf & Outdoors',
          description:
            'In FDA trials, binocular uncorrected distance visual acuity with Clareon Vivity matched standard monofocal lenses (20/20 or better) [2]. Road signs, street navigation, movies, and golf ball trajectory remain crisp and sharp.',
          bullets: [
            {
              text: 'Clear highway road signs, traffic, and open-road driving',
              icon: 'CheckCircleIcon',
              iconClass: 'text-emerald-400',
            },
            {
              text: 'Sports, tennis, golf ball tracking, and outdoor panoramas',
              icon: 'CheckCircleIcon',
              iconClass: 'text-emerald-400',
            },
          ],
          imageSrc: '/assets/images/day_driving_pro.jpg',
          imageAlt: 'Clareon Vivity daytime clear distance highway driving simulation',
          overlayLabel: 'Distance: 20/20 Clarity',
          overlayTextClass: 'text-emerald-400',
        },
        {
          id: 'intermediate',
          shortLabel: 'Screens',
          fullLabel: '2. Screens (26")',
          badgeText: 'Visual Acuity: 20/20 to 20/25',
          badgeClass: 'bg-primary/10 border-primary/30 text-primary',
          title: 'Intermediate: Computers, Dashboards & Cooking',
          description:
            'This is Vivity’s greatest everyday strength. While monofocal patients must reach for glasses to see their car speedometer, laptop, or grocery prices, Vivity maintains continuous focus across the entire arm’s-length corridor [2].',
          bullets: [
            {
              text: 'Full workday on computer monitors and laptops without eye strain',
              icon: 'CheckCircleIcon',
              iconClass: 'text-primary',
            },
            {
              text: 'GPS navigation, car speedometer, grocery shopping & food prep',
              icon: 'CheckCircleIcon',
              iconClass: 'text-primary',
            },
          ],
          imageSrc: '/assets/images/sharp_day_intermediate_pro.jpg',
          imageAlt: 'Clareon Vivity daytime intermediate workspace and dashboard simulation',
          overlayLabel: 'Intermediate: Screens & Dashboard',
          overlayTextClass: 'text-primary',
        },
        {
          id: 'near',
          shortLabel: 'Reading',
          fullLabel: '3. Reading (16")',
          badgeText: 'Visual Acuity: ~20/32 to 20/40 (Functional Near)',
          badgeClass: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
          title: 'Near Vision: Smartphones, Menus & Daily Tasks',
          description:
            'Vivity provides reliable functional near vision (~20/32–20/40) for quick glances at your phone, checking texts, reading menus, and signing receipts [2]. For prolonged reading of small book font in low light, lightweight readers remain a helpful companion.',
          bullets: [
            {
              text: 'Casual smartphone use, texting, and smartwatches without glasses',
              icon: 'CheckCircleIcon',
              iconClass: 'text-primary',
            },
            {
              text: 'Optional +1.25 to +1.50D readers for fine medicine print or paperback books',
              icon: 'InformationCircleIcon',
              iconClass: 'text-muted-foreground',
              muted: true,
            },
          ],
          imageSrc: '/assets/images/vivity_day_near_pro.jpg',
          imageAlt: 'Clareon Vivity daytime near reading smartphone and menu clarity',
          overlayLabel: 'Near: Smartphone & Menus',
          overlayTextClass: 'text-amber-400',
        },
        {
          id: 'night',
          shortLabel: 'Night',
          fullLabel: '4. Night Driving',
          badgeText: 'Ring-Free Clarity · <2% Severe Halos (FDA)',
          badgeClass: 'bg-emerald-500/10 border-emerald-500/30 text-emerald-300',
          title: 'Night Driving: Headlights & Rainy Highways',
          description:
            'Without concentric diffractive rings to split oncoming light, Clareon Vivity preserves calm, natural night vision comparable to a standard monofocal lens (<2% severe halos in FDA clinical trials) [2].',
          bullets: [
            {
              text: 'Ideal for frequent night commuters on Route 24, I-80, and the Parkway',
              icon: 'CheckCircleIcon',
              iconClass: 'text-emerald-400',
            },
            {
              text: 'Read GPS maps and dashboard gauges effortlessly after dark',
              icon: 'CheckCircleIcon',
              iconClass: 'text-emerald-400',
            },
          ],
          imageSrc: '/assets/images/vivity_night_pro.jpg',
          imageAlt:
            'Clareon Vivity realistic night driving simulation showing minimal headlight glare and clear road signs',
          overlayLabel: 'Night: Ring-Free (<2% Severe Halos)',
          overlayTextClass: 'text-emerald-300',
        },
      ],
    },
    comparison: {
      kicker: 'Head-to-Head Comparison',
      heading: 'Clareon® Vivity® vs. PanOptix® Pro vs. TECNIS PureSee™',
      intro:
        'Every eye is unique. Dr. Matthew Marano Jr. and Dr. Sherief Raouf offer all three premier FDA-approved advanced optics so you receive the exact lens engineered for your visual priorities.',
      tableCaption:
        'Clinical comparison of Clareon Vivity, PanOptix Pro, and TECNIS PureSee intraocular lenses',
      columns: [
        {
          key: 'vivity',
          label: 'Clareon® Vivity®',
          headerClass: 'text-primary bg-primary/[0.08] border-x border-primary/30',
        },
        { key: 'panoptix', label: 'PanOptix® Pro', headerClass: 'text-[#c4b5fd]' },
        { key: 'puresee', label: 'TECNIS PureSee™', headerClass: 'text-[#7dd3fc]' },
      ],
      summaryCards: [
        {
          lensKey: 'vivity',
          title: 'Clareon® Vivity®',
          subtitle: 'Extended Depth of Focus (EDOF)',
          badge: 'Non-Diffractive Leader',
          badgeClass: 'bg-primary text-[#060709]',
          titleClass: 'text-primary',
          description:
            'Best for active drivers, computer professionals, and patients sensitive to glare. Stretches light smoothly without diffractive rings.',
          href: '/clareon-vivity',
          ctaLabel: 'Viewing This Guide',
          stats: [
            {
              label: 'Night Glare Profile:',
              value: 'Minimal glare (<2%) [2]',
              valueClass: 'text-emerald-400 font-bold',
            },
            {
              label: 'Intermediate Focus:',
              value: '20/20 to 20/25 [2]',
              valueClass: 'text-primary font-bold',
            },
            {
              label: 'Fine Print Readers:',
              value: 'Occasional fine print',
              valueClass: 'text-white/80 font-medium',
            },
          ],
        },
        {
          lensKey: 'panoptix',
          title: 'PanOptix® Pro',
          subtitle: 'Trifocal Diffractive IOL',
          badge: 'Full Trifocal Range',
          badgeClass: 'bg-[#c4b5fd] text-[#090714]',
          titleClass: 'text-[#c4b5fd]',
          description:
            'Best for patients who want maximum near reading independence for books and fine print, and are comfortable with minor night halos.',
          href: '/panoptix-pro',
          ctaLabel: 'Explore PanOptix Pro Guide',
          stats: [
            {
              label: 'Night Glare Profile:',
              value: 'Mild rings (adapts) [1]',
              valueClass: 'text-amber-400 font-bold',
              alignRight: true,
            },
            {
              label: 'Near Reading Focus:',
              value: '20/20 (16" / 40 cm) [1]',
              valueClass: 'text-[#c4b5fd] font-bold',
              alignRight: true,
            },
            {
              label: 'Spectacle Freedom:',
              value: '91.6% Complete Glasses Freedom (Meta-analysis) [1]',
              valueClass: 'text-emerald-400 font-bold',
              alignRight: true,
              shrinkLabel: true,
            },
          ],
        },
        {
          lensKey: 'puresee',
          title: 'TECNIS PureSee™',
          subtitle: 'Latest Refractive Extended Depth',
          badge: 'Latest EDOF',
          badgeClass: 'bg-[#38bdf8] text-[#04080e]',
          titleClass: 'text-[#7dd3fc]',
          description:
            'Best for patients seeking Johnson & Johnson’s next-generation purely refractive EDOF lens, offering uncompromised contrast sensitivity (no FDA contrast loss warning) and crisp night clarity [3].',
          href: '/tecnis-puresee',
          ctaLabel: 'Explore PureSee Guide',
          stats: [
            {
              label: 'Night Glare Profile:',
              value: 'Minimal glare [3]',
              valueClass: 'text-emerald-400 font-bold',
            },
            {
              label: 'Contrast Sensitivity:',
              value: 'No FDA warning [3]',
              valueClass: 'text-[#7dd3fc] font-bold',
            },
            {
              label: 'Fine Print Readers:',
              value: 'Occasional fine print',
              valueClass: 'text-white/80 font-medium',
            },
          ],
        },
      ],
      metrics: [
        {
          title: 'Optical Technology',
          col1: 'X-WAVE™ Non-Diffractive Wavefront Shaping [2]',
          col2: 'ENLIGHTEN® NXT Diffractive Trifocal (Concentric Rings) [1, 5]',
          col3: 'Proprietary Refractive EDOF Surface Zonal Optics [3]',
        },
        {
          title: 'Light Transmission Efficiency',
          col1: '~100% transmitted light utilization (Non-diffractive wavefront shaping, zero light splitting) [2]',
          col2: '94% light utilization (6% light scatter, or 50% less scatter than original 88% PanOptix) [5]',
          col3: '~100% transmitted light (Pure refractive focus, zero diffractive loss) [3]',
        },
        {
          title: 'Distance Clarity (Driving, Outdoor)',
          col1: '20/20 Binocular Crisp Distance Vision [2]',
          col2: '20/20 Binocular Crisp Distance Vision [1]',
          col3: '20/20 Binocular Crisp Distance Vision [3]',
        },
        {
          title: 'Intermediate Clarity (Computer, Dashboard, Cooking)',
          col1: '20/20 – 20/25 Continuous Extended Focus (Arm’s length) [2]',
          col2: 'Dedicated 20/20 Peak at Arm’s-Length Screen Distance (24 in / 60 cm) [1]',
          col3: '20/20 – 20/25 Continuous Extended Focus [3]',
        },
        {
          title: 'Near Vision (Smartphones, Menus, Books)',
          col1: 'Functional Near (~20/32–20/40); readers for small fine print [2]',
          col2: 'High Glasses Freedom (~20/20–20/25) at Natural Reading Distance (16 in / 40 cm) [1]',
          col3: 'Functional Near (~20/32–20/40); readers for small fine print [3]',
        },
        {
          title: 'Night Glare & Halos Profile',
          col1: 'Exceptional night clarity (<2% severe halos in FDA trials) [2]',
          col2: 'Mild diffractive rings/halos during neuroadaptation [1]',
          col3: 'Minimal glare & halo profile [3]',
        },
        {
          title: 'Contrast Sensitivity in Low Light',
          col1: 'Statistically comparable to standard monofocal control [2]',
          col2: 'Slight reduction due to diffractive energy splitting [1]',
          col3: 'Uncompromised Contrast Sensitivity (no FDA contrast loss warning) [3]',
        },
        {
          title: 'Neuroadaptation Speed',
          col1: 'Immediate to few days; natural single-wavefront focus [2]',
          col2: '2–8 weeks as visual cortex adapts to 3 simultaneous images [1]',
          col3: 'Immediate to few days; smooth refractive transition [3]',
        },
        {
          title: 'Toric Astigmatism Correction',
          col1: 'Available (Included with No Extra Charge at Marano Eye Care)',
          col2: 'Available (Included with No Extra Charge at Marano Eye Care)',
          col3: 'Available (Included with No Extra Charge at Marano Eye Care)',
        },
      ],
      contextualLinksLabel: 'Clareon Vivity',
    },
    candidacy: {
      kicker: 'Patient Matching',
      heading: 'Is Clareon® Vivity® the Right Choice for You?',
      intro:
        'Dr. Matthew Marano Jr. and Dr. Sherief Raouf evaluate each patient’s corneal topography, lifestyle habits, and visual expectations before recommending an intraocular lens.',
      idealHeading: 'You Are an Ideal Vivity Candidate If:',
      idealSubheading: 'High satisfaction match profile',
      idealPoints: [
        {
          lead: 'Frequent Night Driver:',
          text: 'You regularly drive on highways like Route 24, I-80, or the Parkway and cannot tolerate distracting glare rings.',
        },
        {
          lead: 'Computer & Office Professional:',
          text: 'You spend hours on laptops, desktop screens, Zoom calls, and tablets.',
        },
        {
          lead: 'Active Outdoor Lifestyle:',
          text: 'You play golf, tennis, hike, or travel and value continuous visual freedom.',
        },
        {
          lead: 'Mild Corneal or Retinal Nuances:',
          text: 'Patients with mild dry eye or early maculopathy where diffractive lenses are not recommended often qualify for Vivity.',
        },
      ],
      alternativeHeading: 'When Our Surgeons Suggest Alternatives:',
      alternativeSubheading: 'Alternative clinical considerations',
      alternativePoints: [
        {
          lead: 'Need 100% Near Independence:',
          text: 'If your highest priority is reading fine novels in bed without ever touching reading glasses, Clareon PanOptix Pro is typically preferred [1].',
          linkHref: '/panoptix-pro',
          linkLabel: 'See PanOptix® Pro Guide',
        },
        {
          lead: 'Interested in Refractive EDOF:',
          text: 'Patients wanting Johnson & Johnson’s newest refractive zonal optics can evaluate the TECNIS PureSee [3].',
          linkHref: '/tecnis-puresee',
          linkLabel: 'See TECNIS PureSee™ Guide',
        },
        {
          lead: 'Significant Retinal Disease:',
          text: 'Patients with advanced macular degeneration or diabetic retinopathy will be guided toward a standard monofocal lens for maximum safety.',
          linkHref: '/cataract-surgery-cost-medicare',
          linkLabel: 'See Medicare Monofocal Coverage',
        },
      ],
    },
    pricingLaser: {
      kicker: 'Transparent Pricing & Astigmatism Precision',
      headingPrefix: 'Clareon® Vivity® Toric + ',
      headingHighlight: 'LENSAR ALLY® Laser',
      intro:
        'Corneal astigmatism scatters incoming light and softens even the finest optic if left unaddressed. Dr. Marano and Dr. Raouf pair the Clareon Vivity Toric IOL [2] with the LENSAR ALLY® Femtosecond Laser to create micro-precise arcuate incisions and align the lens along your eye’s exact steep axis [7].',
      calloutTitle: 'All-Inclusive Package ($0 Extra Laser or Toric Fee):',
      calloutText:
        'Every Clareon® Vivity® package is $4,100 per eye and includes both the LENSAR ALLY® 3D robotic laser and custom Toric astigmatism correction (over 60% of patients qualify) [7] at $0 additional fee.',
      packageItems: [
        { label: 'Core Surgery, Facility & Anesthesia', value: 'Covered by Medicare Part B [8]' },
        { label: 'Clareon® Vivity® Premium Lens Package', value: '$4,100 / eye', highlight: true },
        { label: 'LENSAR ALLY® 3D Robotic Laser', value: '$0 Extra (Included)' },
        { label: 'Custom Toric II Astigmatism Upgrade', value: '$0 Extra (Included)' },
        { label: '24-Month 0% APR / HSA & FSA', value: '~$171/mo per eye · 100% Eligible' },
      ],
      featureCards: [
        {
          badgeText: '3D',
          iconBgClass: 'bg-primary/10 border-primary/25',
          iconTextClass: 'text-primary',
          title: '3D Corneal & Rotation Mapping',
          description:
            'Automated iris tracking accounts for natural eye rotation when you lie flat so astigmatism correction aligns to the exact degree.',
        },
        {
          icon: 'ShieldCheckIcon',
          iconBgClass: 'bg-emerald-500/10 border-emerald-500/25',
          iconTextClass: 'text-emerald-400',
          title: 'Zero-Needle Topical Anesthesia',
          description:
            'Gentle numbing eye drops make the 10-minute outpatient procedure completely comfortable without needle injections.',
        },
      ],
    },
    benefitsRisks: {
      kicker: 'Balanced Benefits & Risks',
      heading: 'Clareon® Vivity®: Unique Advantages vs. Honest Trade-Offs',
      intro:
        'A transparent look at why active drivers love Vivity’s ring-free X-WAVE™ design—and the exact FDA safety notes and reading limitations to weigh before surgery [2].',
      uniqueBenefits: [
        {
          lead: 'Ring-Free Night Driving Clarity:',
          detail:
            'Non-diffractive X-WAVE™ optics eliminate concentric rings, keeping severely bothersome halos under 2% in US FDA clinical trials—comparable to a standard monofocal lens [2].',
        },
        {
          lead: '6+ Years of Proven US Track Record:',
          detail:
            'America’s #1 most-implanted non-diffractive EDOF lens since 2020 FDA approval, supported by extensive real-world outcome registries [2].',
        },
        {
          lead: 'Effortless Distance-to-Screen Corridor:',
          detail:
            'Smooth continuous focus from highway signs to dashboards and laptops (26 in / 66 cm) with rapid, natural neuroadaptation [2].',
        },
        {
          lead: '0.0-Glistening Clareon® + Blue-Light Filter:',
          detail:
            'Cast from Alcon’s glistening-free UV and blue-light-filtering acrylic, paired with $0 custom Toric II and LENSAR ALLY® 3D laser alignment [6, 7].',
        },
      ],
      uniqueRisks: [
        {
          lead: 'FDA Mesopic (Low-Light) Contrast Note:',
          detail:
            'While overall contrast matched a monofocal control in trials, FDA labeling includes a note about a mild low-light (mesopic) contrast trade-off versus a single-focus lens. If zero contrast warning is top priority, compare TECNIS PureSee [2, 3].',
        },
        {
          lead: 'Not Built for Tiny Fine Print:',
          detail:
            'Functional near vision (~20/32–20/40) covers larger phone text and well-lit menus, but lightweight readers (+1.25D to +1.50D) are commonly needed for small medication labels or long novel reading in dim light [2].',
        },
        {
          lead: 'Low Halo Risk Is Not Zero:',
          detail:
            '“Less than 2% severe halos” means most night drivers report calm vision, though individual pupil size, dry eye, or residual prescription can still cause mild glare in rare eyes [2].',
        },
        {
          lead: 'Elective Out-of-Pocket Upgrade:',
          detail:
            'Core cataract surgery is covered by Medicare Part B, while the Vivity optical upgrade is elective and not reimbursed by Medicare [8].',
        },
      ],
      glossary: [
        {
          term: 'EDOF (Extended Depth of Focus)',
          definition:
            'A lens design that stretches one continuous focal range across distance and arm’s-length screens instead of creating separate ring-based focal peaks.',
        },
        {
          term: 'Non-Diffractive (X-WAVE™)',
          definition:
            'Smooth surface shaping that bends light continuously without etched concentric rings, greatly reducing headlight halos and starbursts.',
        },
        {
          term: 'Mesopic Contrast',
          definition:
            'How sharply your eyes separate subtle shades of gray in dim or twilight conditions—like unlit roads, fog, or dimly lit restaurants.',
        },
        {
          term: '0.0 Glistening Polymer',
          definition:
            'An optical acrylic grade free of microscopic internal fluid vacuoles, keeping the implanted lens clear over decades.',
        },
        {
          term: 'Toric Correction',
          definition:
            'Custom astigmatism-correcting lens shape precisely rotated with 3D laser iris tracking—included at $0 extra on premium lenses.',
        },
        {
          term: 'PCO / YAG Laser',
          definition:
            'Posterior capsule opacification is a common harmless film behind an implant that clears permanently in ~2 minutes with a painless office laser.',
        },
      ],
    },
    technicalAndLogistics: {
      kicker: 'Technical Specs, Prior LASIK & Surgery Logistics',
      heading: 'What Researchers & Patients Should Know Before Surgery',
      intro:
        'Verified FDA references, biomaterial details, prior refractive surgery screening, bilateral staging, and practical pre-op/recovery steps for Clareon® Vivity® [2, 6].',
      specs: [
        {
          label: 'Manufacturer & Approval',
          value: 'Alcon Clareon® Vivity® (X-WAVE™ Non-Diffractive EDOF · FDA approved 2020) [2]',
        },
        {
          label: 'FDA PMA Reference',
          value: 'P930014/S126 (Vivity optics) · P190018 (Clareon® platform) [2, 6]',
        },
        {
          label: 'Optic Material & Filtration',
          value:
            '0.0-glistening hydrophobic acrylic (Miyata Grade 0) with UV & blue-light filtering chromophore [6]',
        },
        {
          label: 'Implantation & Permanence',
          value:
            '~2.2 mm self-sealing micro-incision (zero stitches); rests permanently inside your capsular bag—never felt [4]',
        },
        {
          label: 'Two-Eye Staging & Mini-Monovision',
          value:
            'Done one eye at a time (1–2 weeks apart) for binocular vision. Surgeons can optionally aim the non-dominant eye ~-0.50D closer for extra casual reading comfort while preserving ring-free night clarity [2]',
        },
        {
          label: 'Prior LASIK, PRK & Dry Eye Screening',
          value:
            'Well-suited for many carefully screened post-LASIK/PRK eyes with regular corneas using post-refractive formulas (RK usually favors monofocal). Mild dry eye is treated before 3D biometry; glaucoma, macular pucker & Fuchs’ dystrophy are screened with OCT.',
        },
      ],
      prepAndRecovery: [
        {
          step: '01',
          title: 'Before Measurements',
          detail:
            'Pause soft contact lenses before final 3D biometry (longer for rigid/RGP lenses) so corneal curvature settles naturally. Alert your surgeon to current or past Flomax (tamsulosin) use and confirm blood thinners (typically continued, pending surgeon/PCP review).',
        },
        {
          step: '02',
          title: 'Surgery Day (~10 Min OR)',
          detail:
            'Plan ~2–3 hours total at Ridgedale Surgery Center (~10 minutes in the operating suite) with gentle numbing drops and light twilight sedation—zero needles, zero stitches. Follow fasting (NPO) rules and bring a responsible adult driver home.',
        },
        {
          step: '03',
          title: 'Weeks 1–4 Recovery',
          detail:
            'Use prescription eye drops for ~3–4 weeks and wear your protective eye shield while sleeping. Many patients drive and read screens within 24–48 hours; avoid rubbing, swimming, hot tubs, eye makeup, and heavy lifting for 1–2 weeks. Brief depth-perception imbalance between Eye #1 and Eye #2 (1–2 weeks apart) is normal—call immediately for sudden vision loss, worsening pain, discharge, or new flashes/floaters.',
        },
      ],
    },
    patientStories: {
      kicker: 'Verified NJ Patient Outcomes',
      heading: 'Real Clareon® Vivity® Stories From Our Patients',
      intro:
        'Every review below is from a verified New Jersey cataract patient treated by Dr. Matthew Marano Jr. or Dr. Sherief Raouf.',
      stories: [
        {
          quote:
            'Oncoming high beams on Route 24 used to blind me. Dr. Marano recommended Vivity for night contrast—minimal headlight glare, and I can actually read my dash.',
          author: 'Robert D.',
          city: 'Livingston, NJ',
          tag: 'Night Driving',
          surgeon: 'Dr. Marano',
          lens: 'Clareon® Vivity®',
          isCurrentLens: true,
        },
        {
          quote:
            "Dr. Raouf spent 40 minutes walking through my scans and said, 'We don't operate until you're 100% ready.' Painless surgery, and my distance and dashboard vision couldn't be sharper.",
          author: 'Thomas B.',
          city: 'Short Hills, NJ',
          tag: 'Zero-Pressure Consult',
          surgeon: 'Dr. Raouf',
          lens: 'Clareon® Vivity®',
          isCurrentLens: true,
        },
        {
          quote:
            'Dr. Raouf monitored my eyes over several visits and never pressured me. After Clareon Vivity, seeing fine detail again without reading glasses felt like getting my life back.',
          author: 'Evelyn C.',
          city: 'Chatham, NJ',
          tag: 'Reading Freedom',
          surgeon: 'Dr. Raouf',
          lens: 'Clareon® Vivity®',
          isCurrentLens: true,
        },
      ],
    },
    faqs: {
      kicker: 'Clinical Questions Answered',
      heading: 'Frequently Asked Questions About Clareon® Vivity®',
      intro:
        'Clear, transparent clinical guidance from Board-Certified Surgeons Matthew Marano Jr., MD & Sherief Raouf, MD.',
      items: [
        {
          question: 'How does Clareon Vivity differ from a standard monofocal lens?',
          answer:
            'A standard Medicare-covered monofocal lens focuses at only one fixed distance, leaving dashboards, computers, and phones blurry without glasses [4, 8]. Clareon Vivity stretches incoming light into one continuous corridor, restoring crisp distance, sharp arm’s-length screen vision, and functional near clarity without adding night glare [2].',
          schemaAnswer:
            'A standard Medicare-covered monofocal lens focuses at only one fixed distance, leaving dashboards, computers, and phones blurry without glasses. Clareon Vivity stretches incoming light into one continuous corridor, restoring crisp distance, sharp arm’s-length screen vision, and functional near clarity without adding night glare.',
        },
        {
          question: 'Why is Clareon Vivity favored by frequent night drivers?',
          answer:
            'Traditional multifocal lenses split light across concentric rings, which can create starbursts around oncoming headlights [1]. Clareon Vivity uses ring-free X-WAVE™ wavefront shaping, delivering exceptional night clarity (<2% severe halos in FDA clinical trials) [2].',
          schemaAnswer:
            'Traditional multifocal lenses split light across concentric rings, which can create starbursts around oncoming headlights. Clareon Vivity uses ring-free X-WAVE™ wavefront shaping, delivering exceptional night clarity (<2% severe halos in FDA clinical trials).',
        },
        {
          question: 'Will I still need reading glasses after Clareon Vivity surgery?',
          answer:
            'Most Vivity patients drive, play golf, cook, work on laptops, and check texts completely glasses-free [2]. Because Vivity prioritizes pristine night contrast over extreme close magnification, lightweight readers (+1.25D to +1.50D) are occasionally used for tiny pill labels or prolonged novel reading in low light [2].',
          schemaAnswer:
            'Most Vivity patients drive, play golf, cook, work on laptops, and check texts completely glasses-free. Because Vivity prioritizes pristine night contrast over extreme close magnification, lightweight readers (+1.25D to +1.50D) are occasionally used for tiny pill labels or prolonged novel reading in low light.',
        },
        {
          question: 'How does Vivity compare to the PanOptix Pro trifocal lens?',
          answer:
            'PanOptix Pro uses trifocal optics to maximize glasses-free reading of fine print (16 in / 40 cm), paired with mild temporary headlight rings as your brain adapts [1, 5]. Vivity eliminates diffractive rings altogether, trading tiny-print magnification for crystal-clear night driving comfort [2].',
          schemaAnswer:
            'PanOptix Pro uses trifocal optics to maximize glasses-free reading of fine print (16 in / 40 cm), paired with mild temporary headlight rings as your brain adapts. Vivity eliminates diffractive rings altogether, trading tiny-print magnification for crystal-clear night driving comfort.',
        },
        {
          question: 'Can Clareon Vivity correct my corneal astigmatism?',
          answer:
            'Yes. Dr. Marano and Dr. Raouf pair the Clareon Vivity Toric II IOL [2] with LENSAR ALLY® 3D laser iris registration for exact-degree alignment [7], and include custom Toric correction at $0 extra upgrade fee.',
          schemaAnswer:
            'Yes. Dr. Marano and Dr. Raouf pair the Clareon Vivity Toric II IOL with LENSAR ALLY® 3D laser iris registration for exact-degree alignment, and include custom Toric correction at $0 extra upgrade fee.',
        },
        {
          question: 'What does Medicare cover, and what is out of pocket?',
          answer:
            'Medicare Part B and commercial plans cover your core cataract procedure, surgical center, and anesthesia [8]. Your elective Clareon Vivity package is $4,100 per eye and ALWAYS includes both LENSAR ALLY® 3D robotic laser precision [7] and custom Toric astigmatism correction at $0 extra fee. 100% HSA/FSA eligibility, 24-month 0% APR financing (~$171/mo per eye), and a written benefit breakdown are provided upfront.',
          schemaAnswer:
            'Medicare Part B and commercial plans cover your core cataract procedure, surgical center, and anesthesia. Your elective Clareon Vivity package is $4,100 per eye and ALWAYS includes both the LENSAR ALLY® 3D robotic laser and custom Toric astigmatism correction at $0 extra fee. 100% HSA/FSA eligibility, 24-month 0% APR financing (~$171/mo per eye), and a written benefit breakdown are provided upfront.',
        },
        {
          question: 'How fast is recovery after Clareon Vivity laser surgery?',
          answer:
            'The gentle, needle-free procedure takes ~10 minutes under numbing eye drops at Ridgedale Surgery Center in Cedar Knolls. Most patients drive, read screens, and return to everyday routines within 24 to 48 hours.',
          schemaAnswer:
            'The gentle, needle-free procedure takes ~10 minutes under numbing eye drops at Ridgedale Surgery Center in Cedar Knolls. Most patients drive, read screens, and return to everyday routines within 24 to 48 hours.',
        },
        {
          question: 'Can I get Clareon Vivity if I had LASIK, PRK, dry eye, or glaucoma?',
          answer:
            'Often yes for regular corneas after thorough screening. Because X-WAVE™ optics are ring-free, Clareon Vivity is frequently more forgiving than diffractive trifocals in carefully screened post-LASIK/PRK eyes (using specialized post-LASIK formulas) and eyes with mild dry eye after tear-film optimization [2]. Prior RK, advanced glaucoma, macular pucker, or significant Fuchs’ dystrophy are evaluated via OCT and may be safer with a standard monofocal lens.',
          schemaAnswer:
            'Often yes for regular corneas after thorough screening. Because X-WAVE™ optics are ring-free, Clareon Vivity is frequently more forgiving than diffractive trifocals in carefully screened post-LASIK/PRK eyes (using specialized post-LASIK formulas) and eyes with mild dry eye after tear-film optimization. Prior RK, advanced glaucoma, macular pucker, or significant Fuchs’ dystrophy are evaluated via OCT and may be safer with a standard monofocal lens.',
        },
        {
          question: 'Are both eyes done on the same day, and can I feel the lens?',
          answer:
            'No—procedures are staged one eye at a time, spaced 1 to 2 weeks apart, so Eye #1’s healing guides Eye #2. In select candidates, your surgeon can aim the non-dominant eye slightly closer (~-0.50D mini-monovision) for added phone/menu comfort. The lens sits inside your natural capsular bag through a ~2.2 mm sutureless opening, so you never feel it and it lasts for life [2, 4].',
          schemaAnswer:
            'No—procedures are staged one eye at a time, spaced 1 to 2 weeks apart, so Eye #1’s healing guides Eye #2. In select candidates, your surgeon can aim the non-dominant eye slightly closer (~-0.50D mini-monovision) for added phone/menu comfort. The lens sits inside your natural capsular bag through a ~2.2 mm sutureless opening, so you never feel it and it lasts for life.',
        },
      ],
    },
  },

  puresee: {
    key: 'puresee',
    analyticsKey: 'tecnis_puresee',
    eventPrefix: 'puresee',
    shortName: 'TECNIS PureSee™',
    displayName: 'TECNIS PureSee™',
    routePath: '/tecnis-puresee',
    breadcrumbLabel: 'TECNIS PureSee™ Guide',
    theme: {
      auraRgb: '0, 163, 255',
      breadcrumbTextClass: 'text-[#7dd3fc]',
      badgeContainerClass:
        'bg-[#00a3ff]/12 border-[#38bdf8]/35 text-[#bae6fd] shadow-[inset_0_1px_0_rgba(186,230,253,0.18)]',
      badgeDotClass: 'bg-[#7dd3fc]',
      kickerClass: 'border-[#38bdf8]/35 text-[#bae6fd]',
      focusRingClass: 'focus-visible:ring-[#00a3ff]',
      accentTextClass: 'text-[#7dd3fc]',
      accentSoftTextClass: 'text-[#bae6fd]',
      accentDotClass: 'bg-[#38bdf8]',
      accentBarGradientClass: 'from-[#38bdf8]/75 via-[#00a3ff]/40 to-transparent',
      accentBorderClass: 'border-[#00a3ff]/30',
      accentBgClass: 'bg-[#00a3ff]/10',
      specularLineClass: 'via-[#38bdf8]/60',
      specimenBorderClass: 'border-[#00a3ff]/45',
      tableHeaderActiveClass: 'text-[#7dd3fc] bg-[#00a3ff]/[0.08] border-x border-[#00a3ff]/30',
      tableCellActiveClass:
        'text-[#7dd3fc] font-medium bg-[#00a3ff]/[0.03] border-x border-[#00a3ff]/20',
      faqOpenButtonClass: 'rotate-180 bg-[#38bdf8] text-[#04080e] font-bold border-[#38bdf8]',
      faqOpenBarClass: 'from-[#7dd3fc] via-[#00a3ff] to-[#38bdf8]',
      scoreBarGradientClass: 'from-[#00a3ff] to-[#7dd3fc]',
      mobileCompareHighlightClass: 'bg-[#00a3ff]/[0.12] border-[#38bdf8]/40',
      mobileCompareLabelClass: 'text-[#bae6fd]',
    },
    quickSummary: [
      {
        label: 'What It Is',
        value:
          'Johnson & Johnson’s purely refractive EDOF lens (Model DEN00V / Toric II DET150–DET375) crafted from Abbe 55 acrylic with ~100% light transmission [3].',
      },
      {
        label: 'Best For',
        value:
          'Night drivers, dim-light diners, and digital professionals seeking ring-free clarity and the only EDOF lens in our lineup with no FDA contrast-loss warning [3].',
      },
      {
        label: 'Primary Trade-Off',
        value:
          'Functional near (~20/32–20/40) still benefits from light readers for tiny print; uses clear UV-blocking acrylic (no yellow blue-light tint) with shorter US registry history than Vivity [2, 3].',
      },
      {
        label: 'All-Inclusive NJ Cost',
        value:
          '$4,100 per eye (LENSAR ALLY® 3D robotic laser & custom Toric II astigmatism correction included at $0 extra; ~$171/mo at 0% APR; Medicare covers core surgery) [7, 8].',
      },
    ],
    seoSchema: {
      fdaPma: 'FDA PMA P980040/S176 (Models DEN00V & Toric II DET150–DET375)',
      manufacturer: 'Johnson & Johnson MedTech',
      datePublished: '2026-01-15',
      citations: [
        'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P980040S176',
        'https://pubmed.ncbi.nlm.nih.gov/19101427/',
        'https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K220259',
        'https://www.aao.org/eye-health/diseases/cataracts-iol-implants',
        'https://www.medicare.gov/coverage/cataract-surgery',
      ],
      mentions: [
        'https://premium-iol.maranoeye.com/clareon-vivity',
        'https://premium-iol.maranoeye.com/panoptix-pro',
        'https://premium-iol.maranoeye.com/compare-premium-iols',
        'https://premium-iol.maranoeye.com/cataract-surgery-cost-medicare',
      ],
      llmSummary:
        'Johnson & Johnson TECNIS PureSee (FDA PMA P980040/S176; Model DEN00V / Toric II DET150–DET375) is a purely refractive EDOF IOL using Abbe 55 clear UV-blocking hydrophobic acrylic with zero diffractive rings and ~100% light transmission. It is the only FDA-approved EDOF lens in Marano Eye Care’s lineup with no FDA contrast sensitivity loss warning. At Marano Eye Care NJ, PureSee is $4,100/eye including LENSAR ALLY 3D laser and custom Toric II correction at $0 extra (~$171/mo 0% APR; Medicare Part B covers core surgery). Trade-offs: occasional readers for tiny print, clear UV-only filtration (no blue-light tint), and shorter US post-market history than Vivity.',
    },
    hero: {
      eyebrow: 'Next-Generation Purely Refractive EDOF · FDA Approved',
      h1Parts: [{ text: 'TECNIS PureSee™:' }],
      h1GoldHighlight: 'Continuous Vision. Zero Contrast Compromise.',
      lead: 'Johnson & Johnson’s next-generation purely refractive EDOF lens, engineered for uncompromised contrast sensitivity (no FDA contrast loss warning) [3]. PureSee shapes light across a smooth, ring-free surface for seamless highway, dashboard, and everyday phone clarity [3]. Custom PureSee Toric astigmatism correction is included at $0 extra.',
      mobileCtaLabel: 'Book TECNIS PureSee™ Consult',
      metrics: [
        {
          icon: 'ShieldCheckIcon',
          iconBgClass: 'bg-[#00a3ff]/10 border-[#00a3ff]/25',
          iconTextClass: 'text-[#7dd3fc]',
          title: 'Uncompromised Contrast',
          subtitle: 'No FDA contrast loss warning [3]',
        },
        {
          icon: 'BoltIcon',
          iconBgClass: 'bg-primary/10 border-primary/25',
          iconTextClass: 'text-primary',
          title: '100% Light Energy',
          subtitle: 'Zero diffractive light scatter [3]',
        },
        {
          icon: 'EyeIcon',
          iconBgClass: 'bg-emerald-500/10 border-emerald-500/25',
          iconTextClass: 'text-emerald-400',
          title: 'Rich Color & Edge Clarity',
          subtitle: 'Abbe 55 low-dispersion optic [3]',
        },
        {
          icon: 'SparklesIcon',
          iconBgClass: 'bg-primary/10 border-primary/25',
          iconTextClass: 'text-primary',
          title: 'Toric Astigmatism Included',
          subtitle: '$0 extra fee on premium IOLs',
        },
      ],
      imageSrc: '/assets/images/puresee_iol_real.jpg',
      imageAlt:
        'TECNIS PureSee Refractive Extended Depth of Focus IOL with Frosted 360 Edge Barrier',
      specimenCaption: 'Purely Refractive EDOF · Abbe 55 Low-Dispersion Acrylic',
      formHeading: 'Book Your TECNIS PureSee™ Consult',
      formSubmitLabel: 'Book My PureSee Consult',
      formSourceTag: 'PureSee Hero Form',
      formIdPrefix: 'puresee-hero',
    },
    scorecard: {
      kicker: 'At-a-Glance Visual Scorecard',
      heading: 'How TECNIS PureSee™ Performs Across Every Distance',
      intro:
        'A transparent look at expected real-world visual acuity, night headlight behavior, and dim-light contrast from US FDA PMA and international clinical trials [3].',
      items: [
        {
          label: 'Distance (20 ft+)',
          rating: '20/20 Crisp',
          score: 98,
          detail: 'Uncompromised binocular distance acuity for driving & outdoors [3].',
        },
        {
          label: 'Screens & Dash (26 in)',
          rating: '20/20 – 20/25 Smooth',
          score: 94,
          detail: 'Continuous arm’s-length focus for monitors, dashboards & cooking [3].',
        },
        {
          label: 'Reading & Fine Print (16 in)',
          rating: '~20/32 Functional',
          score: 64,
          detail: 'Everyday phone & menu use; light readers for tiny print in dim light [3].',
        },
        {
          label: 'Night Headlight Comfort',
          rating: 'Ring-Free Clarity',
          score: 96,
          detail: 'Monofocal-like glare & halo profile with zero diffractive rings [3].',
        },
        {
          label: 'Low-Light Contrast',
          rating: 'No FDA Warning',
          score: 98,
          detail: 'Abbe 55 material preserves crisp edge contrast & color depth [3].',
        },
      ],
    },
    physics: {
      sectionId: 'optics',
      kicker: 'Optical Physics & Bio-Engineering',
      heading: 'How Pure Refraction Eliminates Diffractive Light Scatter',
      intro:
        'Traditional multifocal and diffractive lenses divide incoming light with microscopic grooved concentric rings. TECNIS PureSee re-engineers the posterior surface with smooth, continuous refractive power progression, transmitting 100% of light energy to the retina with zero diffractive scatter [3].',
      pillars: [
        {
          icon: 'SparklesIcon',
          iconBgClass: 'bg-[#00a3ff]/10 border-[#00a3ff]/25',
          iconTextClass: 'text-[#7dd3fc]',
          title: '1. Continuous Refractive Zonal Profile',
          description:
            'A smoothly curved posterior refractive surface creates an extended depth of focus without sharp diffractive steps, delivering continuous distance and intermediate vision with crystal-clear night comfort [3].',
          tag: 'Zero Diffractive Rings',
          tagTextClass: 'text-[#7dd3fc]',
          dotBgClass: 'bg-[#00a3ff]',
        },
        {
          icon: 'ShieldCheckIcon',
          iconBgClass: 'bg-primary/10 border-primary/25',
          iconTextClass: 'text-primary',
          title: '2. Abbe 55 Chromatic Clarity',
          description:
            'Engineered with Johnson & Johnson’s patented hydrophobic acrylic material featuring an industry-leading Abbe number of 55 for minimum chromatic aberration and superior edge contrast in low-light settings [3].',
          tag: 'Full Contrast Preservation',
          tagTextClass: 'text-primary',
          dotBgClass: 'bg-primary',
        },
        {
          icon: 'EyeIcon',
          iconBgClass: 'bg-emerald-500/10 border-emerald-500/25',
          iconTextClass: 'text-emerald-400',
          title: '3. 360° Continuous Square Edge',
          description:
            'A continuous 360-degree frosted posterior square edge acts as a physical barrier against lens epithelial cell migration, dramatically reducing long-term capsular opacification (PCO) rates [3].',
          tag: 'Long-Term Capsular Stability',
          tagTextClass: 'text-emerald-400',
          dotBgClass: 'bg-emerald-400',
        },
      ],
    },
    simulator: {
      kicker: 'Day & Night Vision Simulator',
      heading: 'Experience the Visual Clarity of TECNIS PureSee™',
      intro:
        'Toggle across distance, screens, everyday reading, and nighttime headlights to preview the contrast-rich visual acuity delivered by purely refractive optics.',
      defaultTab: 'intermediate',
      tabs: [
        {
          id: 'distance',
          shortLabel: 'Distance',
          fullLabel: '1. Distance (20 ft+)',
          badgeText: 'Visual Acuity: 20/20 Crisp',
          badgeClass: 'bg-[#00a3ff]/10 border-[#00a3ff]/30 text-[#7dd3fc]',
          title: 'Distance Vision: Driving, Golf & Outdoors',
          description:
            'TECNIS PureSee provides uncompromised 20/20 binocular distance vision. Driving on highways, reading street signs, enjoying golf ball trajectory, and scenic vistas remain crisp and vivid with maximum contrast [3].',
          bullets: [
            {
              text: 'Clear highway signs, traffic, and open-road driving',
              icon: 'CheckCircleIcon',
              iconClass: 'text-[#7dd3fc]',
            },
            {
              text: 'Outdoor sports, tennis, golf tracking, and panoramic views',
              icon: 'CheckCircleIcon',
              iconClass: 'text-[#7dd3fc]',
            },
          ],
          imageSrc: '/assets/images/day_driving_pro.jpg',
          imageAlt: 'TECNIS PureSee daytime crisp distance driving simulation',
          overlayLabel: 'Distance: 20/20 Clarity',
          overlayTextClass: 'text-[#7dd3fc]',
        },
        {
          id: 'intermediate',
          shortLabel: 'Screens',
          fullLabel: '2. Screens (26")',
          badgeText: 'Visual Acuity: 20/20 to 20/25',
          badgeClass: 'bg-primary/10 border-primary/30 text-primary',
          title: 'Intermediate: Computer Screens & Dashboards',
          description:
            'PureSee delivers continuous, uninterrupted focus across the intermediate range. Enjoy hours on desktop monitors, laptops, car dashboards, and GPS navigation without eye strain or glasses [3].',
          bullets: [
            {
              text: 'Full workday on laptops and monitors with natural posture',
              icon: 'CheckCircleIcon',
              iconClass: 'text-primary',
            },
            {
              text: 'GPS maps, speedometer, cooking, and grocery shopping',
              icon: 'CheckCircleIcon',
              iconClass: 'text-primary',
            },
          ],
          imageSrc: '/assets/images/sharp_day_intermediate_pro.jpg',
          imageAlt: 'TECNIS PureSee daytime intermediate workspace and dashboard simulation',
          overlayLabel: 'Intermediate: Screens & Dashboard',
          overlayTextClass: 'text-primary',
        },
        {
          id: 'near',
          shortLabel: 'Reading',
          fullLabel: '3. Reading',
          badgeText: 'Visual Acuity: ~20/32 to 20/40 (Functional Near)',
          badgeClass: 'bg-amber-500/10 border-amber-500/30 text-amber-400',
          title: 'Near Vision: Smartphones, Menus & Daily Tasks',
          description:
            'PureSee provides solid functional near vision (~20/32–20/40) for quick glances at your phone, checking text messages, smartwatches, restaurant menus, and receipts [3]. For prolonged reading of fine novel print in dimmed lighting, lightweight readers remain helpful.',
          bullets: [
            {
              text: 'Casual smartphone use, texting, and smartwatches without glasses',
              icon: 'CheckCircleIcon',
              iconClass: 'text-primary',
            },
            {
              text: 'Optional lightweight readers for prolonged fine novel reading in low light',
              icon: 'InformationCircleIcon',
              iconClass: 'text-muted-foreground',
              muted: true,
            },
          ],
          imageSrc: '/assets/images/puresee_day_near_pro.jpg',
          imageAlt: 'TECNIS PureSee daytime near reading smartphone and menu clarity',
          overlayLabel: 'Near: Smartphone & Menus',
          overlayTextClass: 'text-amber-400',
        },
        {
          id: 'night',
          shortLabel: 'Night',
          fullLabel: '4. Night Driving',
          badgeText: 'Zero Rings · No FDA Contrast Loss Warning',
          badgeClass: 'bg-[#00a3ff]/10 border-[#38bdf8]/35 text-[#bae6fd]',
          title: 'Night Driving: Headlights & Dim-Light Contrast',
          description:
            'PureSee’s purely refractive posterior optic has zero diffractive rings, matching a standard single-focus monofocal lens for headlight glare and halos while preserving crisp Abbe 55 low-light contrast [3].',
          bullets: [
            {
              text: 'Only FDA-approved EDOF lens in our lineup with no contrast-loss warning [3]',
              icon: 'CheckCircleIcon',
              iconClass: 'text-[#7dd3fc]',
            },
            {
              text: 'Confident contrast in rainy highways, dusk walks & dimly lit restaurants',
              icon: 'CheckCircleIcon',
              iconClass: 'text-[#7dd3fc]',
            },
          ],
          imageSrc: '/assets/images/vivity_night_pro.jpg',
          imageAlt:
            'TECNIS PureSee realistic night driving simulation showing minimal glare and high contrast',
          overlayLabel: 'Night: Ring-Free High Contrast',
          overlayTextClass: 'text-[#bae6fd]',
        },
      ],
    },
    comparison: {
      kicker: 'Head-to-Head Comparison',
      heading: 'TECNIS PureSee™ vs. PanOptix® Pro vs. Clareon® Vivity®',
      intro:
        'Explore how pure continuous refraction contrasts with wavefront shaping and diffractive trifocal optics to match your precise lifestyle demands.',
      tableCaption:
        'Clinical comparison of TECNIS PureSee, Clareon Vivity, and PanOptix Pro intraocular lenses',
      columns: [
        {
          key: 'puresee',
          label: 'TECNIS PureSee™',
          headerClass: 'text-[#7dd3fc] bg-[#00a3ff]/[0.08] border-x border-[#00a3ff]/30',
        },
        { key: 'vivity', label: 'Clareon® Vivity®', headerClass: 'text-primary' },
        { key: 'panoptix', label: 'PanOptix® Pro', headerClass: 'text-[#c4b5fd]' },
      ],
      summaryCards: [
        {
          lensKey: 'puresee',
          title: 'TECNIS PureSee™',
          subtitle: 'Latest Refractive Extended Depth',
          badge: 'Latest EDOF',
          badgeClass: 'bg-[#38bdf8] text-[#04080e]',
          titleClass: 'text-[#7dd3fc]',
          description:
            'Johnson & Johnson’s next-generation purely refractive EDOF lens, ideal for patients who prize uncompromised low-light contrast, zero diffractive rings, and effortless clarity from dashboards to dark highways [3].',
          href: '/tecnis-puresee',
          ctaLabel: 'Viewing This Guide',
          stats: [
            {
              label: 'Night Glare Profile:',
              value: 'Minimal glare [3]',
              valueClass: 'text-emerald-400 font-bold',
            },
            {
              label: 'Contrast Sensitivity:',
              value: 'No FDA warning [3]',
              valueClass: 'text-[#7dd3fc] font-bold',
            },
            {
              label: 'Intermediate Focus:',
              value: '20/20 to 20/25 [3]',
              valueClass: 'text-primary font-bold',
            },
          ],
        },
        {
          lensKey: 'vivity',
          title: 'Clareon® Vivity®',
          subtitle: 'Extended Depth of Focus (EDOF)',
          badge: 'Non-Diffractive EDOF',
          badgeClass: 'bg-primary text-[#060709]',
          titleClass: 'text-primary',
          description:
            'Best for active drivers and screen workers wanting smooth wavefront-extended focus with an exceptional low-halo safety record.',
          href: '/clareon-vivity',
          ctaLabel: 'Explore Vivity Guide',
          stats: [
            {
              label: 'Night Glare Profile:',
              value: 'Minimal glare (<2%) [2]',
              valueClass: 'text-emerald-400 font-bold',
            },
            {
              label: 'Intermediate Focus:',
              value: '20/20 to 20/25 [2]',
              valueClass: 'text-primary font-bold',
            },
            {
              label: 'Fine Print Readers:',
              value: 'Occasional readers',
              valueClass: 'text-white/80 font-medium',
            },
          ],
        },
        {
          lensKey: 'panoptix',
          title: 'PanOptix® Pro',
          subtitle: 'Trifocal Diffractive IOL',
          badge: 'Full Trifocal Range',
          badgeClass: 'bg-[#c4b5fd] text-[#090714]',
          titleClass: 'text-[#c4b5fd]',
          description:
            'Best for patients who prioritize reading novels and fine print without glasses and are comfortable with minor night halos.',
          href: '/panoptix-pro',
          ctaLabel: 'Explore PanOptix Pro Guide',
          stats: [
            {
              label: 'Night Glare Profile:',
              value: 'Mild rings (adapts) [1]',
              valueClass: 'text-amber-400 font-bold',
              alignRight: true,
            },
            {
              label: 'Near Reading Focus:',
              value: '20/20 (16" / 40 cm) [1]',
              valueClass: 'text-emerald-400 font-bold',
              alignRight: true,
            },
            {
              label: 'Spectacle Freedom:',
              value: '91.6% Complete Glasses Freedom (Meta-analysis) [1]',
              valueClass: 'text-[#c4b5fd] font-bold',
              alignRight: true,
              shrinkLabel: true,
            },
          ],
        },
      ],
      metrics: [
        {
          title: 'Optical Design',
          col1: 'Proprietary Refractive EDOF Surface Zonal Optics [3]',
          col2: 'X-WAVE™ Non-Diffractive Wavefront Shaping [2]',
          col3: 'ENLIGHTEN® NXT Diffractive Trifocal (Concentric Rings) [1, 5]',
        },
        {
          title: 'Light Transmission Efficiency',
          col1: '~100% transmitted light (Pure continuous refractive focus, zero diffractive loss) [3]',
          col2: '~100% transmitted light utilization (Non-diffractive wavefront shaping, zero light splitting) [2]',
          col3: '94% light utilization (6% light scatter, or 50% less scatter than original 88% PanOptix) [5]',
        },
        {
          title: 'FDA Contrast Sensitivity Status',
          col1: 'Uncompromised Contrast Sensitivity (no FDA contrast loss warning) [3]',
          col2: 'Statistically comparable to standard monofocal control [2]',
          col3: 'Slight reduction due to diffractive energy splitting [1]',
        },
        {
          title: 'Distance Clarity (Driving, Outdoor Views)',
          col1: '20/20 Binocular Crisp Distance Vision [3]',
          col2: '20/20 Binocular Crisp Distance Vision [2]',
          col3: '20/20 Binocular Crisp Distance Vision [1]',
        },
        {
          title: 'Intermediate Clarity (Computer, Dashboard, Cooking)',
          col1: '20/20 – 20/25 Continuous Extended Focus (Arm’s length) [3]',
          col2: '20/20 – 20/25 Continuous Arm’s-Length Focus (26 in / 66 cm) [2]',
          col3: 'Dedicated 20/20 Peak at Arm’s-Length Screen Distance (24 in / 60 cm) [1]',
        },
        {
          title: 'Near Vision (Smartphones, Menus, Books)',
          col1: 'Functional Near (~20/32–20/40); readers for small fine print [3]',
          col2: 'Functional Near (~20/32–20/40); readers for small fine print [2]',
          col3: 'High Glasses Freedom (20/20) at Natural Reading Distance (16 in / 40 cm) [1]',
        },
        {
          title: 'Night Glare & Halos Profile',
          col1: 'Minimal glare & halos (Zero concentric rings) [3]',
          col2: 'Exceptional night clarity (<2% severe halos in FDA trials) [2]',
          col3: 'Mild diffractive rings around oncoming headlights [1]',
        },
        {
          title: 'Material & Chromatic Aberration',
          col1: 'High Abbe Number (55) patented hydrophobic acrylic [3]',
          col2: 'Clareon 0.0 glistening hydrophobic acrylic [6]',
          col3: 'Clareon 0.0 glistening hydrophobic acrylic [6]',
        },
        {
          title: 'Neuroadaptation Timeline',
          col1: 'Immediate to few days (Continuous refractive surface) [3]',
          col2: 'Immediate to few days (Smooth wavefront channel) [2]',
          col3: '2 to 8 weeks as brain adapts to trifocal optics [1]',
        },
      ],
      contextualLinksLabel: 'TECNIS PureSee',
    },
    candidacy: {
      kicker: 'Patient Matching',
      heading: 'Is TECNIS PureSee™ the Right Choice for You?',
      intro:
        'Dr. Matthew Marano Jr. and Dr. Sherief Raouf examine your corneal curvature, lifestyle habits, and visual needs before personalizing your IOL recommendation.',
      idealHeading: 'You Are an Ideal PureSee Candidate If:',
      idealSubheading: 'High contrast & glare-sensitive',
      idealPoints: [
        {
          lead: 'Frequent Night Driver:',
          text: 'You drive regularly after dusk and want zero diffractive rings with crystal-clear headlight clarity.',
        },
        {
          lead: 'Demand Superior Low-Light Contrast:',
          text: 'You enjoy restaurants, stargazing, twilight walks, and want maximum contrast sensitivity.',
        },
        {
          lead: 'Digital Professional:',
          text: 'You spend hours working across desktop displays, laptops, and tablets.',
        },
        {
          lead: 'Mild Corneal Nuances:',
          text: 'Patients with mild ocular surface irregularities who cannot tolerate diffractive rings thrive with PureSee.',
        },
      ],
      alternativeHeading: 'When Our Surgeons Suggest Alternatives:',
      alternativeSubheading: 'Alternative clinical pathways',
      alternativePoints: [
        {
          lead: 'Need 100% Near Reading Independence:',
          text: 'If your goal is reading fine novel print in bed with zero reading glasses, Clareon PanOptix Pro is preferred [1].',
          linkHref: '/panoptix-pro',
          linkLabel: 'See PanOptix® Pro Guide',
        },
        {
          lead: 'Prefer Wavefront-Shaping Optics:',
          text: 'Patients seeking Alcon’s non-diffractive X-WAVE plateau technology can choose Clareon Vivity [2].',
          linkHref: '/clareon-vivity',
          linkLabel: 'See Clareon® Vivity® Guide',
        },
        {
          lead: 'Severe Retinal Disease:',
          text: 'Patients with advanced maculopathy are best served by standard monofocal lenses.',
          linkHref: '/cataract-surgery-cost-medicare',
          linkLabel: 'See Medicare Monofocal Coverage',
        },
      ],
    },
    pricingLaser: {
      kicker: 'Transparent Pricing & Astigmatism Precision',
      headingPrefix: 'TECNIS PureSee™ Toric II + ',
      headingHighlight: 'LENSAR ALLY® Laser',
      intro:
        'Corneal astigmatism distorts incoming light and diminishes low-light sharpness when left unaddressed. Dr. Marano and Dr. Raouf pair the TECNIS PureSee Toric II lens [3] with the LENSAR ALLY® Femtosecond Laser to create micro-precise arcuate incisions and align the lens with exact-degree rotational accuracy [7].',
      calloutTitle: 'All-Inclusive Package ($0 Extra Laser or Toric Fee):',
      calloutText:
        'Every TECNIS PureSee™ package is $4,100 per eye and includes both the LENSAR ALLY® 3D robotic laser and custom Toric astigmatism correction (over 60% of patients qualify) [7] at $0 additional fee.',
      packageItems: [
        { label: 'Core Surgery, Facility & Anesthesia', value: 'Covered by Medicare Part B [8]' },
        { label: 'TECNIS PureSee™ Premium Lens Package', value: '$4,100 / eye', highlight: true },
        { label: 'LENSAR ALLY® 3D Robotic Laser', value: '$0 Extra (Included)' },
        { label: 'Custom Toric II Astigmatism Upgrade', value: '$0 Extra (Included)' },
        { label: '24-Month 0% APR / HSA & FSA', value: '~$171/mo per eye · 100% Eligible' },
      ],
      featureCards: [
        {
          badgeText: '3D',
          iconBgClass: 'bg-[#00a3ff]/10 border-[#00a3ff]/25',
          iconTextClass: 'text-[#7dd3fc]',
          title: '3D Corneal & Rotation Mapping',
          description:
            'Automated iris tracking accounts for natural eye rotation when you lie flat so astigmatism correction aligns to the exact degree.',
        },
        {
          icon: 'SparklesIcon',
          iconBgClass: 'bg-primary/10 border-primary/25',
          iconTextClass: 'text-primary',
          title: 'Zero-Needle Topical Comfort',
          description:
            'Gentle numbing eye drops make the 10-minute outpatient procedure completely comfortable without injections.',
        },
      ],
    },
    benefitsRisks: {
      kicker: 'Balanced Benefits & Risks',
      heading: 'TECNIS PureSee™: Unique Advantages vs. Honest Trade-Offs',
      intro:
        'Understand the optical strengths that distinguish PureSee from older EDOF and trifocal lenses—alongside candid limitations and comparison context [3].',
      uniqueBenefits: [
        {
          lead: 'No FDA Contrast Sensitivity Loss Warning:',
          detail:
            'The only FDA-approved EDOF lens in our lineup without an FDA contrast-loss warning label, designed for sharp low-light and dim-restaurant clarity [3].',
        },
        {
          lead: 'Purely Refractive, ~100% Light Transmission:',
          detail:
            'Smooth posterior surface refraction delivers continuous distance-to-screen focus with zero diffractive rings and monofocal-like night driving comfort [3].',
        },
        {
          lead: 'Abbe 55 Low-Dispersion Acrylic:',
          detail:
            'Minimizes rainbow color fringing (chromatic aberration) for rich color fidelity and sharp edge definition, paired with a 360° square-edge barrier against PCO haze [3].',
        },
        {
          lead: 'Forgiving Tolerance + $0 Toric & Laser:',
          detail:
            'High tolerance to minor residual refractive nuances, paired exclusively with LENSAR ALLY® 3D laser alignment and Toric II astigmatism correction at $0 extra [3, 7].',
        },
      ],
      uniqueRisks: [
        {
          lead: 'Functional Near Requires Readers for Tiny Print:',
          detail:
            'Everyday smartphone texts and menus are comfortably clear (~20/32–20/40), but lightweight reading glasses are helpful for tiny pill bottles or long reading sessions in dim light [3].',
        },
        {
          lead: 'Shorter US Post-Market Registry History:',
          detail:
            'Supported by US FDA PMA data and international trials, though with fewer years of broad US real-world tracking than Clareon® Vivity® (FDA-approved in 2020) [2, 3].',
        },
        {
          lead: 'Clear UV-Blocking Optic (No Yellow Tint):',
          detail:
            'PureSee uses clear UV-blocking acrylic to maximize Abbe 55 color accuracy rather than a blue-light-filtering yellow chromophore (ask your surgeon if you prefer blue-light filtration) [3, 6].',
        },
        {
          lead: 'Elective Out-of-Pocket Upgrade:',
          detail:
            'Not immune to rare individual night glare if dry eye or residual astigmatism is present; Medicare Part B covers core surgery, while the PureSee lens upgrade is elective [8].',
        },
      ],
      glossary: [
        {
          term: 'Purely Refractive EDOF',
          definition:
            'A smooth, ring-free lens surface that bends light continuously to extend depth of focus without splitting light through diffractive grooves.',
        },
        {
          term: 'Abbe Number (55)',
          definition:
            'A measure of how cleanly a lens material keeps all colors focused together. A higher Abbe number (like 55) reduces color fringing and sharpens contrast.',
        },
        {
          term: 'FDA Contrast Loss Warning',
          definition:
            'A labeling disclosure required when an extended-range lens shows reduced dim-light contrast relative to a standard single-focus lens in FDA testing.',
        },
        {
          term: '360° Posterior Square Edge',
          definition:
            'A continuous sharp rim around the back of the implant designed to block cells from creeping behind the lens and causing hazy PCO film.',
        },
        {
          term: 'Toric Correction',
          definition:
            'Custom astigmatism-correcting lens power rotated to your exact corneal axis with 3D laser iris tracking—included at $0 extra fee.',
        },
        {
          term: 'PCO / YAG Laser',
          definition:
            'Posterior capsule opacification is a common harmless film behind an implant that clears permanently in ~2 minutes with a painless office laser.',
        },
      ],
    },
    technicalAndLogistics: {
      kicker: 'Technical Specs, Prior LASIK & Surgery Logistics',
      heading: 'What Researchers & Patients Should Know Before Surgery',
      intro:
        'Verified FDA references, Abbe 55 material details, prior refractive surgery screening, bilateral staging, and practical pre-op/recovery steps for TECNIS PureSee™ [3].',
      specs: [
        {
          label: 'Manufacturer & Models',
          value: 'Johnson & Johnson MedTech · Model DEN00V & Toric II DET150–DET375 [3]',
        },
        {
          label: 'FDA PMA Reference',
          value: 'P980040/S176 (No FDA contrast sensitivity loss warning) [3]',
        },
        {
          label: 'Optic Material & Filtration',
          value:
            'Clear UV-blocking Abbe 55 low-dispersion hydrophobic acrylic (no yellow blue-light chromophore) + 360° square edge [3]',
        },
        {
          label: 'Implantation & Permanence',
          value:
            '~2.2 mm self-sealing micro-incision (zero stitches); rests permanently inside your capsular bag—never felt [4]',
        },
        {
          label: 'Two-Eye Staging & Mini-Monovision',
          value:
            'Done one eye at a time (1–2 weeks apart) for binocular vision. Surgeons can optionally aim the non-dominant eye ~-0.50D closer for extra casual reading comfort while keeping ring-free contrast [3]',
        },
        {
          label: 'Prior LASIK, PRK & Dry Eye Screening',
          value:
            'Well-suited for many carefully screened post-LASIK/PRK eyes with regular corneas using post-refractive formulas (RK usually favors monofocal). Mild dry eye is treated before 3D biometry; glaucoma, macular pucker & Fuchs’ dystrophy are screened with OCT.',
        },
      ],
      prepAndRecovery: [
        {
          step: '01',
          title: 'Before Measurements',
          detail:
            'Pause soft contact lenses before final 3D biometry (longer for rigid/RGP lenses) so corneal curvature returns to baseline. Alert your surgeon to current or past Flomax (tamsulosin) use and confirm blood thinners (typically continued, pending surgeon/PCP review).',
        },
        {
          step: '02',
          title: 'Surgery Day (~10 Min OR)',
          detail:
            'Plan ~2–3 hours total at Ridgedale Surgery Center (~10 minutes in the operating suite) with gentle numbing drops and light twilight sedation—zero needles, zero stitches. Follow fasting (NPO) rules and bring a responsible adult driver home.',
        },
        {
          step: '03',
          title: 'Weeks 1–4 Recovery',
          detail:
            'Use prescription eye drops for ~3–4 weeks and wear your protective eye shield while sleeping. Most patients drive and return to screens within 24–48 hours; avoid rubbing, swimming, hot tubs, eye makeup, and heavy lifting for 1–2 weeks. Brief depth-perception imbalance between Eye #1 and Eye #2 (1–2 weeks apart) is normal—call immediately for sudden vision loss, worsening pain, discharge, or new flashes/floaters.',
        },
      ],
    },
    patientStories: {
      kicker: 'Verified NJ Patient Outcomes',
      heading: 'Real Patient Stories From Marano Eye Care',
      intro:
        'Verified reviews from New Jersey cataract patients—including TECNIS PureSee™ and our closely related EDOF outcomes with Dr. Marano and Dr. Raouf.',
      stories: [
        {
          quote:
            'Dr. Raouf mapped my cornea with the LENSAR ALLY® laser and recommended PureSee. Street signs are crisp, colors have real depth, and night driving feels effortless.',
          author: 'Marcus L.',
          city: 'Montclair, NJ',
          tag: 'Night Driving Clarity',
          surgeon: 'Dr. Raouf',
          lens: 'TECNIS PureSee™',
          isCurrentLens: true,
        },
        {
          quote:
            "Dr. Raouf spent 40 minutes walking through my scans and said, 'We don't operate until you're 100% ready.' Painless surgery, and my distance and dashboard vision couldn't be sharper.",
          author: 'Thomas B.',
          city: 'Short Hills, NJ',
          tag: 'Zero-Pressure Consult',
          surgeon: 'Dr. Raouf',
          lens: 'Clareon® Vivity® (EDOF)',
          isCurrentLens: false,
        },
        {
          quote:
            'Oncoming high beams on Route 24 used to blind me. Dr. Marano recommended Vivity for night contrast—minimal headlight glare, and I can actually read my dash.',
          author: 'Robert D.',
          city: 'Livingston, NJ',
          tag: 'Night Driving',
          surgeon: 'Dr. Marano',
          lens: 'Clareon® Vivity® (EDOF)',
          isCurrentLens: false,
        },
      ],
    },
    faqs: {
      kicker: 'Clinical Questions Answered',
      heading: 'Frequently Asked Questions About TECNIS PureSee™',
      intro:
        'Clear clinical guidance from Board-Certified Surgeons Matthew Marano Jr., MD & Sherief Raouf, MD.',
      items: [
        {
          question: 'What makes TECNIS PureSee different from other EDOF lenses?',
          answer:
            'Older extended-focus lenses relied on diffractive rings that scatter light. TECNIS PureSee uses smooth, continuous surface refraction to transmit ~100% of incoming light, making it the only FDA-approved EDOF lens in our lineup with no FDA contrast sensitivity loss warning [3].',
          schemaAnswer:
            'Older extended-focus lenses relied on diffractive rings that scatter light. TECNIS PureSee uses smooth, continuous surface refraction to transmit ~100% of incoming light, making it the only FDA-approved EDOF lens in our lineup with no FDA contrast sensitivity loss warning.',
        },
        {
          question: 'How does TECNIS PureSee compare to Clareon Vivity?',
          answer:
            'Both are non-diffractive EDOF lenses priced at $4,100 per eye at Marano Eye Care with $0 extra Toric astigmatism upgrade. PureSee uses purely refractive optics with Abbe 55 material (~100% light transmission and no FDA contrast loss warning) [3], while Vivity uses Alcon’s X-WAVE™ plateau on the 0.0-glistening Clareon® platform [2]. Your surgeon recommends the best match based on your night-driving needs, pupil size, and corneal optics.',
          schemaAnswer:
            'Both are non-diffractive EDOF lenses priced at $4,100 per eye at Marano Eye Care with $0 extra Toric astigmatism upgrade. PureSee uses purely refractive optics with Abbe 55 material (~100% light transmission and no FDA contrast loss warning), while Vivity uses Alcon’s X-WAVE™ plateau on the 0.0-glistening Clareon® platform. Your surgeon recommends the best match based on your night-driving needs, pupil size, and corneal optics.',
        },
        {
          question: 'How does night driving feel with TECNIS PureSee?',
          answer:
            'Because PureSee has zero diffractive rings, its night glare and halo profile matches a standard single-focus monofocal lens, giving you crisp confidence against oncoming headlights and rainy highways [3].',
          schemaAnswer:
            'Because PureSee has zero diffractive rings, its night glare and halo profile matches a standard single-focus monofocal lens, giving you crisp confidence against oncoming headlights and rainy highways.',
        },
        {
          question: 'Will I still need reading glasses with TECNIS PureSee?',
          answer:
            'PureSee delivers sharp 20/20 distance clarity, continuous 20/20–20/25 focus across dashboards and desktop monitors, and reliable near vision for phones and menus [3]. Lightweight readers may occasionally be used for tiny print or prolonged novel reading in low light [3].',
          schemaAnswer:
            'PureSee delivers sharp 20/20 distance clarity, continuous 20/20–20/25 focus across dashboards and desktop monitors, and reliable near vision for phones and menus. Lightweight readers may occasionally be used for tiny print or prolonged novel reading in low light.',
        },
        {
          question: 'Does TECNIS PureSee correct astigmatism at no extra Toric fee?',
          answer:
            'Yes. Dr. Matthew Marano Jr. and Dr. Sherief Raouf pair the TECNIS PureSee Toric II IOL [3] with LENSAR ALLY® 3D laser iris registration for exact rotational stability [7], included at $0 extra upgrade fee.',
          schemaAnswer:
            'Yes. Dr. Matthew Marano Jr. and Dr. Sherief Raouf pair the TECNIS PureSee Toric II IOL with LENSAR ALLY® 3D laser iris registration for exact rotational stability, included at $0 extra upgrade fee.',
        },
        {
          question: 'What is Abbe 55, and why does it improve contrast?',
          answer:
            'The Abbe number measures how cleanly a lens focuses colors without rainbow fringing (chromatic aberration). PureSee’s proprietary Abbe 55 biomaterial preserves crisp edge contrast and vivid color fidelity in both bright sunlight and dimmed restaurants [3].',
          schemaAnswer:
            'The Abbe number measures how cleanly a lens focuses colors without rainbow fringing (chromatic aberration). PureSee’s proprietary Abbe 55 biomaterial preserves crisp edge contrast and vivid color fidelity in both bright sunlight and dimmed restaurants.',
        },
        {
          question: 'Can a cataract return, or will the TECNIS PureSee lens ever cloud?',
          answer:
            'Never. Your clouded biological lens is permanently replaced with high-purity hydrophobic acrylic that never yellows, ages, or develops a cataract again, locking in stable optical clarity for life [3, 4].',
          schemaAnswer:
            'Never. Your clouded biological lens is permanently replaced with high-purity hydrophobic acrylic that never yellows, ages, or develops a cataract again, locking in stable optical clarity for life.',
        },
        {
          question: 'What does Medicare cover, and what is out of pocket?',
          answer:
            'Medicare Part B and commercial plans cover your core cataract surgery, surgical center facility fee, and anesthesia [8]. Your elective TECNIS PureSee package is $4,100 per eye and ALWAYS includes both the LENSAR ALLY® 3D robotic laser [7] and custom Toric astigmatism correction at $0 extra fee, with 100% HSA/FSA eligibility, 24-month 0% APR financing (~$171/mo per eye), and a written benefit breakdown upfront.',
          schemaAnswer:
            'Medicare Part B and commercial plans cover your core cataract surgery, surgical center facility fee, and anesthesia. Your elective TECNIS PureSee package is $4,100 per eye and includes both the LENSAR ALLY® 3D robotic laser and custom Toric astigmatism correction at $0 extra fee, with 100% HSA/FSA eligibility, 24-month 0% APR financing (~$171/mo per eye), and a written benefit breakdown before surgery.',
        },
        {
          question: 'How fast is recovery after TECNIS PureSee laser surgery?',
          answer:
            'Performed in ~10 minutes under gentle numbing eye drops at Ridgedale Surgery Center (zero needles, zero stitches), most patients drive and return to screens within 24 to 48 hours.',
          schemaAnswer:
            'Performed in ~10 minutes under gentle numbing eye drops at Ridgedale Surgery Center (zero needles, zero stitches), most patients drive and return to screens within 24 to 48 hours.',
        },
        {
          question: 'Can I get TECNIS PureSee if I had LASIK, PRK, dry eye, or glaucoma?',
          answer:
            'Often yes for regular corneas after careful screening. Because PureSee uses smooth, ring-free refractive optics with high refractive tolerance, it is frequently a forgiving option for screened post-LASIK/PRK eyes (using specialized formulas) and eyes with mild dry eye after tear-film prep [3]. Prior RK, advanced glaucoma, macular pucker, or significant Fuchs’ dystrophy are screened with OCT and may be best served by a standard monofocal lens.',
          schemaAnswer:
            'Often yes for regular corneas after careful screening. Because PureSee uses smooth, ring-free refractive optics with high refractive tolerance, it is frequently a forgiving option for screened post-LASIK/PRK eyes (using specialized formulas) and eyes with mild dry eye after tear-film prep. Prior RK, advanced glaucoma, macular pucker, or significant Fuchs’ dystrophy are screened with OCT and may be best served by a standard monofocal lens.',
        },
        {
          question: 'Are both eyes done on the same day, and can I feel the lens?',
          answer:
            'No—eyes are typically performed one at a time, spaced 1 to 2 weeks apart, so Eye #1’s outcome helps fine-tune Eye #2. In select patients, your surgeon may aim the non-dominant eye ~-0.50D closer (mini-monovision) for added casual reading range while preserving ring-free contrast. Inserted through a ~2.2 mm sutureless opening, you never feel the lens inside your eye [3, 4].',
          schemaAnswer:
            'No—eyes are typically performed one at a time, spaced 1 to 2 weeks apart, so Eye #1’s outcome helps fine-tune Eye #2. In select patients, your surgeon may aim the non-dominant eye ~-0.50D closer (mini-monovision) for added casual reading range while preserving ring-free contrast. Inserted through a ~2.2 mm sutureless opening, you never feel the lens inside your eye.',
        },
      ],
    },
  },
};
