import React from 'react';
import FooterTopBar from '@/components/FooterTopBar';

export default function Footer() {
  return (
    <footer className="relative overflow-x-clip bg-gradient-to-b from-[#080b13] to-[#04060a] border-t border-primary/25 pt-12 pb-28 md:pb-16 content-auto">
      {/* Subtle Top Champagne-Gold Specular Hairline & Ambient Crown */}
      <div
        className="absolute top-0 inset-x-0 h-[1px] bg-gradient-to-r from-transparent via-primary/65 to-transparent pointer-events-none"
        aria-hidden="true"
      />
      <div
        className="absolute top-0 left-1/2 -translate-x-1/2 w-[640px] h-[140px] opacity-20 pointer-events-none"
        aria-hidden="true"
        style={{
          background: 'radial-gradient(ellipse at top, rgba(197,160,89,0.45), transparent 70%)',
        }}
      />
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-12">
        <FooterTopBar />

        {/* Verified 3-Office NJ NAP Strip */}
        <div className="my-5 py-5 border-t border-white/[0.06] grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 text-sm text-slate-200">
          <div>
            <p className="font-bold text-white">Livingston Office</p>
            <p className="text-slate-300 mt-0.5">200 South Orange Ave, Suite 209</p>
            <p className="text-slate-300">Livingston, NJ 07039</p>
            <a
              href="tel:9733220100"
              className="inline-flex items-center min-h-[44px] text-primary font-semibold hover:underline tabular-nums rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              (973) 322-0100
            </a>
          </div>
          <div>
            <p className="font-bold text-white">Denville Office</p>
            <p className="text-slate-300 mt-0.5">16 Pocono Rd, Suite 301</p>
            <p className="text-slate-300">Denville, NJ 07834</p>
            <a
              href="tel:9736257970"
              className="inline-flex items-center min-h-[44px] text-primary font-semibold hover:underline tabular-nums rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              (973) 625-7970
            </a>
          </div>
          <div>
            <p className="font-bold text-white">Newark Office</p>
            <p className="text-slate-300 mt-0.5">306 Martin L. King Blvd</p>
            <p className="text-slate-300">Newark, NJ 07102</p>
            <a
              href="tel:9738775534"
              className="inline-flex items-center min-h-[44px] text-primary font-semibold hover:underline tabular-nums rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
            >
              (973) 877-5534
            </a>
          </div>
          <div>
            <p className="font-bold text-white">Surgical Suite</p>
            <p className="text-slate-300 mt-0.5">Ridgedale Surgery Center</p>
            <p className="text-slate-300">Cedar Knolls, NJ</p>
            <p className="text-slate-300 text-xs mt-2 leading-snug">
              All LENSAR ALLY® procedures performed outpatient by Dr. Marano &amp; Dr. Raouf.
            </p>
          </div>
        </div>

        <div className="my-6 py-6 border-t border-b border-border/40 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-3 text-sm text-muted-foreground">
          <p>
            © 2026 Marano Eye Care. Matthew Marano Jr., MD &amp; Sherief Raouf, MD. All rights
            reserved.
          </p>
          <div className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 md:justify-end">
            <span className="py-2">Livingston · Denville · Newark, NJ</span>
            <span className="hidden sm:inline text-border">·</span>
            <a
              href="https://www.maranoeyecare.com/your-privacy"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-1.5 hover:text-primary transition-colors touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              Privacy Policy
            </a>
            <span className="text-border">·</span>
            <a
              href="https://www.maranoeyecare.com/our-terms"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-1.5 hover:text-primary transition-colors touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none"
            >
              Terms of Use
            </a>
            <span className="text-border">·</span>
            <a
              href="https://www.maranoeyecare.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-1.5 hover:text-primary transition-colors touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none font-medium"
            >
              www.maranoeyecare.com
            </a>
            <span className="text-border">·</span>
            <a
              href="https://www.onjeyecare.com"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center min-h-[44px] px-1.5 hover:text-primary transition-colors touch-manipulation rounded focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:outline-none font-medium"
            >
              www.onjeyecare.com
            </a>
          </div>
        </div>

        {/* Clinical References & Footnotes */}
        <div className="pt-2 text-sm text-white/95 leading-[1.65] max-w-5xl mx-auto">
          <p className="font-bold uppercase tracking-wider text-xs sm:text-sm text-primary mb-4 select-none text-center sm:text-left">
            Clinical References &amp; Study Data Disclosures
          </p>
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-10">
            <div className="space-y-3.5">
              <p id="footnote-1" className="scroll-mt-24">
                <strong className="text-foreground">
                  [1] PanOptix® Trifocal Acuity &amp; Spectacle Independence (Zhu et al., 2023 &amp;
                  FDA PMA P040020/S087):
                </strong>{' '}
                A peer-reviewed meta-analysis of 13 global studies (513 patients; Zhu et al.,{' '}
                <em>Ophthalmol Ther</em> 2023) on the AcrySof® IQ PanOptix® platform found 91.6%
                complete spectacle independence (89.6% near). US FDA PMA P040020/S087 confirms 20/20
                binocular distance, 60 cm (24 in) screen, and 40 cm (16 in) reading focal design
                with diffractive rings that neuroadapt over weeks. Registry outcomes reflect the
                original PanOptix platform while PanOptix® Pro studies mature.{' '}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/36745314/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center min-h-[44px] lg:min-h-0 py-1 lg:py-0 lg:after:content-[''] lg:after:absolute lg:after:-inset-y-3 lg:after:-inset-x-1 rounded text-primary hover:underline font-semibold touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  [View PubMed Meta-Analysis]
                </a>
              </p>
              <p id="footnote-2" className="scroll-mt-24">
                <strong className="text-foreground">
                  [2] Clareon® Vivity® &amp; X-WAVE™ Non-Diffractive EDOF (Alcon FDA PMA
                  P930014/S126 &amp; P190018):
                </strong>{' '}
                US FDA Premarket Approval clinical trials (approved 2020; #1 implanted EDOF IOL in
                the US) confirm ring-free X-WAVE™ wavefront-shaping optics (~100% transmitted light
                utilization), 20/20 binocular distance acuity, continuous 20/20–20/25 intermediate
                focus (66 cm / 26 in), functional near (~20/32–20/40), monofocal-comparable contrast
                sensitivity, 94%+ registry satisfaction, and &lt;2% severely bothersome halos on the
                FDA QUVID questionnaire.{' '}
                <a
                  href="https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P930014S126"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Clareon Vivity FDA PMA Registry"
                  className="relative inline-flex items-center min-h-[44px] lg:min-h-0 py-1 lg:py-0 lg:after:content-[''] lg:after:absolute lg:after:-inset-y-3 lg:after:-inset-x-1 rounded text-primary hover:underline font-semibold touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  [View FDA PMA Registry]
                </a>
              </p>
              <p id="footnote-3" className="scroll-mt-24">
                <strong className="text-foreground">
                  [3] TECNIS PureSee™ Refractive EDOF &amp; Abbe 55 Optic (J&amp;J FDA PMA
                  P980040/S176):
                </strong>{' '}
                Johnson &amp; Johnson Surgical Vision US FDA Premarket Approval data (Model DEN00V
                &amp; Toric II DET150–DET375) confirms purely refractive continuous-power EDOF
                optics with zero diffractive rings (~100% light transmission), 20/20 distance and
                20/20–20/25 intermediate acuity, functional near vision, an exceptional low-glare
                night vision profile, no FDA contrast sensitivity loss warning, Abbe 55
                low-dispersion acrylic, and a 360° posterior square edge to help inhibit PCO.{' '}
                <a
                  href="https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P980040S176"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center min-h-[44px] lg:min-h-0 py-1 lg:py-0 lg:after:content-[''] lg:after:absolute lg:after:-inset-y-3 lg:after:-inset-x-1 rounded text-primary hover:underline font-semibold touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  [View FDA PMA Approval]
                </a>
              </p>
              <p id="footnote-4" className="scroll-mt-24">
                <strong className="text-foreground">
                  [4] Cataract Pathology, Monofocal IOLs &amp; Acrylic Permanence (AAO EyeSmart®):
                </strong>{' '}
                American Academy of Ophthalmology clinical guidelines documenting age-related
                crystallin protein yellowing/scatter, permanent replacement with medical-grade
                acrylic IOLs that never develop recurrent cataracts (secondary capsular haze, if it
                occurs, is cleared via brief YAG laser capsulotomy), and single-focus monofocal IOLs
                requiring glasses for intermediate and near tasks.{' '}
                <a
                  href="https://www.aao.org/eye-health/diseases/cataracts-iol-implants"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center min-h-[44px] lg:min-h-0 py-1 lg:py-0 lg:after:content-[''] lg:after:absolute lg:after:-inset-y-3 lg:after:-inset-x-1 rounded text-primary hover:underline font-semibold touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  [View AAO IOL Guide]
                </a>
              </p>
            </div>
            <div className="space-y-3.5">
              <p id="footnote-5" className="scroll-mt-24">
                <strong className="text-foreground">
                  [5] PanOptix® Pro ENLIGHTEN® NXT Optics &amp; Satisfaction (Alcon DFU &amp; FDA
                  PMA P040020/S087):
                </strong>{' '}
                Clareon® PanOptix® Pro (US launch May 2025) utilizes Alcon ENLIGHTEN® NXT optical
                technology delivering 94% light utilization (6% scatter, or 50% less scatter than
                the original 88% PanOptix). Separately, in Alcon’s 127-patient US FDA PMA
                questionnaire for the original AcrySof® PanOptix® (PMA P040020/S087), 99.2% of
                patients reported they would choose the same lens again.{' '}
                <a
                  href="https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P040020S087"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View PanOptix FDA PMA Registry"
                  className="relative inline-flex items-center min-h-[44px] lg:min-h-0 py-1 lg:py-0 lg:after:content-[''] lg:after:absolute lg:after:-inset-y-3 lg:after:-inset-x-1 rounded text-primary hover:underline font-semibold touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  [View FDA PMA Registry]
                </a>
              </p>
              <p id="footnote-6" className="scroll-mt-24">
                <strong className="text-foreground">
                  [6] Clareon® 0.0-Glistening Hydrophobic Acrylic Biomaterial (Nuijts et al., 2023
                  &amp; FDA PMA P190018):
                </strong>{' '}
                A 3-year prospective multinational clinical study (Nuijts et al.,{' '}
                <em>J Cataract Refract Surg</em> 2023;49(7):672–678) and Alcon FDA PMA P190018 on
                the Clareon® hydrophobic acrylic IOL platform demonstrated Miyata Grade 0 (0.0
                glistening-free clarity), lifelong optical stability, and UV/blue-light filtering
                chromophore protection.{' '}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/37184457/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="relative inline-flex items-center min-h-[44px] lg:min-h-0 py-1 lg:py-0 lg:after:content-[''] lg:after:absolute lg:after:-inset-y-3 lg:after:-inset-x-1 rounded text-primary hover:underline font-semibold touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  [View PubMed Biomaterial Study]
                </a>
              </p>
              <p id="footnote-7" className="scroll-mt-24">
                <strong className="text-foreground">
                  [7] Corneal Astigmatism Prevalence &amp; LENSAR ALLY® Laser (Ferrer-Blasco et al.,
                  2009 &amp; FDA K220259):
                </strong>{' '}
                Biometric analysis of 4,540 cataract surgery eyes (Ferrer-Blasco et al.,{' '}
                <em>J Cataract Refract Surg</em> 2009;35(1):70–75) confirmed &gt;60% (~72%) have
                &ge;0.50 D of corneal astigmatism treatable with Toric IOLs or arcuate incisions.
                LENSAR ALLY® (FDA 510(k) K220259) provides 3D Scheimpflug imaging, iris-registered
                cyclotorsion alignment, circular laser capsulotomy, and cataract pre-softening.{' '}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/19101427/"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Ferrer-Blasco Corneal Astigmatism PubMed Study"
                  className="relative inline-flex items-center min-h-[44px] lg:min-h-0 py-1 lg:py-0 lg:after:content-[''] lg:after:absolute lg:after:-inset-y-3 lg:after:-inset-x-1 rounded text-primary hover:underline font-semibold touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  [View PubMed Study]
                </a>{' '}
                <a
                  href="https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpmn/pmn.cfm?ID=K220259"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View LENSAR ALLY FDA 510(k) K220259 Clearance"
                  className="relative inline-flex items-center min-h-[44px] lg:min-h-0 py-1 lg:py-0 lg:after:content-[''] lg:after:absolute lg:after:-inset-y-3 lg:after:-inset-x-1 rounded text-primary hover:underline font-semibold touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  [FDA K220259]
                </a>
              </p>
              <p id="footnote-8" className="scroll-mt-24">
                <strong className="text-foreground">
                  [8] Medicare Part B Cataract &amp; Monofocal IOL Coverage (CMS / Medicare.gov):
                </strong>{' '}
                Centers for Medicare &amp; Medicaid Services Part B covers medically necessary
                cataract removal, ambulatory surgical facility fees, anesthesia, and a conventional
                single-focus monofocal IOL (subject to Part B deductible and coinsurance).
                Presbyopia-correcting (EDOF/trifocal) and astigmatism-correcting (Toric) IOLs are
                elective patient-paid upgrades. (At Marano Eye Care, Toric astigmatism correction
                and LENSAR ALLY® 3D laser precision are included at $0 extra within premium lens
                packages.){' '}
                <a
                  href="https://www.medicare.gov/coverage/cataract-surgery"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Medicare.gov cataract surgery coverage (opens in new tab)"
                  className="inline-flex items-center min-h-[44px] lg:min-h-0 py-1 lg:py-0 rounded text-primary hover:underline font-semibold touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  [View Medicare.gov Coverage]
                </a>
              </p>
            </div>
          </div>
          <p className="text-sm text-slate-200 border-t border-border/30 pt-4 mt-6 leading-relaxed">
            Simulations are for illustrative/educational purposes only. Individual patient visual
            outcomes, recovery speeds, and clinical experiences may vary. A comprehensive biometric
            consultation with Dr. Marano or Dr. Raouf is required for medical diagnosis and
            personalized surgical treatment planning.
          </p>
        </div>
      </div>
    </footer>
  );
}
