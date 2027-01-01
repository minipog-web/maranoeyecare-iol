import React from 'react';
import Icon from '@/components/ui/AppIcon';
import { renderFootnoteText } from '@/lib/ui';

export default function CandidacySection() {
  return (
    <section
      id="candidacy"
      className="py-16 sm:py-24 relative overflow-x-clip bg-section-candidacy border-t border-white/[0.04] scroll-mt-24 sm:scroll-mt-28 content-auto"
    >
      {/* Integrity micro-mesh texture */}
      <div className="absolute inset-0 texture-integrity-mesh opacity-40 pointer-events-none" />

      {/* Clinical Shield top hairline */}
      <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-primary/20 to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Header */}
        <div className="max-w-4xl mx-auto text-center mb-12 sm:mb-16">
          <p className="text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-primary mb-3">
            Surgical Integrity & Safety
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-normal text-foreground leading-tight mb-5">
            Why Our Surgeons Decline Premium Lenses for{' '}
            <span className="italic font-normal text-[#f2d69b]">~20% of Inquiries</span>
          </h2>
          <p className="text-muted-foreground leading-relaxed text-sm sm:text-[15px]">
            Advanced optics require a healthy cornea and macula. If 3D biometry shows a paid upgrade
            won&apos;t outperform a Medicare-covered monofocal lens in your eyes, Dr. Marano and Dr.
            Raouf will tell you, plainly and upfront.
          </p>
        </div>

        {/* Two Columns */}
        <div className="grid md:grid-cols-2 gap-8 lg:gap-10 max-w-5xl mx-auto">
          {/* Column 1: Ideal Candidate */}
          <div className="atelier-vitrine">
            <div className="atelier-vitrine-core h-full p-5 sm:p-7 lg:p-8 flex flex-col overflow-hidden">
              <div className="specular-top-light" aria-hidden="true" />
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-emerald-500/75 via-emerald-400/40 to-transparent pointer-events-none"
              />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/25 flex items-center justify-center shrink-0">
                  <Icon name="CheckCircleIcon" size={20} className="text-emerald-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">Ideal Candidates</h3>
                  <p className="text-sm text-muted-foreground">
                    Patients who typically experience the best outcomes
                  </p>
                </div>
              </div>

              <ul className="space-y-4 flex-1">
                {[
                  {
                    title: 'Want Less Dependence on Glasses',
                    desc: 'Want to read, drive, and use screens without daily glasses.',
                  },
                  {
                    title: 'Stable Eye Health',
                    desc: 'Healthy cornea, retina, and optic nerve free of advanced disease.',
                  },
                  {
                    title: 'Cataract Vision Changes',
                    desc: 'Cloudy vision, headlight glare, muted colors, or near-focus trouble.',
                  },
                  {
                    title: 'Realistic Visual Expectations',
                    desc: 'Expect functional freedom after a brief adjustment period; fine print in low light may still need low-power readers.',
                  },
                ]?.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 mt-2 shrink-0" />
                    <div>
                      <h4 className="text-[15px] sm:text-[15.5px] font-bold text-white">
                        {item.title}
                      </h4>
                      <p className="text-sm sm:text-[15px] text-muted-foreground mt-0.5 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Column 2: Considerations / Exclusions */}
          <div className="atelier-vitrine">
            <div className="atelier-vitrine-core h-full p-5 sm:p-7 lg:p-8 flex flex-col overflow-hidden">
              <div className="specular-top-light" aria-hidden="true" />
              <div
                aria-hidden="true"
                className="absolute top-0 inset-x-0 h-[2px] bg-gradient-to-r from-amber-500/75 via-amber-400/40 to-transparent pointer-events-none"
              />
              <div className="flex items-center gap-3 mb-6">
                <div className="w-10 h-10 rounded-xl bg-amber-500/10 border border-amber-500/25 flex items-center justify-center shrink-0">
                  <Icon name="ExclamationTriangleIcon" size={20} className="text-amber-400" />
                </div>
                <div>
                  <h3 className="text-lg font-semibold text-foreground">
                    Important Considerations
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Conditions that may require alternative lens choices
                  </p>
                </div>
              </div>

              <ul className="space-y-4 flex-1">
                {[
                  {
                    title: 'Severe Dry Eye Disease',
                    desc: 'Disrupts the tear film and causes glare, especially with diffractive multifocals [1].',
                  },
                  {
                    title: 'Macular Degeneration / Retinal Scars',
                    desc: 'Limits contrast sensitivity; a standard monofocal [4] or TECNIS PureSee (no FDA contrast loss warning) [3] is safer.',
                  },
                  {
                    title: 'Advanced or Uncontrolled Glaucoma',
                    desc: 'Optic nerve damage reduces contrast, making diffractive lenses unsuitable [4].',
                  },
                  {
                    title: 'Advanced Diabetic Retinopathy',
                    desc: 'Standard monofocal lenses give retinal specialists a clearer view for future care [4].',
                  },
                  {
                    title: 'Dense Brown / Hyper-Mature Cataracts',
                    desc: 'Severe clouding may benefit from femtosecond laser softening first to protect the cornea [7].',
                  },
                  {
                    title: 'Prior LASIK, PRK, RK & Fuchs’ Corneal Dystrophy',
                    desc: 'Previous laser eye surgery or corneal endothelial changes require specialized power formulas and corneal mapping; ring-free EDOF [2, 3] or a standard monofocal [4] is often safer than diffractive rings.',
                  },
                ]?.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-3">
                    <span className="w-1.5 h-1.5 rounded-full bg-amber-400 mt-2 shrink-0" />
                    <div>
                      <h4 className="text-[15px] sm:text-[15.5px] font-bold text-white">
                        {item.title}
                      </h4>
                      <p className="text-sm sm:text-[15px] text-muted-foreground mt-0.5 leading-relaxed">
                        {renderFootnoteText(item.desc)}
                      </p>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>

        {/* Bottom Banner */}
        <div className="mt-10 sm:mt-12 max-w-4xl mx-auto atelier-vitrine">
          <div className="atelier-vitrine-core p-5 sm:p-6 text-center flex flex-col sm:flex-row items-center justify-between gap-4 overflow-hidden">
            <div className="specular-top-light" aria-hidden="true" />
            <div className="flex items-center gap-3 text-left">
              <div className="w-9 h-9 rounded-full bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0 text-primary">
                <Icon name="InformationCircleIcon" size={18} />
              </div>
              <p className="text-sm sm:text-[15px] text-muted-foreground leading-relaxed max-w-2xl">
                <strong className="text-foreground">Zero-Sales-Pressure Pledge:</strong> Only 3D
                corneal and retinal mapping can confirm whether a multi-distance lens suits your
                anatomy. If a Medicare-covered monofocal is safer for your eyes, we will never
                recommend an upgrade.
              </p>
            </div>
            <a
              href="#bottom-booking"
              data-track-action="candidacy_click"
              data-track-category="Engagement"
              data-track-label="Candidacy Section CTA"
              className="btn-premium-primary group shrink-0 inline-flex items-center justify-center gap-2.5 px-6 py-3 bg-primary text-[#000000] rounded-full text-sm font-bold text-center touch-manipulation min-h-[48px] shadow-[0_4px_12px_rgba(197,160,89,0.2)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              <span>Check My Candidacy</span>
              <Icon
                name="ArrowRightIcon"
                size={15}
                className="text-black shrink-0 transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)] group-hover:translate-x-0.5"
              />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
