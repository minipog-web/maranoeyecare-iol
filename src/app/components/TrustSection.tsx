import AppImage from '@/components/ui/AppImage';
import Icon from '@/components/ui/AppIcon';
import MobileAccordion from '@/components/ui/MobileAccordion';
import styles from './TrustSection.module.css';

const maranoAwards = [
  { value: '15×', label: 'NJ Monthly Top Doctor', sublabel: 'Consecutive years', icon: 'StarIcon' },
  {
    value: '6×',
    label: "Int'l Star Diamond Award",
    sublabel: 'American Academy of Hospitality Sciences',
    icon: 'TrophyIcon',
  },
  {
    value: '2024–2026',
    label: 'Castle Connolly Top Doc',
    sublabel: 'National recognition',
    icon: 'AcademicCapIcon',
  },
  {
    value: 'Chief of Ophthalmology',
    label: 'Cooperman Barnabas Medical Center',
    sublabel: "St. Michael's Medical Center",
    icon: 'BuildingOfficeIcon',
  },
];

const raoufCredentials = [
  {
    value: 'M.D. with Honors',
    label: 'Stony Brook University School of Medicine',
    sublabel: 'Alpha Omega Alpha Honor Medical Society',
    icon: 'AcademicCapIcon',
  },
  {
    value: 'Residency Training',
    label: 'Manhattan Eye, Ear & Throat Hospital',
    sublabel: 'Northwell Health Eye Institute',
    icon: 'BuildingOfficeIcon',
  },
  {
    value: 'Clinical Fellowship',
    label: 'UIC Eye & Ear Infirmary',
    sublabel: 'Cornea, External Disease & Refractive Surgery',
    icon: 'SparklesIcon',
  },
  {
    value: '12+ Publications',
    label: 'Peer-Reviewed Research',
    sublabel: 'Active Member, AAO & ASCRS',
    icon: 'DocumentTextIcon',
  },
];

export default function TrustSection() {
  return (
    <section
      id="trust"
      className="py-14 sm:py-24 lg:py-32 relative overflow-hidden bg-section-trust border-t border-white/[0.04] scroll-mt-24 sm:scroll-mt-28 content-auto"
    >
      {/* Executive atelier subtle architectural pinstripe texture */}
      <div className="absolute inset-0 texture-atelier-pinstripe opacity-70 pointer-events-none" />

      {/* Museum Portrait Executive Gallery Washes (Warm atelier illumination, zero circular blobs) */}
      <div className="absolute inset-x-0 top-0 h-[300px] bg-gradient-to-b from-primary/[0.08] via-primary/[0.02] to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-primary/[0.05] via-transparent to-transparent pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-1/3 bg-gradient-to-l from-primary/[0.05] via-transparent to-transparent pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        {/* Main Section Header */}
        <div className="text-center mb-12 sm:mb-20">
          <p className="text-xs font-bold uppercase tracking-[0.2em] sm:tracking-[0.3em] text-primary mb-3">
            Your Surgeons
          </p>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-normal sm:font-medium text-foreground mb-5 sm:mb-6 leading-tight">
            40,000+ Surgeries.{' '}
            <span className="font-semibold text-gradient-primary">Zero Delegation.</span>
          </h2>
          <p className="text-lg sm:text-xl md:text-2xl text-foreground font-normal max-w-4xl mx-auto leading-relaxed text-balance">
            High-volume clinics hand your exam to optometrists or trainees. Here, Matthew Marano
            Jr., MD and Sherief Raouf, MD personally examine your eyes, match your lens, and perform
            your LENSAR ALLY® surgery.
          </p>
        </div>

        {/* ── Surgeon 1: Matthew Marano Jr., MD ── */}
        <div className="mb-20 sm:mb-28">
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-20 items-center">
            {/* Left: Photo */}
            <div className="relative">
              <div
                className={`relative rounded-t-[6rem] rounded-b-[2.5rem] overflow-hidden aspect-[3/4] max-w-xs sm:max-w-sm mx-auto group ${styles.photoWrapper}`}
              >
                <AppImage
                  src="/assets/images/Marano-1777328574709.jpg"
                  alt="Matthew Marano Jr., MD - Board-Certified Ophthalmologist"
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] z-10"
                  sizes="(max-width: 640px) 80vw, (max-width: 768px) 60vw, 400px"
                />

                {/* Layered overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10" />

                {/* Consistent thin glass border overlay */}
                <div className="absolute inset-0 border border-primary/40 ring-1 ring-inset ring-white/10 rounded-t-[6rem] rounded-b-[2.5rem] pointer-events-none z-[35] shadow-[inset_0_1px_0_rgba(255,240,200,0.22)]" />

                {/* Name plate */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 bg-gradient-to-tr from-background via-background/90 to-transparent z-30">
                  <p className="font-display text-xl font-medium text-foreground">
                    Matthew Marano Jr., MD
                  </p>
                  <p className="text-sm text-primary mt-1 font-medium">
                    Founder · Board-Certified Ophthalmologist
                  </p>
                </div>
              </div>

              {/* Credential badge docked below portrait on tablet/laptop, floating on xl+ */}
              <div className="mt-4 mx-auto max-w-xs sm:max-w-sm xl:max-w-none xl:mt-0 xl:absolute xl:-bottom-6 xl:-right-10 xl:w-52 glass-card-bright rounded-3xl p-4 sm:p-5 shadow-2xl z-40">
                <div className="flex items-center gap-2 mb-2 xl:mb-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Icon name="StarIcon" size={12} className="text-primary" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">
                    Top Doctor
                  </span>
                </div>
                <p className="font-display text-xl xl:text-2xl font-semibold text-foreground">
                  15 Years
                </p>
                <p className="text-sm text-foreground/90 mt-1 leading-snug font-medium">
                  NJ Monthly Magazine consecutive recognition
                </p>
              </div>
            </div>

            {/* Right: Awards & Experience */}
            <div className="space-y-6 sm:space-y-8">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-2xl sm:rounded-full bg-[#1d180e] border border-primary/60 text-[#f2d085] text-xs font-bold tracking-wider uppercase shadow-sm max-w-full">
                  <Icon name="CheckBadgeIcon" size={14} className="text-[#f2d085] shrink-0" />
                  <span className="min-w-0 break-words">40,000+ Successful Eye Surgeries</span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
                  Matthew Marano Jr., MD
                </h3>
                <p className="text-muted-foreground leading-relaxed text-[15.5px] sm:text-base">
                  With 40,000+ eye surgeries and 15 consecutive NJ Monthly Top Doctor honors, Dr.
                  Matthew Marano Jr. serves as Chief of Ophthalmology at Cooperman Barnabas and St.
                  Michael&apos;s Medical Centers, specializing in complex cataracts and custom
                  lifestyle lenses.
                </p>
              </div>

              <MobileAccordion
                label="View Dr. Marano's Awards & Hospital Leadership"
                badge="15× NJ Monthly Top Doc · Chief of Ophthalmology"
              >
                <div className="space-y-6 sm:space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-x-8 sm:gap-y-6">
                    {maranoAwards.map((award) => (
                      <div
                        key={award.value}
                        className="group relative overflow-hidden luxury-glass-card border border-white/[0.08] rounded-3xl p-4 sm:p-5 transition-colors duration-300 hover:border-primary/40 min-w-0"
                      >
                        <div className="specular-top-light" />
                        <div className="relative z-10 min-w-0 break-words">
                          <div className="w-8 h-8 rounded-2xl bg-primary/10 flex items-center justify-center mb-2.5 group-hover:bg-primary/20 transition-colors">
                            <Icon
                              name={award.icon as 'StarIcon'}
                              size={16}
                              className="text-primary"
                            />
                          </div>
                          <p
                            className={`font-display font-semibold text-primary mb-1.5 ${
                              award.value.length > 10
                                ? 'text-sm sm:text-base'
                                : 'text-lg sm:text-xl'
                            }`}
                          >
                            {award.value}
                          </p>
                          {award.value === 'Chief of Ophthalmology' ? (
                            <div className="space-y-1">
                              <p className="text-xs sm:text-sm font-bold text-foreground">
                                {award.label}
                              </p>
                              <p className="text-xs sm:text-sm font-bold text-foreground">
                                {award.sublabel}
                              </p>
                            </div>
                          ) : (
                            <>
                              <p className="text-sm font-bold text-foreground mb-0.5">
                                {award.label}
                              </p>
                              <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                                {award.sublabel}
                              </p>
                            </>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="group relative overflow-hidden luxury-rim-card border border-border/80 rounded-3xl p-5 sm:p-6">
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-2xl bg-primary/10 flex items-center justify-center">
                          <Icon name="AcademicCapIcon" size={16} className="text-primary" />
                        </div>
                        <p className="text-sm font-bold text-foreground">
                          Leadership &amp; Memberships
                        </p>
                      </div>
                      <ul className="space-y-2.5">
                        {[
                          'Chief Medical Editor at Ophthalmology 360',
                          'Active Member, American Academy of Ophthalmology (AAO) & ASCRS',
                          'Specialist in complex cataract cases and customized astigmatism correction',
                          'Expert in advanced microsurgical techniques for irregular corneal anatomy',
                        ]?.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0 shadow-[0_0_6px_rgba(197,160,89,0.6)]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </MobileAccordion>
            </div>
          </div>
        </div>

        {/* ── Subtitle Divider Between Surgeons ── */}
        <div className="relative my-16 sm:my-24">
          <div className="absolute inset-0 flex items-center" aria-hidden="true">
            <div className="w-full border-t border-border/60" />
          </div>
          <div className="relative flex justify-center">
            <span className="inline-flex items-center justify-center min-h-[30px] px-5 sm:px-6 py-1.5 bg-[#0c0e14] text-xs sm:text-sm leading-snug font-bold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-primary border border-primary/25 rounded-full text-center max-w-full">
              Cornea &amp; Refractive Subspecialist
            </span>
          </div>
        </div>

        {/* ── Surgeon 2: Sherief Raouf, MD ── */}
        <div>
          <div className="grid lg:grid-cols-2 gap-10 sm:gap-12 lg:gap-20 items-center">
            {/* Left: Photo */}
            <div className="relative lg:order-2">
              <div
                className={`relative rounded-t-[6rem] rounded-b-[2.5rem] overflow-hidden aspect-[3/4] max-w-xs sm:max-w-sm mx-auto group ${styles.photoWrapper}`}
              >
                <AppImage
                  src="/assets/images/Raouf.jpg"
                  alt="Sherief Raouf, MD - Board-Certified Ophthalmologist & Cornea Specialist"
                  fill
                  className="object-cover object-top transition-transform duration-700 group-hover:scale-[1.03] z-10"
                  sizes="(max-width: 640px) 80vw, (max-width: 768px) 60vw, 400px"
                />

                {/* Layered overlays */}
                <div className="absolute inset-0 bg-gradient-to-t from-background via-background/40 to-transparent z-10" />

                {/* Consistent thin glass border overlay */}
                <div className="absolute inset-0 border border-primary/40 ring-1 ring-inset ring-white/10 rounded-t-[6rem] rounded-b-[2.5rem] pointer-events-none z-[35] shadow-[inset_0_1px_0_rgba(255,240,200,0.22)]" />

                {/* Name plate */}
                <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 bg-gradient-to-tr from-background via-background/90 to-transparent z-30">
                  <p className="font-display text-xl font-medium text-foreground">
                    Sherief Raouf, MD
                  </p>
                  <p className="text-sm text-primary mt-1 font-medium">
                    Board-Certified Ophthalmologist · Cornea Specialist
                  </p>
                </div>
              </div>

              {/* Credential badge docked below portrait on tablet/laptop, floating on xl+ */}
              <div className="mt-4 mx-auto max-w-xs sm:max-w-sm xl:max-w-none xl:mt-0 xl:absolute xl:-bottom-6 xl:-left-10 xl:w-52 glass-card-bright rounded-3xl p-4 sm:p-5 shadow-2xl z-40">
                <div className="flex items-center gap-2 mb-2 xl:mb-3">
                  <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center shrink-0">
                    <Icon name="SparklesIcon" size={12} className="text-primary" />
                  </div>
                  <span className="text-xs font-bold uppercase tracking-widest text-primary">
                    Fellowship Trained
                  </span>
                </div>
                <p className="font-display text-lg sm:text-xl font-semibold text-foreground leading-snug">
                  Cornea &amp; Refractive
                </p>
                <p className="text-sm text-foreground/90 mt-1 leading-snug font-medium">
                  UIC Eye &amp; Ear Infirmary
                </p>
              </div>
            </div>

            {/* Right / Left on Desktop: Credentials & Experience */}
            <div className="space-y-6 sm:space-y-8 lg:order-1">
              <div className="space-y-3">
                <div className="inline-flex items-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-2xl sm:rounded-full bg-[#1d180e] border border-primary/60 text-[#f2d085] text-xs font-bold tracking-wider uppercase shadow-sm max-w-full">
                  <Icon name="AcademicCapIcon" size={14} className="text-[#f2d085] shrink-0" />
                  <span className="min-w-0 break-words">
                    Cornea, Cataract &amp; Laser Vision Specialist
                  </span>
                </div>
                <h3 className="font-display text-2xl sm:text-3xl font-semibold text-foreground">
                  Sherief Raouf, MD
                </h3>
                <p className="text-muted-foreground leading-relaxed text-[15.5px] sm:text-base">
                  Raised in Bergen County, NJ, Dr. Sherief Raouf earned his MD with Alpha Omega
                  Alpha honors, trained at Manhattan Eye, Ear &amp; Throat Hospital, and completed
                  Cornea &amp; Refractive Surgery fellowship training at UIC Eye and Ear Infirmary.
                  He brings corneal subspecialty precision to every LENSAR ALLY® lens plan.
                </p>
              </div>

              <MobileAccordion
                label="View Dr. Raouf's Fellowship Training & Research"
                badge="UIC Cornea Fellowship · 12+ Peer-Reviewed Papers"
              >
                <div className="space-y-6 sm:space-y-8">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 sm:gap-x-8 sm:gap-y-6">
                    {raoufCredentials.map((cred) => (
                      <div
                        key={cred.label}
                        className="group relative overflow-hidden luxury-glass-card border border-white/[0.08] rounded-3xl p-4 sm:p-5 transition-colors duration-300 hover:border-primary/40 min-w-0"
                      >
                        <div className="specular-top-light" />
                        <div className="relative z-10 min-w-0 break-words">
                          <div className="w-8 h-8 rounded-2xl bg-primary/10 flex items-center justify-center mb-2.5 group-hover:bg-primary/20 transition-colors">
                            <Icon
                              name={cred.icon as 'AcademicCapIcon'}
                              size={16}
                              className="text-primary"
                            />
                          </div>
                          <p className="font-display font-semibold text-primary text-sm sm:text-base mb-1.5">
                            {cred.value}
                          </p>
                          <p className="text-sm font-bold text-foreground mb-0.5">{cred.label}</p>
                          <p className="text-sm text-muted-foreground font-medium leading-relaxed">
                            {cred.sublabel}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="group relative overflow-hidden luxury-rim-card border border-border/80 rounded-3xl p-5 sm:p-6">
                    <div className="relative z-10">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-8 h-8 rounded-2xl bg-primary/10 flex items-center justify-center">
                          <Icon name="SparklesIcon" size={16} className="text-primary" />
                        </div>
                        <p className="text-sm font-bold text-foreground">
                          Clinical Focus &amp; Research
                        </p>
                      </div>
                      <ul className="space-y-2.5">
                        {[
                          'Laser-Assisted Cataract Surgery with Clareon PanOptix Pro, Vivity & PureSee IOLs',
                          'Subspecialist in Corneal Cross-Linking (CXL), LASIK, PRK & Ocular Surface Disease',
                          'Author of 12+ peer-reviewed scientific publications in leading ophthalmology journals',
                          'Active Member, American Academy of Ophthalmology (AAO) & ASCRS',
                          'Serving patients across Livingston, Denville & Newark, NJ',
                        ]?.map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                          >
                            <span className="w-1.5 h-1.5 rounded-full bg-primary mt-1.5 shrink-0 shadow-[0_0_6px_rgba(197,160,89,0.6)]" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </div>
              </MobileAccordion>
            </div>
          </div>
        </div>

        {/* Clean Surgeon Conversion CTA */}
        <div className="mt-12 sm:mt-16 flex flex-col items-center gap-3 text-center">
          <a
            href="#bottom-booking"
            data-track-action="trust_section_cta_click"
            data-track-category="Conversion"
            data-track-label="Reserve Consult With Dr. Marano or Dr. Raouf"
            className="btn-premium-primary group inline-flex items-center justify-center gap-3 px-7 py-4 bg-primary text-[#000000] rounded-full text-sm sm:text-base font-extrabold min-h-[54px] touch-manipulation shadow-[0_8px_28px_rgba(197,160,89,0.32)] focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
          >
            <span>Book Your 1-on-1 Consult With Dr. Marano or Dr. Raouf</span>
            <Icon
              name="ArrowRightIcon"
              size={17}
              className="text-black shrink-0 transition-transform group-hover:translate-x-1"
            />
          </a>
          <p className="text-sm text-slate-200">
            Medicare accepted · 30-second request · No referral needed
          </p>
        </div>
      </div>
    </section>
  );
}
