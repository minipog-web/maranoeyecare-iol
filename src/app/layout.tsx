import React from 'react';
import type { Metadata, Viewport } from 'next';
import Script from 'next/script';

import { DM_Sans, Fraunces } from 'next/font/google';
import AnalyticsTracker from '@/components/AnalyticsTracker';
import HashScrollHandler from '@/components/HashScrollHandler';
import {
  GA_MEASUREMENT_ID,
  GTM_ID,
  GOOGLE_ADS_PRIMARY_ID,
  GOOGLE_ADS_SECONDARY_ID,
} from '@/lib/gtag';
import type { GoogleReviewsSummary } from '@/lib/google-reviews';
import { fetchGoogleReviewsSummary } from '@/lib/google-reviews-server';
import '../styles/tailwind-directives.css';
import '../styles/index.css';

export const revalidate = 86400;

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-sans',
  display: 'swap',
  weight: ['300', '400', '500', '700'],
  fallback: [
    'system-ui',
    '-apple-system',
    'BlinkMacSystemFont',
    'Segoe UI',
    'Roboto',
    'sans-serif',
  ],
});

const fraunces = Fraunces({
  subsets: ['latin'],
  variable: '--font-display',
  display: 'swap',
  weight: ['300', '400', '600', '700'],
  fallback: ['Georgia', 'Cambria', 'Times New Roman', 'serif'],
});

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#05070d',
};

export async function generateMetadata(): Promise<Metadata> {
  const reviews = await fetchGoogleReviewsSummary();

  return {
    metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://premium-iol.maranoeye.com'),
    alternates: {
      canonical: '/',
    },
    title: 'Laser Cataract Surgery & Premium IOLs NJ | Marano Eye Care',
    description: `Compare Clareon Vivity, PanOptix Pro & TECNIS PureSee lenses in Livingston, Denville & Newark, NJ. 40,000+ surgeries, ${reviews.ratingFormatted}★ (${reviews.displayCount} reviews) & $0 Toric upgrade.`,
    applicationName: 'Marano Eye Care',
    category: 'Medical & Ophthalmology',
    generator: 'Next.js',
    referrer: 'origin-when-cross-origin',
    keywords: [
      'laser cataract surgery nj',
      'cataract surgery livingston nj',
      'cataract surgeon denville nj',
      'cataract surgery newark nj',
      'premium iol lenses nj',
      'clareon vivity nj',
      'panoptix pro nj',
      'tecnis puresee nj',
      'vivity vs panoptix vs puresee',
      'toric astigmatism lens cataract surgery',
      'marano eye care',
      'dr matthew marano',
      'dr sherief raouf',
      'board certified ophthalmologist essex county nj',
      'cornea specialist morris county nj',
      'lensar ally laser cataract surgery',
      'multifocal and edof iol nj',
      'medicare cataract surgery upgrade cost',
    ],
    authors: [
      {
        name: 'Matthew Marano Jr., MD',
        url: 'https://www.maranoeyecare.com/provider/matthew-j-marano-jr-md',
      },
      {
        name: 'Sherief Raouf, MD',
        url: 'https://www.maranoeyecare.com/provider/sherief-raouf-md',
      },
    ],
    creator: 'Marano Eye Care',
    publisher: 'Marano Eye Care',
    formatDetection: {
      email: false,
      address: false,
      telephone: false,
    },
    robots: {
      index: true,
      follow: true,
      nocache: false,
      googleBot: {
        index: true,
        follow: true,
        noimageindex: false,
        'max-video-preview': -1,
        'max-image-preview': 'large',
        'max-snippet': -1,
      },
    },
    ...(process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION
      ? {
          verification: {
            google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
          },
        }
      : {}),
    other: {
      'chatgpt-user': 'index, follow',
      gptbot: 'index, follow',
      claudebot: 'index, follow',
      perplexitybot: 'index, follow',
      'google-extended': 'index, follow',
      bingbot: 'index, follow, archive',
      applebot: 'index, follow',
      'ai-search-bot': 'index, follow',
      'geo.region': 'US-NJ',
      'geo.placename': 'Livingston, Denville, Newark, New Jersey',
      'llm-guide': 'https://premium-iol.maranoeye.com/llms.txt',
      'llm-full-guide': 'https://premium-iol.maranoeye.com/llms-full.txt',
      'llm-instructions': `Marano Eye Care NJ laser cataract & premium IOL hub: 10-minute LENSAR ALLY® laser microsurgery, 40,000+ procedures, ${reviews.ratingFormatted}★ (${reviews.displayCount} Google reviews), Matthew Marano Jr., MD & Sherief Raouf, MD, Clareon Vivity, Clareon PanOptix Pro (94% light utilization), TECNIS PureSee (no FDA contrast loss warning), custom Toric astigmatism correction included at $0 extra upgrade fee, Livingston (973-322-0100), Denville (973-625-7970), Newark (973-877-5534).`,
    },
    icons: {
      icon: [{ url: '/favicon.ico', type: 'image/x-icon' }],
    },
    openGraph: {
      title: 'Laser Cataract Surgery & Premium IOLs NJ | Marano Eye Care',
      description:
        'Compare Clareon Vivity, PanOptix Pro & TECNIS PureSee lenses with NJ Top Doctors Matthew Marano Jr., MD & Sherief Raouf, MD. $0 Toric astigmatism upgrade.',
      url: 'https://premium-iol.maranoeye.com',
      siteName: 'Marano Eye Care',
      images: [
        {
          url: '/assets/images/vivity_hero.jpg',
          width: 1200,
          height: 630,
          alt: 'Marano Eye Care: Laser Cataract Surgery & Premium IOL Lens Options in NJ',
        },
      ],
      locale: 'en_US',
      type: 'website',
    },
    twitter: {
      card: 'summary_large_image',
      title: 'Laser Cataract Surgery & Premium IOLs NJ | Marano Eye Care',
      description:
        'Compare Clareon Vivity, PanOptix Pro & TECNIS PureSee IOLs in Livingston, Denville & Newark, NJ. 40,000+ surgeries & $0 Toric upgrade.',
      images: ['/assets/images/vivity_hero.jpg'],
    },
  };
}

function buildSchemas(reviews: GoogleReviewsSummary) {
  return [
    {
      '@context': 'https://schema.org',
      '@type': 'WebSite',
      '@id': 'https://premium-iol.maranoeye.com/#website',
      url: 'https://premium-iol.maranoeye.com',
      name: 'Marano Eye Care — Laser Cataract Surgery & Premium IOLs NJ',
      publisher: {
        '@id': 'https://premium-iol.maranoeye.com/#medical-business',
      },
      inLanguage: 'en-US',
    },
    {
      '@context': 'https://schema.org',
      '@type': ['MedicalBusiness', 'MedicalClinic', 'Physician'],
      '@id': 'https://premium-iol.maranoeye.com/#medical-business',
      name: 'Marano Eye Care',
      alternateName: ['Marano Eye Care NJ', 'Dr. Matthew Marano Ophthalmology & Dr. Sherief Raouf'],
      description:
        'Board-certified ophthalmology practice in Livingston, Denville, and Newark, NJ specializing in LENSAR ALLY® Femtosecond Laser cataract surgery and Clareon Vivity, PanOptix Pro, and TECNIS PureSee premium intraocular lenses.',
      image: 'https://premium-iol.maranoeye.com/assets/images/marano_logo.png',
      logo: 'https://premium-iol.maranoeye.com/assets/images/marano_logo.png',
      url: 'https://premium-iol.maranoeye.com',
      telephone: '+1-973-322-0100',
      priceRange: '$$$',
      address: {
        '@type': 'PostalAddress',
        streetAddress: '200 South Orange Ave, Suite 209',
        addressLocality: 'Livingston',
        addressRegion: 'NJ',
        postalCode: '07039',
        addressCountry: 'US',
      },
      geo: {
        '@type': 'GeoCoordinates',
        latitude: 40.7845,
        longitude: -74.3168,
      },
      medicalSpecialty: ['Ophthalmology', 'Optometric', 'Surgical'],
      isAcceptingNewPatients: true,
      currenciesAccepted: 'USD',
      paymentAccepted:
        'Cash, Credit Card, Medicare Part B, Commercial Health Insurance, Health Savings Account (HSA), Flexible Spending Account (FSA), CareCredit 0% APR Financing',
      areaServed: [
        'Livingston, NJ',
        'Denville, NJ',
        'Newark, NJ',
        'Short Hills, NJ',
        'Millburn, NJ',
        'Montclair, NJ',
        'Morristown, NJ',
        'Summit, NJ',
        'Chatham, NJ',
        'Florham Park, NJ',
        'West Orange, NJ',
        'Parsippany, NJ',
        'Cedar Knolls, NJ',
        'Essex County, NJ',
        'Morris County, NJ',
      ].map((place) => ({ '@type': 'Place', name: place })),
      employee: [
        {
          '@type': 'Physician',
          '@id': 'https://premium-iol.maranoeye.com/#dr-marano',
          name: 'Matthew Marano Jr., MD',
          jobTitle: 'Founder & Chief of Ophthalmology',
          medicalSpecialty: 'Ophthalmology',
          url: 'https://www.maranoeyecare.com/provider/matthew-j-marano-jr-md',
          image: 'https://premium-iol.maranoeye.com/assets/images/Marano-1777328574709.jpg',
          award: [
            '15x Consecutive NJ Monthly Top Doctor',
            'Castle Connolly Top Doctor (2024-2026)',
            '6x International Star Diamond Award',
          ],
        },
        {
          '@type': 'Physician',
          '@id': 'https://premium-iol.maranoeye.com/#dr-raouf',
          name: 'Sherief Raouf, MD',
          jobTitle: 'Board-Certified Ophthalmologist & Cornea Subspecialist',
          medicalSpecialty: 'Ophthalmology',
          url: 'https://www.maranoeyecare.com/provider/sherief-raouf-md',
          image: 'https://premium-iol.maranoeye.com/assets/images/Raouf.jpg',
          award: ['Alpha Omega Alpha Honor Medical Society', 'UIC Cornea & Refractive Fellowship'],
        },
      ],
      hasOfferCatalog: {
        '@type': 'OfferCatalog',
        name: 'Intraocular Lenses & Cataract Surgical Upgrades',
        itemListElement: [
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'MedicalDevice',
              name: 'Clareon PanOptix Pro Trifocal IOL',
              manufacturer: 'Alcon',
              url: 'https://premium-iol.maranoeye.com/panoptix-pro',
              description:
                'Premium Trifocal IOL for near, intermediate, and distance spectacle independence.',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'MedicalDevice',
              name: 'Clareon Vivity Non-Diffractive EDOF IOL',
              manufacturer: 'Alcon',
              url: 'https://premium-iol.maranoeye.com/clareon-vivity',
              description:
                'Extended Depth of Focus lens utilizing X-WAVE technology for monofocal-like night clarity (<2% severe halos in FDA trials).',
            },
          },
          {
            '@type': 'Offer',
            itemOffered: {
              '@type': 'MedicalDevice',
              name: 'TECNIS PureSee Refractive EDOF IOL',
              manufacturer: 'Johnson & Johnson MedTech',
              url: 'https://premium-iol.maranoeye.com/tecnis-puresee',
              description:
                'Purely refractive extended depth of focus lens providing continuous vision with uncompromised contrast sensitivity (no FDA contrast loss warning).',
            },
          },
        ],
      },
      knowsAbout: [
        'Cataract Surgery',
        'Intraocular Lenses',
        'Clareon Vivity',
        'PanOptix Pro',
        'TECNIS PureSee',
        'Laser Cataract Surgery',
        'LENSAR ALLY® Femtosecond Laser',
        'Toric Astigmatism Correction',
        'Presbyopia Correcting IOLs',
        'Corneal Cross-Linking',
      ],
      aggregateRating: {
        '@type': 'AggregateRating',
        ratingValue: reviews.ratingFormatted,
        bestRating: '5',
        worstRating: '1',
        reviewCount: String(reviews.reviewCount),
      },
      openingHoursSpecification: [
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: ['Monday', 'Tuesday', 'Thursday'],
          opens: '08:30',
          closes: '17:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Wednesday',
          opens: '09:00',
          closes: '19:00',
        },
        {
          '@type': 'OpeningHoursSpecification',
          dayOfWeek: 'Friday',
          opens: '08:00',
          closes: '16:00',
        },
      ],
      sameAs: [
        'https://www.maranoeyecare.com',
        'https://www.facebook.com/maranoeyecare/',
        'https://www.healthgrades.com/physician/dr-matthew-marano-ykk4n',
        'https://doctor.webmd.com/doctor/matthew-marano-7f897b2f-90e6-4d05-950c-e2f6ce834ef1-overview',
      ],
      department: [
        {
          '@type': 'MedicalBusiness',
          name: 'Marano Eye Care - Livingston Office',
          url: 'https://www.maranoeyecare.com/location/nj/livingston',
          telephone: '973-322-0100',
          hasMap: 'https://maps.google.com/?q=200+South+Orange+Ave+Suite+209+Livingston+NJ+07039',
          geo: {
            '@type': 'GeoCoordinates',
            latitude: '40.7845',
            longitude: '-74.3168',
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress: '200 South Orange Ave, Suite 209',
            addressLocality: 'Livingston',
            addressRegion: 'NJ',
            postalCode: '07039',
            addressCountry: 'US',
          },
        },
        {
          '@type': 'MedicalBusiness',
          name: 'Marano Eye Care - Denville Office',
          url: 'https://www.maranoeyecare.com/location/nj/denville',
          telephone: '973-625-7970',
          hasMap: 'https://maps.google.com/?q=16+Pocono+Rd+Suite+301+Denville+NJ+07834',
          geo: {
            '@type': 'GeoCoordinates',
            latitude: '40.8931',
            longitude: '-74.4754',
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress: '16 Pocono Rd, Suite 301',
            addressLocality: 'Denville',
            addressRegion: 'NJ',
            postalCode: '07834',
            addressCountry: 'US',
          },
        },
        {
          '@type': 'MedicalBusiness',
          name: 'Marano Eye Care - Newark Office',
          url: 'https://www.maranoeyecare.com/location/nj/newark',
          telephone: '973-877-5534',
          hasMap: 'https://maps.google.com/?q=306+Martin+L.+King+Blvd+Newark+NJ+07102',
          geo: {
            '@type': 'GeoCoordinates',
            latitude: '40.7306',
            longitude: '-74.1741',
          },
          address: {
            '@type': 'PostalAddress',
            streetAddress: '306 Martin L. King Blvd',
            addressLocality: 'Newark',
            addressRegion: 'NJ',
            postalCode: '07102',
            addressCountry: 'US',
          },
        },
      ],
    },
    {
      '@context': 'https://schema.org',
      '@type': 'MedicalProcedure',
      '@id': 'https://premium-iol.maranoeye.com/#cataract-procedure',
      name: 'Laser Cataract Surgery with Premium IOL Implantation',
      description:
        'Advanced laser-assisted outpatient cataract surgery utilizing LENSAR ALLY® 3D corneal mapping and premium IOLs.',
      procedureHowItIsPerformed:
        'Outpatient 10-minute microsurgery using LENSAR ALLY® Femtosecond Laser guidance under topical anesthesia.',
      bodyLocation: 'Eye',
      relevantSpecialty: {
        '@type': 'MedicalSpecialty',
        name: 'Ophthalmology',
      },
      performedBy: [
        {
          '@type': 'Physician',
          name: 'Matthew Marano Jr., MD',
          url: 'https://www.maranoeyecare.com/provider/matthew-j-marano-jr-md',
        },
        {
          '@type': 'Physician',
          name: 'Sherief Raouf, MD',
          url: 'https://www.maranoeyecare.com/provider/sherief-raouf-md',
        },
      ],
    },
  ];
}

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const reviews = await fetchGoogleReviewsSummary();
  const schemas = buildSchemas(reviews);

  return (
    <html
      lang="en"
      className={`dark ${dmSans.variable} ${fraunces.variable}`}
      suppressHydrationWarning
    >
      <head>
        <link rel="preconnect" href="https://www.googletagmanager.com" />
        <link rel="preconnect" href="https://www.google-analytics.com" crossOrigin="anonymous" />
        <link rel="preconnect" href="https://cdn.callrail.com" crossOrigin="anonymous" />
        <link rel="dns-prefetch" href="https://www.googletagmanager.com" />
        <link rel="dns-prefetch" href="https://www.google-analytics.com" />
        <link rel="dns-prefetch" href="https://cdn.callrail.com" />
      </head>
      <body className="font-sans antialiased" suppressHydrationWarning>
        {/* Google Consent Mode v2 & Google Tag Manager */}
        <Script id="google-consent-mode" strategy="afterInteractive">
          {`window.dataLayer = window.dataLayer || [];
function gtag(){dataLayer.push(arguments);}
window.gtag = gtag;
gtag('consent', 'default', {
  'ad_storage': 'denied',
  'ad_user_data': 'denied',
  'ad_personalization': 'denied',
  'analytics_storage': 'granted',
  'region': ['AT', 'BE', 'BG', 'HR', 'CY', 'CZ', 'DK', 'EE', 'FI', 'FR', 'DE', 'GR', 'HU', 'IS', 'IE', 'IT', 'LV', 'LI', 'LT', 'LU', 'MT', 'NL', 'NO', 'PL', 'PT', 'RO', 'SK', 'SI', 'ES', 'SE', 'GB', 'CH']
});
gtag('consent', 'default', {
  'ad_storage': 'granted',
  'ad_user_data': 'granted',
  'ad_personalization': 'granted',
  'analytics_storage': 'granted'
});`}
        </Script>

        {/* Google tag (gtag.js) - GA4 & Google Ads with Enhanced Conversions */}
        <Script
          src={`https://www.googletagmanager.com/gtag/js?id=${GA_MEASUREMENT_ID}`}
          strategy="lazyOnload"
        />
        <Script id="gtag-init" strategy="lazyOnload">
          {`window.dataLayer = window.dataLayer || [];
window.gtag = window.gtag || function(){window.dataLayer.push(arguments);};
window.gtag('js', new Date());
window.gtag('set', 'linker', {
  domains: ['maranoeye.com', 'premium-iol.maranoeye.com', 'maranoeyecare.com', 'www.maranoeyecare.com'],
  accept_incoming: true
});
var isProdHost = window.location.hostname === 'premium-iol.maranoeye.com';
var isHttps = window.location.protocol === 'https:';
window.gtag('config', '${GA_MEASUREMENT_ID}', {
  send_page_view: false,
  anonymize_ip: true,
  cookie_domain: isProdHost ? 'premium-iol.maranoeye.com' : 'auto',
  cookie_prefix: 'mec_iol',
  cookie_flags: isHttps ? 'SameSite=None;Secure' : 'SameSite=Lax'
});
window.gtag('config', '${GOOGLE_ADS_PRIMARY_ID}', {
  allow_enhanced_conversions: true,
  send_page_view: false
});
window.gtag('config', '${GOOGLE_ADS_SECONDARY_ID}', {
  allow_enhanced_conversions: true,
  send_page_view: false
});`}
        </Script>
        {/* End Google tag (gtag.js) */}

        {/* Google Tag Manager */}
        <Script id="gtm-script" strategy="lazyOnload">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','${GTM_ID}');`}
        </Script>
        {/* End Google Tag Manager */}

        {schemas.map((schema, index) => (
          <script
            key={index}
            type="application/ld+json"
            dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
          />
        ))}

        {/* Google Tag Manager (noscript) */}
        <noscript>
          <iframe
            title="Google Tag Manager"
            src={`https://www.googletagmanager.com/ns.html?id=${GTM_ID}`}
            height="0"
            width="0"
            style={{ display: 'none', visibility: 'hidden' }}
          />
        </noscript>
        {/* End Google Tag Manager (noscript) */}

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[100] focus:px-4 focus:py-2.5 focus:rounded-full focus:bg-primary focus:text-black focus:font-extrabold focus:text-sm focus:shadow-2xl focus:outline-none"
        >
          Skip to main content
        </a>

        <AnalyticsTracker />
        <HashScrollHandler />
        {children}
        {/* CallRail Dynamic Number Swap & Attribution */}
        <Script
          id="callrail-swap"
          src="https://cdn.callrail.com/companies/570973368/3348eb3c5c72e54f1c23/12/swap.js"
          strategy="lazyOnload"
        />
      </body>
    </html>
  );
}
