'use client';

import { useState, useMemo, useEffect, useCallback, memo } from 'react';
import Icon from '@/components/ui/AppIcon';
import MedicalReviewBadge from '@/components/seo/MedicalReviewBadge';
import {
  applyStoredGoogleForwardingNumbers,
  extractDialedPhone,
  trackEvent,
  trackPhoneClick,
} from '@/lib/gtag';
import { openConsultModal } from '@/lib/consult-modal';
import { getOfficeContext, OfficeContext } from '@/lib/tracking-params';
import { renderFootnoteText, smoothScrollToElement } from '@/lib/ui';

export type FAQCategory =
  | 'All Questions'
  | 'Vision & Lenses'
  | 'Cost & Insurance'
  | 'Procedure & Recovery'
  | 'Surgeons & Facilities';

export interface FAQItem {
  id: string;
  question: string;
  category: Exclude<FAQCategory, 'All Questions'>;
  icon: string;
  answer: string;
  takeaway: string;
}

const allFAQs: FAQItem[] = [
  {
    id: 'glare-halos',
    question: "I'm worried about glare and halos, especially when driving at night.",
    category: 'Vision & Lenses',
    icon: 'EyeIcon',
    answer:
      'For frequent night drivers, our surgeons often recommend Clareon Vivity or TECNIS PureSee. Unlike older multifocals that split light across rings, both shape light smoothly, delivering exceptional night clarity (<2% severe halos in FDA trials) with minimal glare [2, 3].',
    takeaway:
      'Vivity and PureSee deliver night glare and halo rates comparable to standard monofocal lenses [2, 3].',
  },
  {
    id: 'cost-upgrade',
    question: 'Why should I consider investing in a premium lens over the basic option?',
    category: 'Cost & Insurance',
    icon: 'SparklesIcon',
    answer:
      'Your natural lens is replaced only once [4]. A standard lens leaves you reaching for glasses ~18,000 times a year for dashboards, screens, and phones [4]. A premium IOL bundles multi-distance clarity, LENSAR ALLY® 3D laser precision [7], and $0 Toric astigmatism correction.',
    takeaway:
      'A one-time lifetime upgrade that ends decades of swapping reading and computer glasses [4].',
  },
  {
    id: 'regret-exchange',
    question: "What if I don't like the result? Can the lens be changed?",
    category: 'Vision & Lenses',
    icon: 'ArrowPathIcon',
    answer:
      'Lens exchanges are possible but extraordinarily rare. 99.2% of PanOptix patients in FDA trials said they would choose their lens again [5]. Better still, Dr. Marano and Dr. Raouf map your cornea and macula beforehand and decline upgrades for ~20% of inquiries whenever a standard lens is safer.',
    takeaway:
      '99%+ patient satisfaction [5], protected upfront by 3D topography and our 20% Surgeon Candor Pledge.',
  },
  {
    id: 'insurance-coverage',
    question: 'What does Medicare cover, and what is out of pocket?',
    category: 'Cost & Insurance',
    icon: 'ShieldCheckIcon',
    answer:
      'Medicare Part B and commercial plans cover your core cataract surgery, surgical center, anesthesia, a single-focus monofocal lens, and 80% of 1 pair of standard post-cataract eyeglasses (or contacts) after your deductible [8]. Post-op prescription eye drops bill through Medicare Part D / pharmacy plans. Optional upgrades are $1,600/eye (robotic laser + standard monofocal; ~$67/mo) or $4,100/eye (all-inclusive premium IOL with LENSAR ALLY® laser & $0 Toric; ~$171/mo at 0% APR) [7], 100% HSA/FSA eligible.',
    takeaway:
      'Medicare covers core surgery & 1 pair of post-op glasses [8]; drops bill under Part D, and premium packages are $4,100/eye (laser & Toric included).',
  },
  {
    id: 'safety-complications',
    question: 'Do premium lenses make cataract surgery riskier or longer?',
    category: 'Procedure & Recovery',
    icon: 'CheckBadgeIcon',
    answer:
      'No. The surgical step is the same gentle ~10-minute operating suite procedure (~2–3 hours total at Ridgedale Surgery Center) under numbing drops. As with any eye surgery, uncommon baseline risks include temporary inflammation, elevated eye pressure, retinal swelling, or rare infection, plus a small chance of minor residual prescription fine-tuned with glasses or a laser touch-up.',
    takeaway:
      'No added risk from upgrading the optic; standard rare cataract surgery risks and residual Rx are reviewed upfront.',
  },
  {
    id: 'surgeon-care',
    question: 'Will Dr. Marano or Dr. Raouf personally perform my exam and surgery?',
    category: 'Surgeons & Facilities',
    icon: 'UserGroupIcon',
    answer:
      'Yes, 100%. Unlike high-volume clinics that hand off exams to optometrists or trainees, Dr. Matthew Marano Jr. and Dr. Sherief Raouf personally evaluate your 3D biometry, help you select your lens, and perform your surgery.',
    takeaway:
      '100% direct surgeon care from first 3D scan through final recovery, never delegated.',
  },
  {
    id: 'surgery-location',
    question: 'Where do my consultations and surgery take place?',
    category: 'Surgeons & Facilities',
    icon: 'BuildingOfficeIcon',
    answer:
      'All consultations, 3D corneal scans, and follow-up visits happen at your preferred office in Livingston, Denville, or Newark. Your 10-minute laser procedure takes place at the accredited Ridgedale Surgery Center in Cedar Knolls, NJ.',
    takeaway:
      'Laser microsurgery in Cedar Knolls; all consults and follow-ups at your local NJ office.',
  },
  {
    id: 'researching-for-parent',
    question: 'Can I attend the consultation if I am researching for a parent?',
    category: 'Surgeons & Facilities',
    icon: 'UsersIcon',
    answer:
      'Yes. Adult children and family members are welcome to join the consultation in Livingston, Denville, or Newark, review the 3D scans with the surgeon, compare Medicare-covered and premium lens options side by side, and take home a written quote with no pressure to decide that day.',
    takeaway:
      'Family members are encouraged to join, ask questions, and review a written quote together.',
  },
  {
    id: 'recovery-timeline',
    question: 'How fast is recovery, and when can I drive or play golf?',
    category: 'Procedure & Recovery',
    icon: 'ClockIcon',
    answer:
      'You need a responsible adult driver on surgery day. Most patients resume light routines and screens within 24 to 48 hours and drive once cleared. Use prescribed eye drops for ~3–4 weeks, wear your protective eye shield while sleeping, and avoid eye rubbing, swimming, hot tubs, eye makeup, and heavy lifting for 1–2 weeks. Eyes are staged 1–2 weeks apart; golf, tennis, or workouts typically resume after your one-week surgeon check.',
    takeaway:
      'Bring a driver on surgery day; sleep with your shield, use drops ~3–4 weeks, and avoid swimming/makeup/lifting for 1–2 weeks.',
  },
  {
    id: 'pain-anesthesia',
    question: 'Will I feel any pain during or after the procedure?',
    category: 'Procedure & Recovery',
    icon: 'HeartIcon',
    answer:
      'No. We use gentle numbing eye drops and light twilight relaxation, with zero needles, zero injections, and zero stitches. Patients feel only cool water drops for a few minutes and head home comfortably the same morning.',
    takeaway:
      'Topical numbing drops only: zero needles, zero stitches, and zero general anesthesia.',
  },
  {
    id: 'hsa-fsa',
    question: 'Can I use HSA, FSA, or 0% APR financing?',
    category: 'Cost & Insurance',
    icon: 'CreditCardIcon',
    answer:
      'Yes. Premium lens upgrades are 100% eligible for pre-tax HSA and FSA dollars (saving 20%–35% immediately), and can be paired with 24-month 0% APR CareCredit® financing starting around ~$171/mo per eye.',
    takeaway: '100% HSA/FSA eligible plus 24-month 0% APR financing (~$5.62/day).',
  },
  {
    id: 'dry-eyes',
    question: 'What if I have dry eye, prior LASIK, or macular changes?',
    category: 'Procedure & Recovery',
    icon: 'MagnifyingGlassIcon',
    answer:
      'Pre-existing dry eye, macular changes, or prior LASIK strongly influence which optic is safest. Dr. Marano and Dr. Raouf analyze your tear film and retina in 3D first, often favoring ring-free EDOF [2, 3] or standard monofocal lenses [4] when diffractive rings aren’t ideal.',
    takeaway:
      '3D retinal and tear-film screening ensures we only recommend optics your eyes will love.',
  },
  {
    id: 'cataract-science',
    question: 'Why won’t a stronger eyeglass prescription fix my cataract?',
    category: 'Vision & Lenses',
    icon: 'AcademicCapIcon',
    answer:
      'Eyeglasses only bend light in front of the eye. A cataract forms when proteins inside your natural lens clump and turn yellow, physically blocking light from reaching the retina until that clouded lens is replaced [4].',
    takeaway:
      'New glasses cannot see through a yellowed internal lens; replacement is the only cure [4].',
  },
  {
    id: 'lens-longevity',
    question: 'Can a cataract ever grow back, or will my new lens wear out?',
    category: 'Vision & Lenses',
    icon: 'SparklesIcon',
    answer:
      'Never. Your clouded natural lens is permanently replaced with medical-grade acrylic that never ages, yellows, or develops a cataract again [4, 6]. If the thin natural membrane behind the lens ever turns hazy months or years later (Posterior Capsule Opacification), a painless 60-second in-office YAG laser clears it permanently [4].',
    takeaway:
      'The acrylic lens never clouds [4, 6]; rare secondary membrane haze (PCO) clears in 60 seconds with a painless YAG laser [4].',
  },
  {
    id: 'prep-medications-staging',
    question:
      'How should I prepare for surgery day (Flomax, blood thinners, contacts & both eyes)?',
    category: 'Procedure & Recovery',
    icon: 'ClipboardDocumentCheckIcon',
    answer:
      'Tell your surgeon early if you take—or have ever taken—prostate/urinary alpha-blockers like Flomax (tamsulosin), which affect pupil dilation (do not stop without asking). Blood thinners are typically continued for topical cataract surgery pending surgeon/PCP confirmation. Pause soft or RGP contact lenses before final 3D biometry, follow fasting (NPO) instructions before twilight sedation, plan ~2–3 hours total at Ridgedale Surgery Center with an adult driver, and expect both eyes to be staged 1–2 weeks apart.',
    takeaway:
      'Disclose Flomax/tamsulosin & blood thinners early, pause contacts before biometry, bring a driver, and expect eyes to be staged 1–2 weeks apart.',
  },
  {
    id: 'astigmatism-toric',
    question: 'What if I have astigmatism? Do Toric lenses cost extra?',
    category: 'Vision & Lenses',
    icon: 'AdjustmentsHorizontalIcon',
    answer:
      'Over 60% of cataract patients have corneal astigmatism [7]. While most practices charge extra per eye for Toric optics, Marano Eye Care includes custom Toric correction at $0 additional upgrade fee with every Vivity, PanOptix Pro, and PureSee lens. (Single-focus Toric monofocals carry a separate fee above standard Medicare monofocals [8].)',
    takeaway: 'Custom Toric astigmatism correction is included at $0 extra on every premium IOL.',
  },
];

const categoryTabs: { label: FAQCategory; count: number }[] = [
  { label: 'All Questions', count: allFAQs.length },
  {
    label: 'Vision & Lenses',
    count: allFAQs.filter((f) => f.category === 'Vision & Lenses').length,
  },
  {
    label: 'Cost & Insurance',
    count: allFAQs.filter((f) => f.category === 'Cost & Insurance').length,
  },
  {
    label: 'Procedure & Recovery',
    count: allFAQs.filter((f) => f.category === 'Procedure & Recovery').length,
  },
  {
    label: 'Surgeons & Facilities',
    count: allFAQs.filter((f) => f.category === 'Surgeons & Facilities').length,
  },
];

const FAQItemCard = memo(function FAQItemCard({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: (id: string, question: string) => void;
}) {
  return (
    <div
      className={`relative group rounded-2xl transition-[transform,border-color,background-color] duration-300 overflow-hidden ${
        isOpen
          ? 'bg-gradient-to-b from-[#171a25] via-[#12141d] to-[#0c0e14] border border-primary/45 shadow-[0_12px_28px_rgba(0,0,0,0.55)] -translate-y-0.5'
          : 'bg-gradient-to-b from-white/[0.03] to-white/[0.008] border border-white/[0.08] hover:border-primary/35 hover:bg-white/[0.045] hover:-translate-y-0.5'
      }`}
    >
      {/* Specular Top Light Hairline */}
      <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none opacity-50 group-hover:via-primary/50 group-hover:opacity-100 transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-500" />

      {/* Left Active Jewel Accent Indicator */}
      {isOpen && (
        <div className="absolute left-0 top-3 bottom-3 w-[3.5px] rounded-r-full bg-gradient-to-b from-primary via-accent to-primary" />
      )}

      {/* Ambient Glow Orb (zero-blur radial gradient) */}
      <div
        className={`absolute -top-24 -right-24 w-56 h-56 rounded-full pointer-events-none bg-[radial-gradient(circle_at_center,rgba(197,160,89,0.14)_0%,transparent_70%)] transition-opacity duration-300 ${
          isOpen ? 'opacity-100' : 'opacity-0 group-hover:opacity-40'
        }`}
      />

      <button
        type="button"
        onClick={() => onToggle(item.id, item.question)}
        id={`faq-btn-${item.id}`}
        aria-expanded={isOpen}
        aria-controls={`faq-ans-${item.id}`}
        className="w-full relative flex items-start gap-4 p-5 sm:p-6 text-left touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
      >
        {/* Sculptural Icon Vessel */}
        <div
          aria-hidden="true"
          className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 border transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 mt-0.5 ${
            isOpen
              ? 'bg-gradient-to-br from-primary/30 via-primary/15 to-[#12141c] border-primary/60 text-primary shadow-[0_0_22px_rgba(197,160,89,0.4)]'
              : 'bg-gradient-to-br from-white/[0.07] via-white/[0.02] to-transparent border-white/10 text-muted-foreground group-hover:text-primary group-hover:border-primary/40 group-hover:bg-primary/10 group-hover:shadow-[0_0_16px_rgba(197,160,89,0.2)]'
          }`}
        >
          <Icon name={item.icon} size={20} />
        </div>

        {/* Question Header & Category */}
        <div className="flex-1 min-w-0 pr-2">
          <div className="flex items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.12em] text-primary bg-primary/[0.1] px-2.5 py-0.5 rounded-full border border-primary/25 shadow-sm">
              <span
                className={`w-1.5 h-1.5 rounded-full ${
                  isOpen ? 'bg-primary shadow-[0_0_6px_rgba(197,160,89,1)]' : 'bg-primary/60'
                }`}
              />
              {item.category}
            </span>
          </div>
          <h3 className="text-base sm:text-lg md:text-[1.1rem] font-semibold text-foreground group-hover:text-primary transition-colors duration-200 leading-snug">
            {item.question}
          </h3>
        </div>

        {/* Dial Button */}
        <span
          className={`shrink-0 mt-1 w-9 h-9 rounded-full border flex items-center justify-center transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 ${
            isOpen
              ? 'border-primary bg-primary text-[#050608] rotate-180 shadow-[0_0_16px_rgba(197,160,89,0.5)]'
              : 'border-white/[0.12] bg-white/[0.03] text-muted-foreground group-hover:border-primary/50 group-hover:text-primary group-hover:bg-primary/10'
          }`}
        >
          <Icon name="ChevronDownIcon" size={16} className={isOpen ? 'stroke-[2.5]' : 'stroke-2'} />
        </span>
      </button>

      {/* Expandable Body with Luxury Spring Glide */}
      <div
        id={`faq-ans-${item.id}`}
        role="region"
        aria-labelledby={`faq-btn-${item.id}`}
        aria-hidden={!isOpen}
        className={`grid transition-[grid-template-rows,opacity] duration-300 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen
            ? 'grid-rows-[1fr] opacity-100 visible'
            : 'grid-rows-[0fr] opacity-0 invisible pointer-events-none'
        }`}
      >
        <div className="overflow-hidden">
          <div className="px-5 sm:px-6 pb-6 pt-0 sm:pl-[4.5rem] lg:pl-[4.75rem]">
            {/* Subtle Hairline Divider */}
            <div className="h-[1px] w-full bg-gradient-to-r from-primary/30 via-white/10 to-transparent mb-4" />

            {/* Answer Text */}
            <p className="text-base sm:text-[1.03rem] text-slate-200/95 leading-relaxed font-normal">
              {renderFootnoteText(item.answer)}
            </p>

            {/* Uniform Clinical Takeaway Card */}
            <div className="mt-4 flex items-start gap-3 p-3.5 sm:p-4 rounded-xl bg-gradient-to-r from-primary/[0.12] via-primary/[0.05] to-transparent border border-primary/25 shadow-sm">
              <span className="w-5 h-5 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0 mt-0.5 shadow-[0_0_8px_rgba(197,160,89,0.3)]">
                <Icon name="CheckIcon" size={12} className="text-primary stroke-[2.5]" />
              </span>
              <div>
                <p className="text-xs uppercase tracking-wider font-extrabold text-primary mb-0.5">
                  Surgeon Takeaway
                </p>
                <p className="text-[15px] font-medium text-foreground/95 leading-relaxed">
                  {renderFootnoteText(item.takeaway)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
});

const INITIAL_VISIBLE_COUNT = 4;

export default function FAQSection() {
  const [activeCategory, setActiveCategory] = useState<FAQCategory>('All Questions');
  const [openFAQId, setOpenFAQId] = useState<string | null>('glare-halos');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [office, setOffice] = useState<OfficeContext | null>(null);

  useEffect(() => {
    const syncOffice = () => {
      setOffice(getOfficeContext());
      applyStoredGoogleForwardingNumbers();
    };
    syncOffice();
    window.addEventListener('mec-office-change', syncOffice);
    window.addEventListener('mec-forwarded-number', syncOffice);
    return () => {
      window.removeEventListener('mec-office-change', syncOffice);
      window.removeEventListener('mec-forwarded-number', syncOffice);
    };
  }, []);

  const filteredFAQs = useMemo(() => {
    if (activeCategory === 'All Questions') return allFAQs;
    return allFAQs.filter((faq) => faq.category === activeCategory);
  }, [activeCategory]);

  const initialFAQs = useMemo(() => filteredFAQs.slice(0, INITIAL_VISIBLE_COUNT), [filteredFAQs]);
  const extraFAQs = useMemo(() => filteredFAQs.slice(INITIAL_VISIBLE_COUNT), [filteredFAQs]);

  const hasMore = extraFAQs.length > 0;
  const remainingCount = extraFAQs.length;

  const handleToggle = useCallback((id: string, question: string) => {
    setOpenFAQId((prev) => {
      const isOpening = prev !== id;
      if (isOpening) {
        trackEvent({
          action: 'faq_expand',
          category: 'Engagement',
          label: question,
        });
      }
      return isOpening ? id : null;
    });
  }, []);

  const handleCategoryChange = (category: FAQCategory) => {
    setActiveCategory(category);
    setIsExpanded(false);
    trackEvent({
      action: 'faq_category_filter',
      category: 'Engagement',
      label: category,
    });
  };

  return (
    <section
      id="faq"
      className="py-12 sm:py-20 lg:py-24 relative overflow-x-clip bg-section-faq border-t border-white/[0.04] scroll-mt-24 sm:scroll-mt-28 content-auto"
    >
      {/* Architectural Archive top hairline */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-10">
          {/* Left Sticky Sidebar */}
          <div className="w-full lg:w-[340px] xl:w-[360px] lg:shrink-0 lg:sticky lg:top-28 lg:transform-gpu">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 mb-4 max-w-full">
              <span className="w-1.5 h-1.5 rounded-full bg-primary shrink-0" />
              <p className="text-xs font-bold uppercase tracking-[0.14em] text-primary">
                Uncompromising Transparency
              </p>
            </div>

            <h2 className="font-display text-3xl sm:text-4xl lg:text-[2.6rem] font-normal sm:font-medium text-foreground leading-[1.15] mb-5 sm:mb-6">
              Every Concern{' '}
              <span className="font-semibold text-gradient-primary block sm:inline">
                Answered Honestly
              </span>
            </h2>
            <p className="text-muted-foreground leading-relaxed text-sm sm:text-base mb-5">
              The exact questions our surgeons answer every week, so you arrive at your evaluation
              informed, not guessing.
            </p>
            <div className="mb-7">
              <MedicalReviewBadge compact />
            </div>

            {/* Surgeon Direct Care Advisory Card (Desktop Sidebar — shown below FAQs on Mobile) */}
            <div className="hidden lg:block atelier-vitrine mb-6">
              <div className="atelier-vitrine-core p-5 xl:p-6 overflow-hidden">
                <div className="specular-top-light" aria-hidden="true" />
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                    <Icon name="SparklesIcon" size={16} />
                  </div>
                  <p className="text-xs font-bold uppercase tracking-wider text-primary">
                    Surgeon Direct Biometric Review
                  </p>
                </div>
                <p className="text-[13px] xl:text-[13.5px] text-slate-200/90 leading-relaxed mb-5">
                  <span className="block">Every eye and daily routine is different.</span>
                  <span className="block">Have Dr. Marano or Dr. Raouf review your 3D</span>
                  <span className="block">corneal scan directly, with zero sales pressure.</span>
                </p>
                <a
                  href="#bottom-booking"
                  onClick={(e) => {
                    e.preventDefault();
                    trackEvent({
                      action: 'faq_booking_click',
                      category: 'Engagement',
                      label: 'Schedule Personal Consultation',
                    });
                    openConsultModal({ source: 'FAQ Sidebar CTA' });
                  }}
                  className="btn-premium-primary w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-primary text-[#000000] rounded-full text-sm font-extrabold transition-[transform,opacity,color,background-color,border-color,box-shadow] active:scale-[0.98] touch-manipulation min-h-[48px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                >
                  Reserve 1-on-1 Evaluation
                  <Icon name="ArrowRightIcon" size={16} />
                </a>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="flex flex-col items-start gap-1.5">
              <div className="flex shrink-0">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Icon
                    key={i}
                    name="StarIcon"
                    variant="solid"
                    size={14}
                    className="text-primary -ml-0.5 first:ml-0"
                  />
                ))}
              </div>
              <p className="text-xs text-slate-200 font-medium leading-snug">
                40,000+ successful procedures · 15× NJ Top Doctor
              </p>
            </div>
          </div>

          {/* Right: Unified Luxury FAQ List */}
          <div className="w-full lg:flex-1 min-w-0">
            {/* Category Filter Buttons (wrapped so no category is clipped) */}
            <div
              className="flex flex-wrap items-center gap-2 mb-6 py-1"
              role="group"
              aria-label="FAQ Categories"
            >
              {categoryTabs.map((tab) => {
                const isSelected = activeCategory === tab.label;
                return (
                  <button
                    key={tab.label}
                    type="button"
                    aria-pressed={isSelected}
                    onClick={() => handleCategoryChange(tab.label)}
                    className={`inline-flex items-center gap-1.5 px-3 py-2 rounded-full text-xs sm:text-[13px] font-bold whitespace-nowrap shrink-0 transition-colors duration-200 touch-manipulation min-h-[44px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${
                      isSelected
                        ? 'bg-primary text-[#000000] shadow-[0_4px_14px_rgba(197,160,89,0.35)]'
                        : 'bg-white/[0.04] text-slate-200 border border-white/10 hover:text-white hover:bg-white/[0.08] hover:border-white/20'
                    }`}
                  >
                    <span className="whitespace-nowrap">{tab.label}</span>
                    <span
                      data-badge="true"
                      className={`text-xs px-1.5 py-0.5 rounded-full font-bold whitespace-nowrap transition-colors ${
                        isSelected ? 'bg-[#000000]/20 text-[#000000]' : 'bg-white/10 text-slate-200'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Uniform FAQ Items */}
            <div className="space-y-4">
              {initialFAQs.map((faq) => (
                <FAQItemCard
                  key={faq.id}
                  item={faq}
                  isOpen={openFAQId === faq.id}
                  onToggle={handleToggle}
                />
              ))}
            </div>

            {extraFAQs.length > 0 && (
              <div className={isExpanded ? 'space-y-4 mt-4' : 'hidden'} aria-hidden={!isExpanded}>
                {extraFAQs.map((faq) => (
                  <FAQItemCard
                    key={faq.id}
                    item={faq}
                    isOpen={openFAQId === faq.id}
                    onToggle={handleToggle}
                  />
                ))}
              </div>
            )}

            {/* Expand / Collapse Button */}
            {hasMore && (
              <div className="mt-6 flex justify-center">
                <button
                  type="button"
                  onClick={() => {
                    const nextState = !isExpanded;
                    setIsExpanded(nextState);
                    trackEvent({
                      action: 'faq_expand_all_toggle',
                      category: 'Engagement',
                      label: nextState ? 'view_all' : 'view_less',
                    });
                    if (!nextState) {
                      requestAnimationFrame(() => smoothScrollToElement('faq'));
                    }
                  }}
                  aria-expanded={isExpanded}
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl border border-primary/35 bg-primary/10 hover:bg-primary/20 hover:border-primary/50 text-primary text-xs sm:text-sm font-bold tracking-wide uppercase transition-[transform,opacity,color,background-color,border-color,box-shadow] duration-300 shadow-[0_4px_16px_rgba(197,160,89,0.15)] hover:shadow-[0_6px_22px_rgba(197,160,89,0.25)] hover:scale-[1.01] active:scale-[0.98] min-h-[46px] touch-manipulation group focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                >
                  <span>
                    {isExpanded
                      ? 'Show Top Questions'
                      : `View All ${filteredFAQs.length} Questions (${remainingCount} more)`}
                  </span>
                  <Icon
                    name={isExpanded ? 'ChevronUpIcon' : 'ChevronDownIcon'}
                    size={16}
                    className="transition-transform duration-300 group-hover:translate-y-0.5"
                  />
                </button>
              </div>
            )}

            {/* Final Consultation CTA Banner */}
            <div className="mt-8 p-5 sm:p-6 rounded-2xl bg-gradient-to-r from-primary/[0.12] via-[#10131e] to-primary/[0.06] border border-primary/35 flex flex-col sm:flex-row sm:items-center justify-between gap-4 shadow-[0_12px_32px_rgba(0,0,0,0.4)]">
              <div>
                <p className="text-base font-bold text-foreground">Still weighing lens options?</p>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  Meet 1-on-1 with Dr. Marano or Dr. Raouf{' '}
                  {office?.city ? `in ${office.city}—` : 'in Livingston, Denville, or Newark—'}
                  same-day callback during office hours (Mon–Thu 9 AM–5 PM, Fri 8 AM–4 PM ET,
                  excluding major holidays).
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
                <a
                  href="#bottom-booking"
                  onClick={(e) => {
                    e.preventDefault();
                    trackEvent({
                      action: 'faq_final_cta_click',
                      category: 'Conversion',
                      label: 'Reserve My Evaluation',
                    });
                    openConsultModal({ source: 'FAQ Final CTA' });
                  }}
                  className="btn-premium-primary inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-primary text-[#000000] text-xs sm:text-sm font-extrabold transition-[transform,opacity,color,background-color,border-color,box-shadow] sm:whitespace-nowrap text-center min-h-[46px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                >
                  <span>Reserve My Evaluation</span>
                  <Icon name="ArrowRightIcon" size={14} className="text-black shrink-0" />
                </a>
                <a
                  key={office?.phoneHref || 'tel:9733220100'}
                  href={office?.phoneHref || 'tel:9733220100'}
                  suppressHydrationWarning
                  onClick={(e) => {
                    const dialed = extractDialedPhone(
                      e.currentTarget,
                      office?.phoneDisplay || '(973) 322-0100'
                    );
                    trackPhoneClick('FAQ Call CTA', dialed);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-full border border-primary/40 bg-primary/15 text-primary text-xs sm:text-sm font-bold text-center leading-snug hover:bg-primary/25 transition-[transform,opacity,color,background-color,border-color,box-shadow] sm:whitespace-nowrap min-h-[46px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                >
                  <Icon name="PhoneIcon" size={14} className="shrink-0" />
                  <span suppressHydrationWarning>{office?.phoneDisplay || '(973) 322-0100'}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
