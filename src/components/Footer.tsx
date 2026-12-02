import React from 'react';
import FooterTopBar from '@/components/FooterTopBar';

export default function Footer() {
  return (
    <footer className="relative overflow-hidden bg-gradient-to-b from-[#080b13] to-[#04060a] border-t border-primary/25 pt-12 pb-28 md:pb-16">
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

        <div className="my-6 py-6 border-t border-b border-border/40 flex flex-col md:flex-row items-center justify-between text-center md:text-left gap-3 text-xs text-muted-foreground">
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
        <div className="pt-2 text-[14px] sm:text-sm text-white/95 leading-[1.65] max-w-5xl mx-auto">
          <p className="font-bold uppercase tracking-wider text-xs sm:text-sm text-primary mb-4 select-none text-center sm:text-left">
            Clinical References &amp; Study Data Disclosures
          </p>
          <div className="grid sm:grid-cols-2 gap-6 sm:gap-10">
            <div className="space-y-3">
              <p id="footnote-1" className="scroll-mt-24">
                <strong className="text-foreground">
                  [1] PanOptix Spectacle Independence Meta-Analysis (Zhu et al., 2023):
                </strong>{' '}
                A peer-reviewed meta-analysis of 13 global studies evaluating 513 patients (Zhu et
                al., <em>Ophthalmol Ther</em> 2023) on the original AcrySof® IQ PanOptix® platform
                found a 91.6% complete spectacle independence rate (and 89.6% for near vision).
                Clinical registry evidence comes primarily from the original PanOptix platform while
                PanOptix® Pro-specific studies mature.{' '}
                <a
                  href="https://pubmed.ncbi.nlm.nih.gov/36745314/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] lg:min-h-0 py-1 lg:py-0 rounded text-primary hover:underline font-semibold touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  [View PubMed Meta-Analysis]
                </a>
              </p>
              <p id="footnote-2" className="scroll-mt-24">
                <strong className="text-foreground">[2] Clareon Vivity Optical Profiles:</strong>{' '}
                Based on Alcon FDA Premarket Approval registry data (PMA P930014/S126 &amp;
                P190018). Confirms extended depth of focus performance utilizing non-diffractive
                X-WAVE™ wavefront-shaping technology with glare/halo rates matching standard
                monofocal lenses.{' '}
                <a
                  href="https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P930014S126"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View Clareon Vivity FDA PMA Registry"
                  className="inline-flex items-center min-h-[44px] lg:min-h-0 py-1 lg:py-0 rounded text-primary hover:underline font-semibold touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  [View FDA PMA Registry]
                </a>
              </p>
            </div>
            <div className="space-y-3">
              <p id="footnote-3" className="scroll-mt-24">
                <strong className="text-foreground">
                  [3] TECNIS PureSee Clinical Study &amp; FDA Registry:
                </strong>{' '}
                Based on Johnson &amp; Johnson FDA Premarket Approval registry data (PMA
                P980040/S176) and pivotal clinical study for the TECNIS PureSee™ refractive EDOF
                IOL. Confirms purely refractive extended depth of focus with zero diffractive rings,
                zero contrast sensitivity warning, and a dysphotopsia profile comparable to a
                monofocal control lens.{' '}
                <a
                  href="https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P980040S176"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] lg:min-h-0 py-1 lg:py-0 rounded text-primary hover:underline font-semibold touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  [View FDA PMA Approval]
                </a>
              </p>
              <p id="footnote-4" className="scroll-mt-24">
                <strong className="text-foreground">
                  [4] Clinical IOL Education &amp; Simulation:
                </strong>{' '}
                Reference standards and clinical education guide for cataract surgery and premium
                intraocular lenses provided by the American Academy of Ophthalmology (AAO
                EyeSmart®).{' '}
                <a
                  href="https://www.aao.org/eye-health/diseases/cataracts-iol-implants"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center min-h-[44px] lg:min-h-0 py-1 lg:py-0 rounded text-primary hover:underline font-semibold touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  [View AAO IOL Guide]
                </a>
              </p>
              <p id="footnote-5" className="scroll-mt-24">
                <strong className="text-foreground">
                  [5] PanOptix® Pro Optics &amp; Alcon US FDA PMA Registry:
                </strong>{' '}
                Clareon® PanOptix® Pro (launched in the US in May 2025) utilizes Alcon ENLIGHTEN®
                NXT optical technology delivering 94% light utilization (6% light scatter—50% less
                scatter than the original 88% AcrySof/Clareon PanOptix). Separately, in Alcon’s
                127-patient US FDA Premarket Approval questionnaire for the original AcrySof
                PanOptix (PMA P040020/S087), 99.2% of patients reported they would choose the same
                lens again.{' '}
                <a
                  href="https://www.accessdata.fda.gov/scripts/cdrh/cfdocs/cfpma/pma.cfm?id=P040020S087"
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="View PanOptix FDA PMA Registry"
                  className="inline-flex items-center min-h-[44px] lg:min-h-0 py-1 lg:py-0 rounded text-primary hover:underline font-semibold touch-manipulation focus-visible:ring-2 focus-visible:ring-primary focus-visible:outline-none"
                >
                  [View FDA PMA Registry]
                </a>
              </p>
              <p className="text-[13.5px] sm:text-xs text-slate-200 border-t border-border/30 pt-3 leading-relaxed">
                Simulations are for illustrative/educational purposes only. Individual patient
                visual outcomes, recovery speeds, and clinical experiences may vary. A comprehensive
                biometric consultation with Dr. Marano or Dr. Raouf is required for medical
                diagnosis and personalized surgical treatment planning.
              </p>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
