'use client';

import { useState, useMemo, useEffect } from 'react';
import Icon from '@/components/ui/AppIcon';
import MedicalReviewBadge from '@/components/seo/MedicalReviewBadge';
import { trackEvent, trackPhoneClick } from '@/lib/gtag';
import { getOfficeContext, OfficeContext } from '@/lib/tracking-params';
import {
  getBottomBookingTargetId,
  renderFootnoteText,
  smoothScrollToElement,
  stripFootnoteMarkers,
} from '@/lib/ui';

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
      'For frequent night drivers, our surgeons often recommend Clareon Vivity or TECNIS PureSee. Unlike older multifocals that split light across rings, both shape light smoothly—delivering monofocal-like night clarity (<2% severe halos in FDA trials) with minimal glare [2, 3].',
    takeaway:
      'Vivity and PureSee deliver night glare and halo rates comparable to standard monofocal lenses [2, 3].',
  },
  {
    id: 'cost-upgrade',
    question: 'Why should I consider investing in a premium lens over the basic option?',
    category: 'Cost & Insurance',
    icon: 'SparklesIcon',
    answer:
      'Your natural lens is replaced only once in your life [4]. Standard lenses leave you dependent on glasses for dashboards, computers, and phones (~18,000 reaches a year) [4], whereas advanced IOLs bundle multi-distance clarity, LENSAR ALLY® 3D laser precision [7], and $0 Toric astigmatism correction.',
    takeaway:
      'A one-time lifetime upgrade that ends decades of swapping reading and computer glasses [4].',
  },
  {
    id: 'regret-exchange',
    question: "What if I don't like the result? Can the lens be changed?",
    category: 'Vision & Lenses',
    icon: 'ArrowPathIcon',
    answer:
      'Lens exchanges are possible but extraordinarily rare—99.2% of PanOptix patients in FDA trials said they would choose their lens again [5]. Better still, Dr. Marano and Dr. Raouf map your cornea and macula beforehand and decline upgrades for ~20% of inquiries whenever a standard lens is safer.',
    takeaway:
      '99%+ patient satisfaction [5], protected upfront by 3D topography and our 20% Surgeon Candor Pledge.',
  },
  {
    id: 'insurance-coverage',
    question: 'What does Medicare cover, and what is out of pocket?',
    category: 'Cost & Insurance',
    icon: 'ShieldCheckIcon',
    answer:
      'Medicare Part B and commercial plans cover your core cataract surgery, surgical center, anesthesia, and a single-focus distance lens [8]. Your elective upgrade covers only the multi-distance optic and LENSAR ALLY® laser mapping [7]—with 0% APR (~$170/mo) and HSA/FSA options.',
    takeaway:
      'Medicare covers your medical surgery [8]; you invest only in permanent multi-distance visual freedom.',
  },
  {
    id: 'safety-complications',
    question: 'Do premium lenses make cataract surgery riskier or longer?',
    category: 'Procedure & Recovery',
    icon: 'CheckBadgeIcon',
    answer:
      'No. It is the exact same gentle, 10-minute outpatient microsurgery performed under numbing eye drops. Only the optical engineering of the clear acrylic lens placed inside your eye changes.',
    takeaway:
      'Same gentle 10-minute topical-drop procedure—zero added surgical time or complexity.',
  },
  {
    id: 'surgeon-care',
    question: 'Will Dr. Marano or Dr. Raouf personally perform my exam and surgery?',
    category: 'Surgeons & Facilities',
    icon: 'UserGroupIcon',
    answer:
      'Yes, 100%. Unlike high-volume clinics that hand off exams to optometrists or trainees, Dr. Matthew Marano Jr. and Dr. Sherief Raouf personally evaluate your 3D biometry, help you select your lens, and perform your surgery.',
    takeaway: '100% direct surgeon care from first 3D scan through final recovery—never delegated.',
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
    id: 'recovery-timeline',
    question: 'How fast is recovery, and when can I drive or play golf?',
    category: 'Procedure & Recovery',
    icon: 'ClockIcon',
    answer:
      'Most patients drive, work on screens, and resume light routines within 24 to 48 hours. Distance sharpens immediately, near focus syncs over 1–2 weeks, and golf, tennis, or workouts typically resume after your one-week surgeon check.',
    takeaway: 'Driving and screens in 24–48 hours; golf and workouts in 1–2 weeks.',
  },
  {
    id: 'pain-anesthesia',
    question: 'Will I feel any pain during or after the procedure?',
    category: 'Procedure & Recovery',
    icon: 'HeartIcon',
    answer:
      'No. We use gentle numbing eye drops and light twilight relaxation—zero needles, zero injections, and zero stitches. Patients feel only brief, mild hydration for a few minutes and head home comfortably the same morning.',
    takeaway:
      'Topical numbing drops only: zero needles, zero stitches, and zero general anesthesia.',
  },
  {
    id: 'hsa-fsa',
    question: 'Can I use HSA, FSA, or 0% APR financing?',
    category: 'Cost & Insurance',
    icon: 'CreditCardIcon',
    answer:
      'Yes. Premium lens upgrades are 100% eligible for pre-tax HSA and FSA dollars (saving 20%–35% immediately), and can be paired with 24-month 0% APR CareCredit® financing starting around ~$170/month.',
    takeaway: '100% HSA/FSA eligible plus 24-month 0% APR financing (~$5.60/day).',
  },
  {
    id: 'dry-eyes',
    question: 'What if I have dry eye, prior LASIK, or macular changes?',
    category: 'Procedure & Recovery',
    icon: 'MagnifyingGlassIcon',
    answer:
      'Pre-existing dry eye, macular changes, or prior LASIK strongly influence which optic is safest. Dr. Marano and Dr. Raouf analyze your tear film and retina in 3D first—often favoring ring-free EDOF [2, 3] or standard monofocal lenses [4] when diffractive rings aren’t ideal.',
    takeaway:
      '3D retinal and tear-film screening ensures we only recommend optics your eyes will love.',
  },
  {
    id: 'cataract-science',
    question: 'Why won’t a stronger eyeglass prescription fix my cataract?',
    category: 'Vision & Lenses',
    icon: 'AcademicCapIcon',
    answer:
      'Eyeglasses only bend light in front of the eye. A cataract forms when proteins inside your natural lens clump and turn yellow—physically blocking light from reaching the retina until that clouded lens is replaced [4].',
    takeaway:
      'New glasses cannot see through a yellowed internal lens; replacement is the only cure [4].',
  },
  {
    id: 'lens-longevity',
    question: 'Can a cataract ever grow back, or will my new lens wear out?',
    category: 'Vision & Lenses',
    icon: 'SparklesIcon',
    answer:
      'Never. Your clouded biological lens is permanently replaced with medical-grade hydrophobic acrylic that never ages, yellows, or develops a cataract again—keeping its optical power stable for life [4, 6].',
    takeaway:
      'Medical-grade acrylic never clouds or wears out—your clarity is built to last a lifetime [4, 6].',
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

function FAQItemCard({
  item,
  isOpen,
  onToggle,
}: {
  item: FAQItem;
  isOpen: boolean;
  onToggle: () => void;
}) {
  return (
    <div
      className={`relative group rounded-2xl transition-all duration-300 overflow-hidden ${
        isOpen
          ? 'bg-gradient-to-b from-[#171a25] via-[#12141d] to-[#0c0e14] border border-primary/45 shadow-[0_20px_50px_rgba(0,0,0,0.7),0_0_35px_rgba(197,160,89,0.12),inset_0_1px_1px_rgba(255,255,255,0.12)] -translate-y-0.5'
          : 'bg-gradient-to-b from-white/[0.03] to-white/[0.008] border border-white/[0.08] hover:border-primary/35 hover:bg-white/[0.045] hover:shadow-[0_14px_32px_rgba(0,0,0,0.45),inset_0_1px_1px_rgba(255,255,255,0.06)] hover:-translate-y-0.5'
      }`}
    >
      {/* Specular Top Light Hairline */}
      <div className="absolute top-0 inset-x-8 h-[1px] bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none opacity-50 group-hover:via-primary/50 group-hover:opacity-100 transition-all duration-500" />

      {/* Left Active Jewel Accent Indicator */}
      {isOpen && (
        <div className="absolute left-0 top-3 bottom-3 w-[3.5px] rounded-r-full bg-gradient-to-b from-primary via-accent to-primary shadow-[0_0_14px_rgba(197,160,89,0.9)]" />
      )}

      {/* Ambient Glow Orb */}
      <div
        className={`absolute -top-20 -right-20 w-44 h-44 rounded-full pointer-events-none blur-3xl transition-opacity duration-500 ${
          isOpen
            ? 'bg-primary/[0.14] opacity-100'
            : 'bg-primary/[0.04] opacity-0 group-hover:opacity-100'
        }`}
      />

      <button
        type="button"
        onClick={onToggle}
        id={`faq-btn-${item.id}`}
        aria-expanded={isOpen}
        aria-controls={`faq-ans-${item.id}`}
        className="w-full relative flex items-start gap-4 p-5 sm:p-6 text-left touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
      >
        {/* Sculptural Icon Vessel */}
        <div
          aria-hidden="true"
          className={`relative w-11 h-11 sm:w-12 sm:h-12 rounded-xl flex items-center justify-center shrink-0 border transition-all duration-300 mt-0.5 ${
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
            <span className="inline-flex items-center gap-1.5 text-[10px] sm:text-[11px] font-bold uppercase tracking-[0.14em] text-primary bg-primary/[0.1] px-2.5 py-0.5 rounded-full border border-primary/25 shadow-sm">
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
          className={`shrink-0 mt-1 w-9 h-9 rounded-full border flex items-center justify-center transition-all duration-300 ${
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
        className={`grid transition-all duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] ${
          isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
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
                <p className="text-[15px] sm:text-sm font-medium text-foreground/95 leading-relaxed">
                  {renderFootnoteText(item.takeaway)}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

const INITIAL_VISIBLE_COUNT = 4;

export default function FAQSection() {
  const [activeCategory, setActiveCategory] = useState<FAQCategory>('All Questions');
  const [openFAQId, setOpenFAQId] = useState<string | null>('glare-halos');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [office, setOffice] = useState<OfficeContext | null>(null);

  useEffect(() => {
    setOffice(getOfficeContext());
  }, []);

  const filteredFAQs = useMemo(() => {
    if (activeCategory === 'All Questions') return allFAQs;
    return allFAQs.filter((faq) => faq.category === activeCategory);
  }, [activeCategory]);

  const initialFAQs = useMemo(() => filteredFAQs.slice(0, INITIAL_VISIBLE_COUNT), [filteredFAQs]);
  const extraFAQs = useMemo(() => filteredFAQs.slice(INITIAL_VISIBLE_COUNT), [filteredFAQs]);

  const hasMore = extraFAQs.length > 0;
  const remainingCount = extraFAQs.length;

  const handleToggle = (id: string, question: string) => {
    const isOpening = openFAQId !== id;
    setOpenFAQId(isOpening ? id : null);
    if (isOpening) {
      trackEvent({
        action: 'faq_expand',
        category: 'Engagement',
        label: question,
      });
    }
  };

  const handleCategoryChange = (category: FAQCategory) => {
    setActiveCategory(category);
    setIsExpanded(false);
    trackEvent({
      action: 'faq_category_filter',
      category: 'Engagement',
      label: category,
    });
  };

  // Dynamically generate FAQ Schema Markup for Google Rich Results
  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: allFAQs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: stripFootnoteMarkers(faq.answer),
      },
    })),
  };

  return (
    <section
      id="faq"
      className="py-12 sm:py-20 lg:py-24 relative overflow-hidden bg-section-faq border-t border-white/[0.04] scroll-mt-24 sm:scroll-mt-28 content-auto"
    >
      {/* FAQ Schema Markup */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      {/* Architectural archive column texture */}
      <div className="absolute inset-0 texture-architectural-columns opacity-60 pointer-events-none" />

      {/* Architectural Archive Directional Lighting & Pilaster Glows (Zero circular blobs) */}
      <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-primary/[0.05] via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-sky-500/[0.04] via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row items-start gap-8 lg:gap-10">
          {/* Left Sticky Sidebar */}
          <div className="w-full lg:w-[30%] lg:sticky lg:top-28">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 mb-4 max-w-full">
              <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse shrink-0" />
              <p className="text-[11px] font-bold uppercase tracking-[0.14em] sm:tracking-[0.25em] text-primary">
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
              These are the candid questions our surgeons hear every week. We believe you should
              arrive at your consultation empowered with clarity, not burdened with unanswered
              fears.
            </p>
            <div className="mb-7">
              <MedicalReviewBadge compact />
            </div>

            {/* Surgeon Direct Care Advisory Card (Desktop Sidebar — shown below FAQs on Mobile) */}
            <div className="hidden lg:block relative p-5 sm:p-6 rounded-2xl bg-gradient-to-b from-[#141722]/90 to-[#0e1017]/90 border border-white/10 shadow-[0_16px_40px_rgba(0,0,0,0.5)] mb-6 overflow-hidden">
              <div className="absolute top-0 inset-x-6 h-[1px] bg-gradient-to-r from-transparent via-primary/40 to-transparent" />
              <div className="flex items-center gap-3 mb-3">
                <div className="w-8 h-8 rounded-lg bg-primary/15 border border-primary/30 flex items-center justify-center text-primary">
                  <Icon name="SparklesIcon" size={16} />
                </div>
                <p className="text-xs font-bold uppercase tracking-wider text-primary">
                  Surgeon Direct Biometric Review
                </p>
              </div>
              <p className="text-sm text-slate-200/90 leading-relaxed mb-5">
                Every eye anatomy and lifestyle is unique. Have your corneal topography evaluated
                directly by Dr. Marano or Dr. Raouf with zero high-pressure sales.
              </p>
              <a
                href="#bottom-booking"
                onClick={(e) => {
                  e.preventDefault();
                  const targetId = getBottomBookingTargetId();
                  smoothScrollToElement(targetId);
                  window.history.pushState(null, '', `#${targetId}`);
                  trackEvent({
                    action: 'faq_booking_click',
                    category: 'Engagement',
                    label: 'Schedule Personal Consultation',
                  });
                }}
                className="w-full inline-flex items-center justify-center gap-2 px-5 py-3.5 bg-primary text-[#000000] rounded-xl text-sm font-bold hover:bg-accent transition-all hover:scale-[1.01] active:scale-[0.98] touch-manipulation min-h-[48px] shadow-[0_4px_16px_rgba(197,160,89,0.25),0_2px_4px_rgba(0,0,0,0.15)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
              >
                Schedule Personal Consultation
                <Icon name="ArrowRightIcon" size={16} />
              </a>
            </div>

            {/* Trust Badges */}
            <div className="flex items-center gap-3">
              <div className="flex">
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
              <p className="text-xs text-muted-foreground font-medium">
                40,000+ successful procedures · 15× NJ Top Doctor
              </p>
            </div>
          </div>

          {/* Right: Unified Luxury FAQ List */}
          <div className="w-full lg:w-[70%]">
            {/* Category Filter Buttons (Single-row horizontal swipe on mobile) */}
            <div
              className="flex flex-nowrap sm:flex-wrap items-center gap-2 mb-6 py-1 overflow-x-auto sm:overflow-visible scrollbar-none -mx-4 px-4 sm:mx-0 sm:px-0"
              role="tablist"
              aria-label="FAQ Categories"
            >
              {categoryTabs.map((tab) => {
                const isSelected = activeCategory === tab.label;
                return (
                  <button
                    key={tab.label}
                    type="button"
                    role="tab"
                    aria-selected={isSelected}
                    onClick={() => handleCategoryChange(tab.label)}
                    className={`inline-flex items-center gap-1.5 sm:gap-2 px-3.5 py-2 rounded-full text-xs font-bold whitespace-nowrap shrink-0 transition-all duration-200 touch-manipulation min-h-[44px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none ${
                      isSelected
                        ? 'bg-primary text-[#000000] shadow-[0_4px_14px_rgba(197,160,89,0.35)] scale-[1.02]'
                        : 'bg-white/[0.04] text-slate-200 border border-white/10 hover:text-white hover:bg-white/[0.08] hover:border-white/20'
                    }`}
                  >
                    <span className="whitespace-nowrap">{tab.label}</span>
                    <span
                      className={`text-[10px] px-1.5 py-0.5 rounded-full font-bold whitespace-nowrap transition-colors ${
                        isSelected ? 'bg-[#000000]/20 text-[#000000]' : 'bg-white/10 text-slate-300'
                      }`}
                    >
                      {tab.count}
                    </span>
                  </button>
                );
              })}
            </div>

            {/* Uniform Beautiful FAQ Items (All 14 SSR-rendered for Rich Results & GEO crawlability) */}
            <div className="space-y-4">
              {initialFAQs.map((faq) => (
                <FAQItemCard
                  key={faq.id}
                  item={faq}
                  isOpen={openFAQId === faq.id}
                  onToggle={() => handleToggle(faq.id, faq.question)}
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
                    onToggle={() => handleToggle(faq.id, faq.question)}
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
                  className="inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl border border-primary/35 bg-primary/10 hover:bg-primary/20 hover:border-primary/50 text-primary text-xs sm:text-sm font-bold tracking-wide uppercase transition-all duration-300 shadow-[0_4px_16px_rgba(197,160,89,0.15)] hover:shadow-[0_6px_22px_rgba(197,160,89,0.25)] hover:scale-[1.01] active:scale-[0.98] min-h-[46px] touch-manipulation group focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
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
                <p className="text-base font-bold text-foreground">
                  Still weighing Vivity, PanOptix Pro, or PureSee?
                </p>
                <p className="text-xs sm:text-sm text-slate-300 mt-0.5">
                  Meet 1-on-1 with Dr. Marano or Dr. Raouf in Livingston, Denville, or
                  Newark—same-day callback.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2.5 shrink-0">
                <a
                  href="#bottom-booking"
                  onClick={(e) => {
                    e.preventDefault();
                    const targetId = getBottomBookingTargetId();
                    smoothScrollToElement(targetId);
                    window.history.pushState(null, '', `#${targetId}`);
                    trackEvent({
                      action: 'faq_final_cta_click',
                      category: 'Conversion',
                      label: 'Reserve My Evaluation',
                    });
                  }}
                  className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-primary text-[#000000] text-xs sm:text-sm font-extrabold hover:bg-accent transition-all sm:whitespace-nowrap text-center min-h-[46px] shadow-[0_4px_16px_rgba(197,160,89,0.3)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
                >
                  <span>Reserve My Evaluation</span>
                  <Icon name="ArrowRightIcon" size={14} className="text-black shrink-0" />
                </a>
                <a
                  href={office?.phoneHref || 'tel:9733220100'}
                  suppressHydrationWarning
                  onClick={(e) => {
                    const dialed =
                      e.currentTarget.getAttribute('href')?.replace('tel:', '').trim() ||
                      office?.phoneDisplay ||
                      '(973) 322-0100';
                    trackPhoneClick('FAQ Call CTA', dialed);
                  }}
                  className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl border border-primary/40 bg-primary/15 text-primary text-xs sm:text-sm font-bold text-center leading-snug hover:bg-primary/25 transition-all sm:whitespace-nowrap min-h-[46px] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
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
