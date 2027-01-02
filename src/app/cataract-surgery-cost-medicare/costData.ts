export interface CostOffice {
  city: 'Livingston' | 'Denville' | 'Newark';
  county: string;
  phone: string;
  phoneHref: string;
  address: string;
}

export const NJ_OFFICES: CostOffice[] = [
  {
    city: 'Livingston',
    county: 'Essex Co.',
    phone: '(973) 322-0100',
    phoneHref: 'tel:9733220100',
    address: '200 South Orange Ave, Suite 209, Livingston, NJ 07039',
  },
  {
    city: 'Denville',
    county: 'Morris Co.',
    phone: '(973) 625-7970',
    phoneHref: 'tel:9736257970',
    address: '16 Pocono Rd, Suite 301, Denville, NJ 07834',
  },
  {
    city: 'Newark',
    county: 'Essex Co.',
    phone: '(973) 877-5534',
    phoneHref: 'tel:9738775534',
    address: '306 Martin L. King Blvd, Newark, NJ 07102',
  },
];

export interface MedicareLineItem {
  component: string;
  billingEntity: string;
  coverageBadge: string;
  detail: string;
}

export const MEDICARE_COVERED_LINE_ITEMS: MedicareLineItem[] = [
  {
    component: 'Surgeon Fee (CPT 66984)',
    billingEntity: 'Marano Eye Care',
    coverageBadge: 'Medicare Part B Covered',
    detail:
      'Medically necessary cataract extraction and baseline lens placement performed by Dr. Matthew Marano Jr. or Dr. Sherief Raouf [8].',
  },
  {
    component: 'Ambulatory Surgery Center Facility Fee',
    billingEntity: 'Ridgedale Surgery Center',
    coverageBadge: 'Medicare Part B Covered',
    detail:
      'Accredited outpatient operating suite, surgical staff, and recovery nursing care in Cedar Knolls, NJ [8].',
  },
  {
    component: 'Anesthesia Fee',
    billingEntity: 'Anesthesia Group',
    coverageBadge: 'Medicare Part B Covered',
    detail:
      'Board-certified anesthesia team providing topical numbing eye drops and light twilight relaxation monitoring [8].',
  },
  {
    component: 'Standard Surgical Equipment',
    billingEntity: 'Ridgedale Surgery Center',
    coverageBadge: 'Medicare Part B Covered',
    detail:
      'Conventional ultrasonic phacoemulsification instrumentation, sterile tubing, and standard operating suite supplies [8].',
  },
  {
    component: 'Baseline Single-Focus Monofocal IOL',
    billingEntity: 'Included with Core Surgery',
    coverageBadge: 'Medicare Part B Covered',
    detail:
      'Conventional single-focus distance intraocular lens without robotic laser enhancement; reading or progressive glasses are typically needed afterward [4, 8].',
  },
  {
    component: 'Concurrent Glaucoma Care & 90-Day Post-Op',
    billingEntity: 'Marano Eye Care',
    coverageBadge: 'Medicare Part B Covered',
    detail:
      'Medically necessary glaucoma procedures performed during cataract surgery [8], plus your global 90-day post-operative follow-up visits in Livingston, Denville, or Newark.',
  },
  {
    component: 'Post-Cataract Eyeglasses or Contacts Benefit',
    billingEntity: 'Medicare-Enrolled Optical Supplier',
    coverageBadge: 'Medicare Part B Covered',
    detail:
      'After cataract surgery that implants an intraocular lens, Medicare Part B covers 80% (after your annual Part B deductible) of one pair of corrective eyeglasses with standard frames—or one set of contact lenses—from a Medicare-enrolled supplier [8].',
  },
];

export type InsurancePlanId = 'medigap' | 'part-b' | 'commercial';

export interface InsurancePlanProfile {
  id: InsurancePlanId;
  label: string;
  shortLabel: string;
  coverageStatus: string;
  deductibleRule: string;
  coinsuranceRule: string;
  summary: string;
}

export const INSURANCE_PLAN_PROFILES: InsurancePlanProfile[] = [
  {
    id: 'medigap',
    label: 'Medicare + Medigap Supplement',
    shortLabel: 'Medigap',
    coverageStatus: 'Core Surgery Covered',
    deductibleRule: 'Annual Part B deductible applies first',
    coinsuranceRule: 'Medigap typically covers the 20% coinsurance',
    summary:
      'Part B covers 80% of Medicare-approved core surgery charges after your annual Part B deductible; supplemental Medigap plans typically cover the remaining 20% coinsurance for standard non-laser surgery [8].',
  },
  {
    id: 'part-b',
    label: 'Original Medicare Part B Only',
    shortLabel: 'Part B Only',
    coverageStatus: '80% Approved Charge Covered',
    deductibleRule: 'Annual Part B deductible must be met',
    coinsuranceRule: 'Patient pays remaining 20% coinsurance',
    summary:
      'Part B covers 80% of Medicare-approved core surgery charges once the annual deductible is met; the patient is responsible for the remaining 20% coinsurance (plus any unmet deductible) [8].',
  },
  {
    id: 'commercial',
    label: 'Medicare Advantage / Commercial PPO',
    shortLabel: 'Advantage / PPO',
    coverageStatus: 'Plan-Specific Outpatient Benefit',
    deductibleRule: 'Subject to plan-specific annual deductible',
    coinsuranceRule: 'Plan copay or coinsurance applies',
    summary:
      'Covers medically necessary core cataract surgery under outpatient surgical benefits; your exact deductible, copay, or coinsurance is verified directly with your carrier in writing before scheduling [8].',
  },
];

export interface NonCoveredUpgrade {
  id: 'robotic-laser' | 'premium-multifocal';
  code: string;
  badge: string;
  title: string;
  subtitle: string;
  description: string;
  includedItems: string[];
  financingHeadline: string;
  financingDetail: string;
  taxNote: string;
  medicareNote: string;
  icon: 'SparklesIcon' | 'ScaleIcon' | 'CheckBadgeIcon';
}

export const NON_COVERED_UPGRADES: NonCoveredUpgrade[] = [
  {
    id: 'robotic-laser',
    code: 'Option A · Laser with Standard Monofocal',
    badge: 'Non-Covered · Out-of-Pocket',
    title: 'Robotic Laser-Assisted Cataract Surgery',
    subtitle: 'LENSAR ALLY® 3D Femtosecond Laser + Medicare-Covered Monofocal Lens',
    description:
      'Adds blade-free, computer-guided femtosecond laser precision to your cataract removal while keeping the baseline Medicare-covered single-focus monofocal lens [7, 8].',
    includedItems: [
      'LENSAR ALLY® 3D corneal imaging & iris-registered eye mapping [7]',
      'Automated, micron-precise circular laser capsulotomy',
      'Laser cataract pre-softening prior to ultrasonic removal',
      'Laser arcuate incisions to refine corneal astigmatism (when indicated)',
    ],
    financingHeadline: '$1,600 per eye (or ~$67 / mo)',
    financingDetail:
      '$1,600 per eye all-inclusive for Robotic Laser with standard monofocal lens (~$67/mo over 24 months at 0% APR via CareCredit®; exact written quote confirmed at consult)',
    taxNote: '100% HSA & FSA eligible (typical 20%–35% pre-tax savings)',
    medicareNote:
      'Core cataract surgery, facility & anesthesia remain billed to Medicare/insurance.',
    icon: 'SparklesIcon',
  },
  {
    id: 'premium-multifocal',
    code: 'Option B · All-Inclusive Premium Multifocal Package',
    badge: 'Laser Included · Exclusively Out-of-Pocket',
    title: 'Premium Multifocal / EDOF Package (Laser Included)',
    subtitle: 'Clareon® PanOptix® Pro · Clareon® Vivity® · TECNIS PureSee™ + LENSAR ALLY® Laser',
    description:
      'Replaces the baseline single-focus lens with an advanced multifocal, trifocal, or extended-depth-of-focus (EDOF) optic designed to reduce dependence on glasses for daily tasks [1, 2, 3]. Individual results vary; some patients still use light readers for tiny print. At Marano Eye Care, we exclusively perform Premium Multifocal procedures with the LENSAR ALLY® 3D Robotic Femtosecond Laser—so robotic laser precision is fully included in the package price ($0 extra laser fee) [7].',
    includedItems: [
      'LENSAR ALLY® 3D Robotic Femtosecond Laser precision included ($0 extra laser fee) [7]',
      'Choice of Clareon® PanOptix® Pro, Clareon® Vivity®, or TECNIS PureSee™ [1, 2, 3]',
      'Custom Toric astigmatism correction included at $0 additional Toric fee',
      'Specialized refractive biometry & high-resolution corneal calculations',
      'Expanded functional range: distance, intermediate (dash/screens), and reading [1, 2, 3]',
    ],
    financingHeadline: '$4,100 per eye (or ~$171 / mo)',
    financingDetail:
      '$4,100 per eye all-inclusive for Clareon® PanOptix® Pro, Clareon® Vivity®, or TECNIS PureSee™ with robotic laser & Toric included (~$171/mo over 24 months at 0% APR via CareCredit®; exact written quote confirmed at consult)',
    taxNote: '100% HSA & FSA eligible (typical 20%–35% pre-tax savings)',
    medicareNote:
      'Medicare covers core medical surgery & facility; premium optic & laser are bundled out-of-pocket.',
    icon: 'CheckBadgeIcon',
  },
];

export interface PaymentOption {
  icon: 'BanknotesIcon' | 'CreditCardIcon' | 'DocumentCheckIcon';
  title: string;
  tag: string;
  description: string;
}

export const PAYMENT_OPTIONS: PaymentOption[] = [
  {
    icon: 'BanknotesIcon',
    title: '100% HSA & FSA Pre-Tax Dollars',
    tag: 'Save 20%–35%',
    description:
      'Eligible out-of-pocket fees for Robotic Laser-Assisted Cataract Surgery, Premium Multifocal lenses, and applicable deductibles/coinsurance qualify for pre-tax Health Savings or Flexible Spending accounts.',
  },
  {
    icon: 'CreditCardIcon',
    title: '24-Month 0% APR CareCredit®',
    tag: 'Soft Credit Check',
    description:
      'Spread qualifying non-covered fees over 24 months at 0% APR—$1,600 per eye (~$67/mo) for Robotic Laser with standard monofocal, or $4,100 per eye (~$171/mo) for all-inclusive Premium Multifocal/EDOF packages (laser & Toric included). 2-minute check with no score impact and zero prepayment penalties.',
  },
  {
    icon: 'DocumentCheckIcon',
    title: 'Flexible Split Payments',
    tag: 'Mix & Match',
    description:
      'Combine pre-tax HSA/FSA balances with a credit card, debit card, or CareCredit® financing to cover out-of-pocket upgrade fees without disrupting your monthly budget.',
  },
];

export interface FinancialConsentStep {
  step: string;
  title: string;
  description: string;
}

export const FINANCIAL_CONSENT_STEPS: FinancialConsentStep[] = [
  {
    step: '01',
    title: 'Insurance & Deductible Verification',
    description:
      'Before scheduling, our NJ coordinators confirm your active Medicare Part B status, remaining annual deductible, Medigap supplement, Medicare Advantage, or commercial plan benefits.',
  },
  {
    step: '02',
    title: 'Separate Itemized Written Estimate',
    description:
      'You receive a clear written cost breakdown separating (A) Medicare-covered core surgery charges from (B) any non-covered Robotic Laser-Assisted or Premium Multifocal fees.',
  },
  {
    step: '03',
    title: 'Signed Financial Consent Before Surgery Date',
    description:
      'Non-covered upgrade fees are only scheduled once you review and sign your written financial consent—never billed to insurance and zero surprise charges.',
  },
];

export interface CostFaqItem {
  question: string;
  answer: string;
  schemaAnswer: string;
  takeaway: string;
}

export const COST_FAQS: CostFaqItem[] = [
  {
    question: 'What exactly does Medicare Part B cover for cataract surgery in NJ?',
    answer:
      'Medicare Part B covers medically necessary cataract surgery, including your surgeon fee (CPT 66984), Ridgedale Surgery Center facility fee in Cedar Knolls, anesthesia fee, standard ultrasonic surgical equipment, a conventional single-focus monofocal lens (without robotic laser), concurrent medically necessary glaucoma procedures, and global 90-day post-operative follow-up visits [4, 8]. Part B pays 80% of Medicare-approved charges after you meet your annual Part B deductible; the remaining 20% coinsurance applies unless covered by a Medigap supplemental plan.',
    schemaAnswer:
      'Medicare Part B covers medically necessary cataract surgery, including your surgeon fee (CPT 66984), Ridgedale Surgery Center facility fee in Cedar Knolls, anesthesia fee, standard ultrasonic surgical equipment, a conventional single-focus monofocal lens (without robotic laser), concurrent medically necessary glaucoma procedures, and global 90-day post-operative follow-up visits. Part B pays 80% of Medicare-approved charges after you meet your annual Part B deductible; the remaining 20% coinsurance applies unless covered by a Medigap supplemental plan.',
    takeaway:
      'Core medical surgery, facility, anesthesia, and a baseline monofocal lens are covered by Medicare Part B after your annual deductible and applicable coinsurance [8].',
  },
  {
    question:
      'Why is Robotic Laser-Assisted Cataract Surgery not covered by Medicare or insurance?',
    answer:
      'Under CMS/Medicare coverage rules, conventional manual ultrasound cataract removal is considered medically sufficient. Because LENSAR ALLY® Robotic Laser-Assisted Cataract Surgery (femtosecond laser capsulotomy, lens pre-softening, and laser astigmatism refinement) adds elective precision beyond what Medicare deems medically required, it is a non-covered service and is exclusively out-of-pocket [7, 8]. Eligible patients may pay with 100% HSA/FSA pre-tax dollars or 24-month 0% APR CareCredit® financing starting from ~$67/month per eye.',
    schemaAnswer:
      'Under CMS/Medicare coverage rules, conventional manual ultrasound cataract removal is considered medically sufficient. Because LENSAR ALLY Robotic Laser-Assisted Cataract Surgery (femtosecond laser capsulotomy, lens pre-softening, and laser astigmatism refinement) adds elective precision beyond what Medicare deems medically required, it is a non-covered service and is exclusively out-of-pocket. Eligible patients may pay with 100% HSA/FSA pre-tax dollars or 24-month 0% APR CareCredit financing starting from ~$67/month per eye.',
    takeaway:
      'Robotic Laser-Assisted Cataract Surgery is classified as an elective upgrade—never billed to insurance and paid exclusively out-of-pocket (from ~$67/mo per eye at 0% APR).',
  },
  {
    question:
      'Why is a Premium Multifocal lens exclusively out-of-pocket, and is the laser included?',
    answer:
      'Medicare covers only the cost allowance of a standard single-focus monofocal lens designed for one focal distance [4, 8]. Premium Multifocal, Trifocal, and Extended Depth of Focus (EDOF) lenses—such as Clareon® PanOptix® Pro, Clareon® Vivity®, or TECNIS PureSee™—are classified by CMS as presbyopia-correcting lenses intended to reduce dependence on reading or progressive glasses [1, 2, 3]. Because reducing reliance on glasses is considered an elective refractive benefit, the upgrade fee is strictly out-of-pocket. Crucially, at Marano Eye Care, Dr. Matthew Marano Jr. and Dr. Sherief Raouf exclusively perform Premium Multifocal surgery with the LENSAR ALLY® 3D Robotic Femtosecond Laser to ensure micron-level capsulotomy and centration—so the robotic laser is always included in the premium lens package price ($0 separate laser fee), along with custom Toric astigmatism correction at $0 extra.',
    schemaAnswer:
      'Medicare covers only the cost allowance of a standard single-focus monofocal lens designed for one focal distance. Premium Multifocal, Trifocal, and Extended Depth of Focus (EDOF) lenses—such as Clareon PanOptix Pro, Clareon Vivity, or TECNIS PureSee—are classified by CMS as presbyopia-correcting lenses intended to reduce dependence on reading or progressive glasses. Because reducing reliance on glasses is considered an elective refractive benefit, the upgrade fee is strictly out-of-pocket. At Marano Eye Care, Dr. Matthew Marano Jr. and Dr. Sherief Raouf exclusively perform Premium Multifocal surgery with the LENSAR ALLY 3D Robotic Femtosecond Laser—so the robotic laser is always included in the premium lens package price ($0 separate laser fee), along with custom Toric astigmatism correction at $0 extra.',
    takeaway:
      'Premium Multifocal lenses are exclusively out-of-pocket and always include LENSAR ALLY® robotic laser precision plus $0 extra Toric astigmatism correction.',
  },
  {
    question:
      'If I choose Robotic Laser-Assisted surgery or a Premium Multifocal lens, does Medicare still cover the core cataract surgery?',
    answer:
      'Yes. Choosing an elective upgrade never cancels your Medicare coverage. Medicare Part B (or your commercial medical plan) continues to cover the medically necessary cataract extraction (CPT 66984), Ridgedale Surgery Center facility fee, anesthesia, standard surgical supplies, and the baseline monofocal lens allowance—subject to your normal deductible and coinsurance [8]. For patients choosing a Premium Multifocal lens, the LENSAR ALLY® robotic laser is already included in the lens package price, meaning you have one single, transparent out-of-pocket upgrade fee.',
    schemaAnswer:
      'Yes. Choosing an elective upgrade never cancels your Medicare coverage. Medicare Part B (or your commercial medical plan) continues to cover the medically necessary cataract extraction (CPT 66984), Ridgedale Surgery Center facility fee, anesthesia, standard surgical supplies, and the baseline monofocal lens allowance—subject to your normal deductible and coinsurance. For patients choosing a Premium Multifocal lens, the LENSAR ALLY robotic laser is already included in the lens package price, meaning you have one single, transparent out-of-pocket upgrade fee.',
    takeaway:
      'Yes—Medicare still covers your core surgery, facility, and anesthesia; you pay out-of-pocket only for the non-covered upgrade fees (laser is included in all premium lens packages).',
  },
  {
    question:
      'How do Medigap (Supplemental), Original Part B, and Medicare Advantage plans affect my out-of-pocket cost?',
    answer:
      'With Original Medicare Part B only, you owe any unmet annual Part B deductible plus 20% coinsurance on approved core surgery charges. With a Medigap supplemental policy, the supplement typically covers that 20% coinsurance for standard non-laser surgery once the Part B deductible is met. With Medicare Advantage or commercial PPO plans, outpatient surgical coverage is governed by your specific plan deductible, copay, or coinsurance. Importantly, none of these plans cover the elective out-of-pocket fees for Robotic Laser-Assisted Cataract Surgery or Premium Multifocal lenses [8].',
    schemaAnswer:
      'With Original Medicare Part B only, you owe any unmet annual Part B deductible plus 20% coinsurance on approved core surgery charges. With a Medigap supplemental policy, the supplement typically covers that 20% coinsurance for standard non-laser surgery once the Part B deductible is met. With Medicare Advantage or commercial PPO plans, outpatient surgical coverage is governed by your specific plan deductible, copay, or coinsurance. Importantly, none of these plans cover the elective out-of-pocket fees for Robotic Laser-Assisted Cataract Surgery or Premium Multifocal lenses.',
    takeaway:
      'Medigap, Part B, and Advantage affect your core medical coinsurance/deductible—none cover elective laser or multifocal upgrade fees.',
  },
  {
    question:
      'Can I use HSA/FSA funds or 0% APR financing for non-covered Robotic Laser or Premium Multifocal fees?',
    answer:
      'Yes. Out-of-pocket costs for Robotic Laser-Assisted Cataract Surgery (with standard monofocal), all-inclusive Premium Multifocal or EDOF packages (laser included), and medical deductibles/coinsurance are 100% HSA and FSA eligible, typically saving 20%–35% using pre-tax dollars. You may also finance qualifying upgrade fees with CareCredit® 24-month 0% APR plans—starting from ~$67/month per eye for laser with standard monofocal or ~$171/month per eye (~$5.62/day per eye) for all-inclusive Premium Multifocal/EDOF packages (laser included)—using a 2-minute soft credit check with zero impact on your credit score and zero prepayment penalties.',
    schemaAnswer:
      'Yes. Out-of-pocket costs for Robotic Laser-Assisted Cataract Surgery (with standard monofocal), all-inclusive Premium Multifocal or EDOF packages (laser included), and medical deductibles/coinsurance are 100% HSA and FSA eligible, typically saving 20%–35% using pre-tax dollars. You may also finance qualifying upgrade fees with CareCredit 24-month 0% APR plans—starting from ~$67/month per eye for laser with standard monofocal or ~$171/month per eye (~$5.62/day per eye) for all-inclusive Premium Multifocal/EDOF packages (laser included)—using a 2-minute soft credit check with zero impact on your credit score and zero prepayment penalties.',
    takeaway:
      'Both non-covered upgrade fees are 100% HSA/FSA eligible and qualify for 24-month 0% APR CareCredit® financing (soft credit check).',
  },
  {
    question: 'Will I receive a written, itemized cost breakdown before choosing a surgery date?',
    answer:
      'Yes. Every patient receives a separate, written, line-by-line cost summary before committing to a surgery date. Our surgical coordinators verify your Medicare Part B deductible, Medigap, Advantage, or commercial plan benefits first, then list any non-covered out-of-pocket Robotic Laser-Assisted or Premium Multifocal fees separately for your signed financial consent—with zero hidden fees and zero surprise billing.',
    schemaAnswer:
      'Yes. Every patient receives a separate, written, line-by-line cost summary before committing to a surgery date. Our surgical coordinators verify your Medicare Part B deductible, Medigap, Advantage, or commercial plan benefits first, then list any non-covered out-of-pocket Robotic Laser-Assisted or Premium Multifocal fees separately for your signed financial consent—with zero hidden fees and zero surprise billing.',
    takeaway:
      'No surgery is scheduled until you review and sign a separate, itemized written cost breakdown.',
  },
  {
    question: 'Does Medicare cover glasses or prescription eye drops after cataract surgery?',
    answer:
      'Yes, under separate parts of Medicare. Following cataract surgery that implants an intraocular lens, Medicare Part B covers 80% (after your annual Part B deductible) of one pair of corrective eyeglasses with standard frames—or one set of contact lenses—from a Medicare-enrolled supplier [8]. Post-operative prescription eye drops (antibiotic, steroid, and NSAID) are billed separately through Medicare Part D or commercial pharmacy plans rather than Part B surgical benefits, while any required pre-op medical clearance (such as PCP labs or an EKG) bills under standard medical coverage.',
    schemaAnswer:
      'Yes, under separate parts of Medicare. Following cataract surgery that implants an intraocular lens, Medicare Part B covers 80% (after your annual Part B deductible) of one pair of corrective eyeglasses with standard frames—or one set of contact lenses—from a Medicare-enrolled supplier. Post-operative prescription eye drops (antibiotic, steroid, and NSAID) are billed separately through Medicare Part D or commercial pharmacy plans rather than Part B surgical benefits, while any required pre-op medical clearance (such as PCP labs or an EKG) bills under standard medical coverage.',
    takeaway:
      'Part B helps cover one pair of standard post-cataract glasses or contacts; post-op prescription eye drops bill under Part D / pharmacy benefits.',
  },
  {
    question: 'What if I have astigmatism but choose a single-focus monofocal lens?',
    answer:
      'A standard Medicare-covered monofocal lens is spherical only, meaning corneal astigmatism remains uncorrected unless you wear prescription glasses afterward [4, 8]. If you have significant astigmatism and prefer a single-focus lens—or have macular or retinal conditions where EDOF/trifocal optics are not advised—an elective standalone Toric Monofocal can sharpen single-focus distance vision for a separate out-of-pocket fee quoted in writing. By contrast, custom Toric astigmatism correction is always included at $0 extra inside every Clareon® PanOptix® Pro, Clareon® Vivity®, and TECNIS PureSee™ package.',
    schemaAnswer:
      'A standard Medicare-covered monofocal lens is spherical only, meaning corneal astigmatism remains uncorrected unless you wear prescription glasses afterward. If you have significant astigmatism and prefer a single-focus lens—or have macular or retinal conditions where EDOF/trifocal optics are not advised—an elective standalone Toric Monofocal can sharpen single-focus distance vision for a separate out-of-pocket fee quoted in writing. By contrast, custom Toric astigmatism correction is always included at $0 extra inside every Clareon PanOptix Pro, Clareon Vivity, and TECNIS PureSee package.',
    takeaway:
      'Standalone Toric Monofocal is an elective option for high astigmatism with a single-focus goal; custom Toric is included at $0 extra on all premium EDOF/Trifocal packages.',
  },
];
