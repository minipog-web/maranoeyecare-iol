export type LensKey = 'vivity' | 'panoptix' | 'puresee' | 'monofocal';

export interface CompareRow {
  parameter: string;
  vivity: string;
  panoptix: string;
  puresee: string;
  monofocal: string;
}

export const COMPARISON_ROWS: CompareRow[] = [
  {
    parameter: 'Core Optical Technology',
    vivity: 'X-WAVE™ Non-Diffractive Wavefront Shaping [2]',
    panoptix: 'ENLIGHTEN® NXT Diffractive Trifocal (Concentric Rings) [1, 5]',
    puresee: 'Purely Refractive Continuous-Power EDOF Optics [3]',
    monofocal: 'Single-Focus Aspheric Refraction (No Rings) [4]',
  },
  {
    parameter: 'Light Efficiency & Material',
    vivity: '~100% light · Clareon® 0.0-glistening blue-light acrylic [2, 6]',
    panoptix: '94% light utilization (50% less scatter) · Clareon® acrylic [5, 6]',
    puresee: '~100% light · Abbe 55 low-dispersion acrylic + 360° edge [3]',
    monofocal: '100% light to 1 focus · Medical-grade acrylic (Medicare) [4, 8]',
  },
  {
    parameter: 'Distance (Driving, Outdoors)',
    vivity: '20/20 Binocular Crisp Distance Vision [2]',
    panoptix: '20/20 Binocular Crisp Distance Vision [1]',
    puresee: '20/20 Binocular Crisp Distance Vision [3]',
    monofocal: '20/20 at one fixed focal target (distance, near, or monovision) [4, 8]',
  },
  {
    parameter: 'Computer / Dashboard',
    vivity: '20/20 – 20/25 Continuous Extended Focus (26 in / 66 cm) [2]',
    panoptix: 'Dedicated 20/20 Peak at Screen Distance (24 in / 60 cm) [1]',
    puresee: '20/20 – 20/25 Continuous Extended Focus [3]',
    monofocal: 'Blurry without glasses (set for distance) [4, 8]',
  },
  {
    parameter: 'Reading / Near',
    vivity: 'Functional Near (~20/32–20/40); readers for small fine print [2]',
    panoptix: 'High Glasses Freedom (~20/20–20/25) at 16 in / 40 cm [1]',
    puresee: 'Functional Near (~20/32–20/40); readers for small fine print [3]',
    monofocal: 'Requires reading glasses for phones, menus & books [4]',
  },
  {
    parameter: 'Night Glare / Halos',
    vivity: 'Exceptional night clarity (<2% severe halos in FDA trials) [2]',
    panoptix: 'Mild diffractive rings/halos during neuroadaptation [1]',
    puresee: 'Minimal glare & halo profile [3]',
    monofocal: 'Minimal glare risk (single-focus reference baseline)',
  },
  {
    parameter: 'Contrast Sensitivity',
    vivity: 'Statistically comparable to standard monofocal control [2]',
    panoptix: 'Slight reduction due to diffractive energy splitting [1]',
    puresee: 'Uncompromised contrast (no FDA contrast loss warning) [3]',
    monofocal: 'Highest baseline contrast (100% light to one focus)',
  },
  {
    parameter: 'Neuroadaptation',
    vivity: 'Immediate to few days; natural single-wavefront focus [2]',
    panoptix: '2–8 weeks as visual cortex adapts to 3 simultaneous images [1]',
    puresee: 'Immediate to few days; smooth refractive transition [3]',
    monofocal: 'Immediate; familiar single-distance optical profile',
  },
  {
    parameter: 'Astigmatism / Toric',
    vivity: 'Included at $0 extra (+ LENSAR ALLY® 3D laser included) [7]',
    panoptix: 'Included at $0 extra (+ LENSAR ALLY® 3D laser included) [7]',
    puresee: 'Included at $0 extra (+ LENSAR ALLY® 3D laser included) [7]',
    monofocal:
      'Standard sphere covered; standalone Toric monofocal or LENSAR ALLY® laser is elective [7, 8]',
  },
  {
    parameter: 'Best For',
    vivity: 'Night drivers, golfers & heavy computer/dashboard users [2]',
    panoptix: 'Avid readers seeking maximum glasses freedom (91.6%*) [1]',
    puresee: 'Low-light & dim-environment contrast priority [3]',
    monofocal: 'Macular/retinal conditions or lowest out-of-pocket cost [8]',
  },
];

export interface ClinicalPoint {
  lead: string;
  detail: string;
}

export interface AlternativeRecommendation {
  scenario: string;
  recommendedLensKey: LensKey;
  recommendedLensName: string;
  reason: string;
}

export interface LensDetailProfile {
  id: string;
  lensKey: LensKey;
  persona: string;
  lensName: string;
  manufacturer: string;
  lensType: string;
  opticalBadge: string;
  summary: string;
  keyMetric: string;
  technologyName: string;
  platformMaterial: string;
  lightEfficiency: string;
  technologyExplanation: string;
  uniqueProperties: string[];
  strengths: ClinicalPoint[];
  weaknesses: ClinicalPoint[];
  idealCandidates: ClinicalPoint[];
  considerAlternatives: AlternativeRecommendation[];
  href: string;
  ctaLabel: string;
  accentBorder: string;
  accentBadge: string;
  accentText: string;
  accentSoftBg: string;
  imageSrc: string;
  imageAlt: string;
}

export const LENS_PROFILES: LensDetailProfile[] = [
  {
    id: 'night-driver',
    lensKey: 'vivity',
    persona: 'Night Driver / Golf & Outdoors',
    lensName: 'Clareon® Vivity®',
    manufacturer: 'Alcon',
    lensType: 'Non-Diffractive EDOF',
    opticalBadge: 'Ring-Free X-WAVE™ Plateau',
    summary:
      'Ring-free X-WAVE™ wavefront shaping delivers continuous road-to-dashboard clarity without splitting light into concentric rings [2].',
    keyMetric: '<2% severe halos in FDA trials · 20/20 intermediate',
    technologyName: 'X-WAVE™ Non-Diffractive Wavefront-Shaping Technology',
    platformMaterial:
      'Clareon® 0.0-glistening hydrophobic acrylic (UV & blue-light filtering) · STABLEFORCE® haptics [6]',
    lightEfficiency: '~100% transmitted light utilization (no light splitting) [2]',
    technologyExplanation:
      'Two smooth, microscopic surface-transition elements across a central optical plateau stretch and shift incoming light into one continuous extended focal corridor—eliminating the light-splitting concentric rings found on traditional multifocals [2].',
    uniqueProperties: [
      '#1 most-implanted non-diffractive EDOF lens in the US with 6+ years of real-world outcomes since 2020 FDA approval [2]',
      'Smooth central wavefront plateau delivers extended focus without splitting light into multiple simultaneous images [2]',
      'Built on Alcon’s Miyata Grade 0 (0.0 glistening) Clareon® acrylic with built-in UV & blue-light filtration [6]',
      'Paired exclusively with LENSAR ALLY® 3D robotic laser & custom Toric II astigmatism correction at $0 extra fee [7]',
    ],
    strengths: [
      {
        lead: 'Crisp Distance & Arm’s-Length Focus',
        detail:
          '20/20 binocular distance and continuous 20/20–20/25 intermediate clarity (26 in / 66 cm) for dashboards, laptops, cooking, and golf [2].',
      },
      {
        lead: 'Monofocal-Like Night Clarity',
        detail:
          'Ring-free optical surface yields <2% severely bothersome halos in US FDA QUVID trials for confident nighttime highway driving [2].',
      },
      {
        lead: 'Fast, Natural Neuroadaptation',
        detail:
          'Most patients adapt within hours to a few days with smooth focus transitions and no abrupt visual drop-off zones [2].',
      },
      {
        lead: 'Broad Clinical Forgiveness',
        detail:
          'Often viable for eyes with mild dry eye or subtle corneal nuances where diffractive multifocal rings are discouraged.',
      },
    ],
    weaknesses: [
      {
        lead: 'Not Built for Tiny Fine Print',
        detail:
          'Functional near vision (~20/32–20/40) covers larger smartphone text and well-lit menus, but lightweight readers (+1.25D to +1.50D) are commonly needed for small medication labels or long novel sessions in dim light [2].',
      },
      {
        lead: 'FDA Mesopic Contrast Note',
        detail:
          'While contrast sensitivity was statistically comparable to a monofocal control in FDA trials, FDA labeling notes a mild low-light contrast trade-off compared to a single-focus lens (whereas TECNIS PureSee carries no FDA contrast loss warning) [2, 3].',
      },
      {
        lead: 'Elective Upgrade Investment',
        detail:
          'Not covered by Medicare Part B beyond standard cataract surgery; HSA/FSA eligible with 0% APR financing [8].',
      },
    ],
    idealCandidates: [
      {
        lead: 'Frequent Night Highway Drivers',
        detail:
          'Commuters on Route 24, I-80, or the Parkway who want minimal headlight halos and crisp road-to-dashboard focus [2].',
      },
      {
        lead: 'Computer & Active Outdoor Lifestyles',
        detail:
          'Professionals on laptops/monitors all day, golfers, tennis players, and travelers seeking effortless everyday range.',
      },
      {
        lead: 'Proven-Track-Record Seekers',
        detail:
          'Patients who prefer a 6-year US clinical registry history and don’t mind occasional lightweight readers for tiny print [2].',
      },
      {
        lead: 'Mild Ocular Surface Nuances',
        detail:
          'Select eyes with mild dryness where a surgeon advises avoiding concentric diffractive rings.',
      },
    ],
    considerAlternatives: [
      {
        scenario: 'Maximum near reading range for books, recipes & tiny labels (16 in)',
        recommendedLensKey: 'panoptix',
        recommendedLensName: 'Clareon® PanOptix® Pro',
        reason:
          'Offers a dedicated 20/20 near focal peak and 91.6% complete spectacle freedom [1].',
      },
      {
        scenario: 'Peak low-light contrast sensitivity with no FDA contrast loss warning',
        recommendedLensKey: 'puresee',
        recommendedLensName: 'TECNIS PureSee™',
        reason:
          'Uses purely refractive Abbe 55 optics engineered for uncompromised dim-light contrast [3].',
      },
      {
        scenario: 'Advanced macular degeneration, glaucoma, or lowest out-of-pocket cost',
        recommendedLensKey: 'monofocal',
        recommendedLensName: 'Standard Monofocal',
        reason:
          'Preserves maximum single-focus retinal contrast and is covered by Medicare Part B [4, 8].',
      },
    ],
    href: '/clareon-vivity',
    ctaLabel: 'Explore Vivity Guide',
    accentBorder: 'border-primary/40 hover:border-primary/70',
    accentBadge: 'bg-primary/15 border-primary/35 text-primary',
    accentText: 'text-primary',
    accentSoftBg: 'bg-primary/[0.06]',
    imageSrc: '/assets/images/vivity_iol_real.jpg',
    imageAlt: 'Clareon Vivity non-diffractive extended depth of focus IOL',
  },
  {
    id: 'avid-reader',
    lensKey: 'panoptix',
    persona: 'Avid Reader / Broadest Near Range',
    lensName: 'Clareon® PanOptix® Pro',
    manufacturer: 'Alcon',
    lensType: 'Trifocal Diffractive IOL',
    opticalBadge: 'ENLIGHTEN® NXT Trifocal',
    summary:
      'ENLIGHTEN® NXT optics achieve 94% light utilization [5] for crisp reading at 16 in, laptops at 24 in, and driving distance [1].',
    keyMetric: '91.6% complete glasses freedom (meta-analysis)',
    technologyName: 'ENLIGHTEN® NXT Diffractive Trifocal Optical Technology',
    platformMaterial:
      'Clareon® 0.0-glistening hydrophobic acrylic (UV & blue-light filtering) · STABLEFORCE® haptics [6]',
    lightEfficiency:
      '94% light utilization (6% scatter—50% less scatter than original 88% PanOptix) [5]',
    technologyExplanation:
      'Launched in the US in May 2025, precision-etched concentric diffractive rings distribute incoming light simultaneously across three calibrated focal peaks—distance, natural arm’s-length screens (24 in / 60 cm), and close reading (16 in / 40 cm)—while capturing 94% of light energy [1, 5].',
    uniqueProperties: [
      'Only true trifocal in our lineup with a dedicated 20/20 near reading peak at 16 in (40 cm) alongside 24 in (60 cm) screen focus [1]',
      'Next-generation ENLIGHTEN® NXT optics cut stray light scatter in half (6% vs. 12% on original PanOptix) [5]',
      'Highest documented spectacle freedom (91.6% complete glasses independence in global meta-analysis; 99.2% would choose again in original FDA PMA survey) [1, 5]',
      'Paired exclusively with LENSAR ALLY® 3D robotic laser & custom Toric astigmatism correction at $0 extra fee [7]',
    ],
    strengths: [
      {
        lead: 'Broadest Near-to-Far Range',
        detail:
          'Read books, restaurant menus, smartphones, smartwatches, and fine labels without reaching for reading glasses [1].',
      },
      {
        lead: 'Natural Ergonomic Screen Distance',
        detail:
          'Intermediate peak sits at a comfortable 24 inches (60 cm)—matching laptops and monitors rather than older 32-inch trifocals [1].',
      },
      {
        lead: 'Brighter Next-Gen Trifocal Optics',
        detail:
          '94% light utilization on glistening-free Clareon® acrylic delivers crisper brightness than earlier multifocal generations [5, 6].',
      },
      {
        lead: 'Built for Close-Detail Hobbies',
        detail:
          'Ideal for reading in bed, sewing, crafts, woodworking, cooking, and frequent smartphone use.',
      },
    ],
    weaknesses: [
      {
        lead: 'Nighttime Rings & Halos',
        detail:
          'Concentric diffractive rings can produce noticeable halos or starbursts around oncoming headlights and streetlights, particularly early on [1].',
      },
      {
        lead: '2–8 Week Neuroadaptation Window',
        detail:
          'Your visual cortex requires several weeks to filter three simultaneous focal zones effortlessly [1].',
      },
      {
        lead: 'Slight Dim-Light Contrast Trade-Off',
        detail:
          'Splitting light energy across three distances mildly reduces contrast in very low-light environments compared to non-diffractive optics [1].',
      },
      {
        lead: 'Strictest Ocular Health Criteria',
        detail:
          'Requires a healthy tear film, regular cornea, and clean macula; elective out-of-pocket upgrade [8].',
      },
    ],
    idealCandidates: [
      {
        lead: 'Avid Readers & Heavy Smartphone Users',
        detail:
          'Patients whose #1 goal is retiring reading glasses for books, documents, menus, and close-up devices [1].',
      },
      {
        lead: 'Close-Detail Hobbyists',
        detail:
          'Cooks, quilters, musicians, woodworkers, and card players who rely on crisp 16-inch near acuity.',
      },
      {
        lead: 'Healthy Cornea & Macula',
        detail:
          'Patients with clean retinal OCT scans, stable tear films, and realistic expectations about mild adapting night rings [1].',
      },
      {
        lead: 'Daytime-Focused Drivers',
        detail:
          'Adults who drive primarily during the day or are comfortable with subtle nighttime headlight rings in exchange for all-day reading freedom.',
      },
    ],
    considerAlternatives: [
      {
        scenario: 'Commercial night driver, pilot, or very sensitive to headlight halos',
        recommendedLensKey: 'vivity',
        recommendedLensName: 'Clareon® Vivity®',
        reason: 'Ring-free X-WAVE™ optics keep severe halos under 2% in FDA trials [2].',
      },
      {
        scenario: 'Demand ring-free night driving plus uncompromised low-light contrast',
        recommendedLensKey: 'puresee',
        recommendedLensName: 'TECNIS PureSee™',
        reason:
          'Purely refractive EDOF with no diffractive rings and no FDA contrast loss warning [3].',
      },
      {
        scenario: 'Severe dry eye, macular disease, glaucoma, or irregular cornea',
        recommendedLensKey: 'monofocal',
        recommendedLensName: 'Standard Monofocal',
        reason:
          'Diffractive splitting degrades clarity in diseased eyes; single-focus monofocal is safer [4, 8].',
      },
    ],
    href: '/panoptix-pro',
    ctaLabel: 'Explore PanOptix Pro Guide',
    accentBorder: 'border-purple-400/35 hover:border-purple-400/70',
    accentBadge: 'bg-purple-500/15 border-purple-400/35 text-purple-300',
    accentText: 'text-purple-300',
    accentSoftBg: 'bg-purple-500/[0.06]',
    imageSrc: '/assets/images/panoptix_iol_real.jpg',
    imageAlt: 'Clareon PanOptix Pro trifocal intraocular lens',
  },
  {
    id: 'low-light-contrast',
    lensKey: 'puresee',
    persona: 'Low-Light Contrast Priority',
    lensName: 'TECNIS PureSee™',
    manufacturer: 'Johnson & Johnson Surgical Vision',
    lensType: 'Purely Refractive EDOF',
    opticalBadge: 'Pure Refractive · Abbe 55',
    summary:
      'Next-generation purely refractive zonal optics built for uncompromised low-light contrast and smooth transitions with no FDA contrast loss warning [3].',
    keyMetric: '~100% light transmission · Minimal glare profile',
    technologyName: 'Purely Refractive Continuous-Power EDOF Surface Optics',
    platformMaterial:
      'Patented Abbe 55 low-dispersion hydrophobic acrylic · 360° posterior square edge (PCO barrier) [3]',
    lightEfficiency: '~100% transmitted light energy (no diffractive rings or scatter) [3]',
    technologyExplanation:
      'Re-engineers the posterior optical surface with a smooth, continuous refractive power progression rather than diffractive grooves—elongating depth of focus while transmitting ~100% of light energy with no diffractive scatter [3].',
    uniqueProperties: [
      'Only FDA-approved EDOF lens in our lineup with NO FDA contrast sensitivity loss warning [3]',
      'High Abbe number (55) biomaterial minimizes chromatic aberration (color fringing) for sharp edge contrast and vivid color fidelity [3]',
      'Ring-free optics + ~100% light transmission for a monofocal-like night vision profile with continuous extended range [3]',
      '360° continuous posterior square edge helps inhibit secondary capsular haze (PCO), paired with $0 Toric II & LENSAR ALLY® 3D laser [3, 7]',
    ],
    strengths: [
      {
        lead: 'Uncompromised Low-Light Contrast',
        detail:
          'Excels in dimmed restaurants, rainy night highways, and dusk outdoor settings without diffractive glare rings [3].',
      },
      {
        lead: 'Seamless Distance & Screen Clarity',
        detail:
          'Delivers 20/20 distance acuity, continuous 20/20–20/25 dashboard/computer vision, and strong functional near clarity for phones and menus [3].',
      },
      {
        lead: 'Minimal Glare & Immediate Adaptation',
        detail:
          'Smooth refractive design yields minimal glare risk, few halos, and immediate-to-rapid neuroadaptation [3].',
      },
      {
        lead: 'Forgiving Refractive Tolerance',
        detail:
          'High tolerance to minor residual refractive nuances and mild ocular surface dryness compared to ring-based multifocals [3].',
      },
    ],
    weaknesses: [
      {
        lead: 'Occasional Readers for Tiny Fine Print',
        detail:
          'Functional near vision (~20/32–20/40) covers everyday smartphone use and menus, but lightweight readers are helpful for tiny pill bottles or long reading sessions in dim light [3].',
      },
      {
        lead: 'Newer US Post-Market History',
        detail:
          'Backed by rigorous US FDA PMA data (P980040/S176) and international trials, with a shorter multi-year US implantation registry than Clareon® Vivity® [2, 3].',
      },
      {
        lead: 'Elective Upgrade Investment',
        detail:
          'Not covered by Medicare Part B beyond standard cataract surgery; HSA/FSA eligible with 0% APR financing [8].',
      },
    ],
    idealCandidates: [
      {
        lead: 'Night Commuters & Dim-Light Enthusiasts',
        detail:
          'Patients who drive frequently after dark, dine in dimmed restaurants, or prize twilight visual contrast [3].',
      },
      {
        lead: 'Multi-Monitor Professionals',
        detail:
          'Engineers, executives, and creatives working across screens who want low-dispersion Abbe 55 edge crispness [3].',
      },
      {
        lead: 'Glare-Averse EDOF Candidates',
        detail:
          'Patients who prefer to avoid diffractive rings and want no FDA contrast-loss warning trade-offs [3].',
      },
      {
        lead: 'Mild Ocular Surface Nuances',
        detail:
          'Patients with mild corneal/tear-film irregularities who do not qualify for diffractive trifocal lenses.',
      },
    ],
    considerAlternatives: [
      {
        scenario: 'Want maximum glasses-free near reading for novels & tiny print (16 in)',
        recommendedLensKey: 'panoptix',
        recommendedLensName: 'Clareon® PanOptix® Pro',
        reason: 'Trifocal optics provide dedicated 20/20 reading magnification at 16 inches [1].',
      },
      {
        scenario: 'Prefer blue-light-filtering Clareon® acrylic & 6-year US EDOF track record',
        recommendedLensKey: 'vivity',
        recommendedLensName: 'Clareon® Vivity®',
        reason: 'America’s #1 implanted EDOF lens on 0.0-glistening Clareon® acrylic [2, 6].',
      },
      {
        scenario: 'Advanced macular degeneration, advanced glaucoma, or Medicare baseline budget',
        recommendedLensKey: 'monofocal',
        recommendedLensName: 'Standard Monofocal',
        reason:
          'Single-focus monofocal provides maximum retinal safety and Medicare Part B coverage [4, 8].',
      },
    ],
    href: '/tecnis-puresee',
    ctaLabel: 'Explore PureSee Guide',
    accentBorder: 'border-sky-400/35 hover:border-sky-400/70',
    accentBadge: 'bg-sky-500/15 border-sky-400/35 text-sky-300',
    accentText: 'text-sky-300',
    accentSoftBg: 'bg-sky-500/[0.06]',
    imageSrc: '/assets/images/puresee_iol_real.jpg',
    imageAlt: 'TECNIS PureSee pure refractive EDOF intraocular lens',
  },
  {
    id: 'retinal-safety',
    lensKey: 'monofocal',
    persona: 'Macular / Retinal Safety First',
    lensName: 'Standard Monofocal',
    manufacturer: 'Medicare-Covered Standard Platform',
    lensType: 'Single-Focus Baseline',
    opticalBadge: 'Single-Focus Aspheric',
    summary:
      'When macular degeneration, glaucoma, or prior corneal surgery makes a single-focus lens safer, we recommend it candidly—about 20% of eyes [4, 8].',
    keyMetric: 'Covered by Medicare Part B · Glasses for near/screens',
    technologyName: 'Single-Focus Aspheric Monofocal Refraction',
    platformMaterial:
      'Medical-grade hydrophobic acrylic (permanent, cataract-free clarity) · Medicare Part B covered [4, 8]',
    lightEfficiency: '100% of light concentrated onto one fixed focal distance [4]',
    technologyExplanation:
      'A smooth, ring-free single-power optic that focuses 100% of incoming light onto one fixed focal target—most commonly distance, but also near focus (popular with lifelong nearsighted readers) or monovision / mini-monovision (one eye set for distance, the other slightly closer)—establishing the clinical gold standard for maximum retinal contrast and minimal optical artifacts [4].',
    uniqueProperties: [
      '100% of light dedicated to a single focal target—distance, near focus, or monovision/mini-monovision—for maximum baseline retinal contrast [4]',
      'Covered by Medicare Part B & commercial medical insurance (subject to standard deductible/coinsurance) with $0 elective optic upgrade fee [8]',
      'Recommended candidly by our surgeons for ~20% of eyes evaluated when macular, optic-nerve, or corneal findings make it the safest choice [4, 8]',
      'Optional standalone Toric Monofocal (for high astigmatism with a single-focus goal) or LENSAR ALLY® 3D robotic laser (~$67/mo per eye) available [7]',
    ],
    strengths: [
      {
        lead: 'Maximum Baseline Contrast',
        detail:
          'Ideal when retinal or optic-nerve conditions already limit contrast sensitivity [4].',
      },
      {
        lead: 'Minimal Glare & Instant Adaptation',
        detail:
          'Familiar single-distance optics deliver crisp clarity with minimal glare risk and virtually immediate adaptation [4].',
      },
      {
        lead: 'Lowest Out-of-Pocket Cost',
        detail:
          'Core cataract removal, Ridgedale Surgery Center facility, anesthesia, and standard monofocal optic are covered by Medicare Part B [8].',
      },
      {
        lead: 'Clear Retinal Specialist Access',
        detail:
          'Provides an unobstructed optical view for future macular, glaucoma, or diabetic retinal care [4].',
      },
    ],
    weaknesses: [
      {
        lead: 'Single Fixed Distance Only',
        detail:
          'When focused for distance, dashboards, computers, smartphones, menus, and books are blurry without glasses [4].',
      },
      {
        lead: 'Daily Glasses or Progressives Required',
        detail:
          'Most patients rely on reading glasses, bifocals, or progressive lenses throughout every day [4].',
      },
      {
        lead: 'No Built-In Astigmatism Correction',
        detail:
          'Standard Medicare-covered monofocal optics are spherical only—residual corneal astigmatism still requires prescription glasses [7, 8].',
      },
    ],
    idealCandidates: [
      {
        lead: 'Macular, Retinal or Glaucoma Patients',
        detail:
          'Eyes with macular degeneration (AMD), epiretinal membrane, advanced glaucoma, or advanced diabetic retinopathy where optical safety comes first [4].',
      },
      {
        lead: 'Irregular Corneas / Prior Corneal Surgery',
        detail:
          'Select eyes with irregular astigmatism where multifocal or EDOF optics could introduce blur.',
      },
      {
        lead: 'Happy Glasses Wearers',
        detail:
          'Patients completely comfortable wearing progressive or reading glasses daily who simply want crisp cataract removal [4].',
      },
      {
        lead: 'Lowest-Cost Priority',
        detail: 'Patients seeking Medicare Part B coverage with minimal out-of-pocket expense [8].',
      },
    ],
    considerAlternatives: [
      {
        scenario:
          'Healthy eyes wanting reduced glasses dependence for driving + dashboards/computers with minimal night glare',
        recommendedLensKey: 'vivity',
        recommendedLensName: 'Clareon® Vivity®',
        reason:
          'Ring-free X-WAVE™ EDOF restores continuous distance-to-screen vision (<2% severe halos) [2].',
      },
      {
        scenario: 'Healthy eyes prioritizing low-light contrast & ring-free extended range',
        recommendedLensKey: 'puresee',
        recommendedLensName: 'TECNIS PureSee™',
        reason: 'Purely refractive EDOF with no FDA contrast-loss warning and Abbe 55 clarity [3].',
      },
      {
        scenario:
          'Healthy eyes wanting maximum freedom from reading glasses (books, phones, menus)',
        recommendedLensKey: 'panoptix',
        recommendedLensName: 'Clareon® PanOptix® Pro',
        reason:
          'Full trifocal range with 94% light utilization and 91.6% complete glasses freedom [1, 5].',
      },
    ],
    href: '/cataract-surgery-cost-medicare',
    ctaLabel: 'See Medicare Coverage',
    accentBorder: 'border-emerald-400/30 hover:border-emerald-400/60',
    accentBadge: 'bg-emerald-500/15 border-emerald-400/30 text-emerald-300',
    accentText: 'text-emerald-300',
    accentSoftBg: 'bg-emerald-500/[0.06]',
    imageSrc: '/assets/images/monofocal_iol_real.jpg',
    imageAlt: 'Standard Medicare-covered single-focus aspheric monofocal intraocular lens',
  },
];

export const COMPARE_OFFICES = [
  {
    city: 'Livingston',
    county: 'Essex Co.',
    phoneDisplay: '(973) 322-0100',
    phoneHref: 'tel:9733220100',
  },
  {
    city: 'Denville',
    county: 'Morris Co.',
    phoneDisplay: '(973) 625-7970',
    phoneHref: 'tel:9736257970',
  },
  {
    city: 'Newark',
    county: 'Essex Co.',
    phoneDisplay: '(973) 877-5534',
    phoneHref: 'tel:9738775534',
  },
];

export const COMPARE_FAQS = [
  {
    question: 'Which premium cataract lenses does Marano Eye Care offer?',
    schemaAnswer:
      'Marano Eye Care offers three FDA-approved premium intraocular lenses: Clareon Vivity (non-diffractive EDOF), Clareon PanOptix Pro (trifocal diffractive), and TECNIS PureSee (purely refractive EDOF), alongside standard Medicare-covered monofocal lenses when clinically safer.',
    answer:
      'We offer three FDA-approved premium intraocular lenses: Clareon® Vivity® (non-diffractive EDOF) [2], Clareon® PanOptix® Pro (trifocal) [1, 5], and TECNIS PureSee™ (purely refractive EDOF) [3]—plus standard Medicare-covered monofocal lenses when clinically safer [8].',
  },
  {
    question: 'What is the main difference between Vivity, PanOptix Pro, and PureSee?',
    schemaAnswer:
      'Clareon Vivity and TECNIS PureSee are extended depth of focus (EDOF) lenses prioritized for sharp distance, computer/dashboard clarity, and minimal night glare with occasional light readers for tiny print. PanOptix Pro is a trifocal lens designed to maximize near reading range (16 in / 40 cm) alongside distance and intermediate vision, with mild temporary headlight rings during a 2–8 week neuroadaptation period. Individual visual outcomes vary.',
    answer:
      'Clareon® Vivity® and TECNIS PureSee™ are ring-free EDOF lenses built for distance, computer/dashboard vision, and minimal night glare [2, 3]. PanOptix® Pro is a trifocal designed for maximum near reading of fine print (16 in / 40 cm) with mild temporary headlight rings during neuroadaptation [1, 5]. Individual results vary, and some patients still use light readers for certain tasks.',
  },
  {
    question: 'Why does Marano Eye Care recommend standard monofocal lenses for ~20% of eyes?',
    schemaAnswer:
      'Because optic selection is a medical decision, not a sales pitch. If 3D biometry or retinal OCT shows macular degeneration, epiretinal membrane, significant glaucoma, or irregular corneal optics, a standard Medicare-covered monofocal lens provides the safest contrast and visual quality.',
    answer:
      'Because lens selection is a medical decision, not a sales quota. When retinal imaging or corneal topography indicates macular issues, significant glaucoma, or irregular optics, a standard Medicare-covered monofocal delivers the safest visual quality [8].',
  },
  {
    question: 'Is Toric astigmatism correction really included at $0 extra?',
    schemaAnswer:
      'Yes. At Marano Eye Care, patients who choose Clareon Vivity, PanOptix Pro, or TECNIS PureSee receive custom Toric astigmatism correction paired with LENSAR ALLY 3D iris registration at no additional upgrade fee.',
    answer:
      'Yes. Patients choosing Clareon® Vivity®, PanOptix® Pro, or TECNIS PureSee™ receive custom Toric astigmatism correction paired with LENSAR ALLY® 3D iris registration [7] at $0 extra upgrade fee.',
  },
  {
    question: 'How much does Medicare cover compared to premium IOL upgrades?',
    schemaAnswer:
      'Medicare Part B and commercial insurance cover the core cataract surgery, surgical center facility fee, anesthesia, and a standard monofocal lens. Out-of-pocket investment applies only to the elective premium lens package, which includes both LENSAR ALLY 3D robotic laser precision and custom Toric astigmatism correction at $0 extra fee. HSA/FSA eligibility and 24-month 0% APR financing (from ~$171/mo per eye) are available.',
    answer:
      'Medicare Part B and commercial plans cover core cataract surgery, the Ridgedale Surgery Center facility, anesthesia, and a standard monofocal baseline [8]. Any out-of-pocket cost applies only to the elective premium lens package—which always includes both LENSAR ALLY® 3D robotic laser precision [7] and custom Toric astigmatism correction at $0 extra fee, with 100% HSA/FSA eligibility and 24-month 0% APR financing (~$171/mo per eye).',
  },
];
