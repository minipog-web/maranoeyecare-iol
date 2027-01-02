import type { OfficeCity } from '@/lib/tracking-params';

export interface LocalTestimonial {
  name: string;
  location: string;
  surgeon: string;
  lens: string;
  lensColor: string;
  concern: string;
  quote: string;
  avatar: string;
}

export interface LocalFaqItem {
  question: string;
  answer: string;
}

export interface LocalOfficeData {
  slug: 'livingston-cataract-surgery' | 'denville-cataract-surgery' | 'newark-cataract-surgery';
  city: OfficeCity;
  county: 'Essex County' | 'Morris County';
  officeLabel: string;
  h1: string;
  heroTitleLine1: string;
  heroTitleLine2: string;
  heroHighlightCue: string;
  eyebrow: string;
  heroSummary: string;
  metaTitle: string;
  metaDescription: string;
  keywords: string[];
  streetAddress: string;
  suite: string;
  postalCode: string;
  fullAddress: string;
  latitude: number;
  longitude: number;
  phoneDisplay: string;
  phoneHref: string;
  mapsUrl: string;
  directionsUrl: string;
  embedMapUrl: string;
  referencePageUrl: string;
  convenientLocationHeadline: string;
  convenientLocationCopy: string;
  accessHighlights: Array<{ icon: string; label: string; detail: string }>;
  nearbyTowns: string[];
  siblingOffice: {
    city: OfficeCity;
    county: string;
    href: string;
    description: string;
  };
  testimonials: LocalTestimonial[];
  faqs: LocalFaqItem[];
  bookingHeadline: string;
  bookingUrgencyTitle: string;
  bookingUrgencyText: string;
}

export const SHARED_OFFICE_HOURS = [
  { days: 'Monday – Thursday', hours: '9:00 AM – 5:00 PM ET' },
  { days: 'Friday', hours: '8:00 AM – 4:00 PM ET' },
  { days: 'Saturday & Sunday', hours: 'Closed' },
] as const;

// TODO: verify exact Ridgedale Surgery Center street/suite number with surgical coordinator before launch
// (Distinct from nearby "Surgical Center at Cedar Knolls" at 197 Ridgedale Ave.)
export const SURGICAL_CENTER = {
  name: 'Ridgedale Surgery Center',
  addressLine: '14 Ridgedale Ave, Suite 120, Cedar Knolls, NJ 07927',
  cityState: 'Cedar Knolls, NJ',
  directionsUrl:
    'https://www.google.com/maps/search/?api=1&query=Ridgedale+Surgery+Center+Cedar+Knolls+NJ',
} as const;

export const LIVINGSTON_OFFICE: LocalOfficeData = {
  slug: 'livingston-cataract-surgery',
  city: 'Livingston',
  county: 'Essex County',
  officeLabel: 'Livingston Office',
  h1: 'Laser Cataract Surgery & Premium IOLs in Livingston, NJ',
  heroTitleLine1: 'Laser Cataract Surgery',
  heroTitleLine2: 'in Livingston, NJ.',
  heroHighlightCue: 'Near Cooperman Barnabas · Free Lot & Elevator to Suite 209',
  eyebrow: 'Essex County · 200 South Orange Ave',
  heroSummary:
    'Meet 1-on-1 with Matthew Marano Jr., MD or Sherief Raouf, MD for 3D corneal scanning and personalized lens planning in Livingston. Same-day surgery is performed minutes away at accredited Ridgedale Surgery Center in Cedar Knolls.',
  metaTitle: 'Cataract Surgery Livingston NJ | Marano Eye Care',
  metaDescription:
    'Laser cataract surgery & Clareon Vivity, PanOptix Pro & TECNIS PureSee IOLs in Livingston, NJ (200 South Orange Ave). Serving Short Hills, Millburn, West Orange & Summit.',
  keywords: [
    'cataract surgery livingston nj',
    'laser cataract surgery livingston',
    'cataract surgeon essex county nj',
    'cataract surgery short hills nj',
    'cataract surgery millburn nj',
    'cataract surgery west orange nj',
    'premium iol livingston nj',
    'marano eye care livingston',
  ],
  streetAddress: '200 South Orange Ave, Suite 209',
  suite: 'Suite 209',
  postalCode: '07039',
  fullAddress: '200 South Orange Ave, Suite 209, Livingston, NJ 07039',
  latitude: 40.7845,
  longitude: -74.3168,
  phoneDisplay: '(973) 322-0100',
  phoneHref: 'tel:9733220100',
  mapsUrl: 'https://maps.google.com/?q=200+South+Orange+Ave+Suite+209+Livingston+NJ+07039',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=200+South+Orange+Ave+Suite+209+Livingston+NJ+07039',
  embedMapUrl:
    'https://www.google.com/maps?q=200+South+Orange+Ave+Suite+209+Livingston+NJ+07039&z=15&output=embed',
  referencePageUrl: 'https://www.maranoeyecare.com/location/nj/livingston',
  convenientLocationHeadline: 'Central South Orange Ave Access for Essex County',
  convenientLocationCopy:
    'Our Livingston clinic sits on South Orange Avenue near Cooperman Barnabas Medical Center (formerly Saint Barnabas), with a free parking lot, handicap-accessible spaces, and elevator access to Suite 209 for patients coming from Short Hills, Millburn, West Orange, and Summit.',
  accessHighlights: [
    {
      icon: 'BuildingOfficeIcon',
      label: 'Near Cooperman Barnabas',
      detail: 'Located on South Orange Ave in central Livingston (Suite 209, 2nd floor).',
    },
    {
      icon: 'CheckCircleIcon',
      label: 'Free Lot & Elevator Access',
      detail: 'Free on-site parking lot with handicap spaces and elevator access to Suite 209.',
    },
    {
      icon: 'ClockIcon',
      label: 'All Visits Stay Local',
      detail: 'Your exam, 3D biometry scan, and all post-op checks happen right here.',
    },
  ],
  nearbyTowns: [
    'Short Hills',
    'Millburn',
    'West Orange',
    'Summit',
    'Florham Park',
    'Roseland',
    'Chatham',
  ],
  siblingOffice: {
    city: 'Denville',
    county: 'Morris County',
    href: '/denville-cataract-surgery',
    description:
      'Closer to Morristown, Rockaway, Parsippany, or Randolph? Visit our Denville office on Pocono Rd.',
  },
  // Verbatim verified quotes from src/app/components/TestimonialsSection.tsx
  testimonials: [
    {
      name: 'Robert D.',
      location: 'Livingston, NJ',
      surgeon: 'Dr. Matthew Marano Jr.',
      lens: 'Clareon Vivity',
      lensColor: '#c5a059',
      concern: 'Night glare on Route 24',
      quote:
        'Oncoming high beams on Route 24 used to blind me. Dr. Marano recommended the Vivity for its track record with night contrast, and the difference is night and day, with minimal headlight glare, and I can actually read my dash.',
      avatar: '/assets/images/avatar_robert.jpg',
    },
    {
      name: 'Thomas B.',
      location: 'Short Hills, NJ',
      surgeon: 'Dr. Sherief Raouf',
      lens: 'Clareon Vivity',
      lensColor: '#c5a059',
      concern: 'Being rushed into surgery',
      quote:
        "Two other clinics treated me like a number on a conveyor belt. Dr. Raouf spent forty minutes walking me through my scans in plain English and told me, 'We don't operate until you feel 100% ready.' Surgery was painless, he called me personally that evening to check in, and my distance and dashboard vision with the Vivity lens couldn't be sharper.",
      avatar: '/assets/images/avatar_thomas.jpg',
    },
  ],
  faqs: [
    {
      question: 'Where does cataract surgery take place for Livingston patients?',
      answer:
        'Your consultation, 3D corneal measurements, and all post-operative follow-up visits happen right here at 200 South Orange Ave, Suite 209 in Livingston. The 10-minute laser cataract procedure itself is performed at the accredited Ridgedale Surgery Center in nearby Cedar Knolls, NJ.',
    },
    {
      question: 'What are the Livingston office hours? Are you open Saturdays?',
      answer:
        'Our Livingston office is open Monday through Thursday from 9:00 AM to 5:00 PM ET, and Friday from 8:00 AM to 4:00 PM ET. We are closed on Saturday, Sunday, and major holidays. Requests submitted after hours receive a callback first thing the next business morning.',
    },
    {
      question: 'Does Medicare cover cataract surgery at your Livingston office?',
      answer:
        'Yes. Medicare Part B and major commercial plans cover your medically necessary cataract surgery, Ridgedale Surgery Center facility fee, anesthesia, and a standard single-focus monofocal lens (subject to your deductible and coinsurance). Before you commit to anything, our coordinator verifies your benefits and gives you a clear written quote for optional upgrades like Clareon Vivity, PanOptix Pro, or TECNIS PureSee—always including the LENSAR ALLY® 3D robotic laser ($0 extra laser fee) and custom Toric astigmatism correction ($0 extra upgrade fee), with 0% APR financing (~$171/mo per eye) available.',
    },
    {
      question: 'Is parking and elevator access available at 200 South Orange Ave?',
      answer:
        'Yes. Our Livingston office has a free on-site parking lot with handicap spaces and elevator access directly to Suite 209 on the second floor. Please call (973) 322-0100 if you need any extra assistance before your visit.',
    },
    {
      question: 'Do I need someone to drive me on surgery day?',
      answer:
        'Yes. Although your Livingston consultation and follow-up visits are straightforward, you will need a responsible adult to drive you home from Ridgedale Surgery Center on surgery day because of the relaxing numbing drops and light sedation used during your 10-minute procedure.',
    },
    {
      question: 'Researching cataract surgery for a parent or loved one?',
      answer:
        'Adult children and family members are welcome to join the Livingston consultation, ask questions about Medicare coverage and lens options, and review the written quote before scheduling. Call (973) 322-0100 to book an evaluation together.',
    },
  ],
  bookingHeadline: 'Book My Livingston Evaluation',
  bookingUrgencyTitle: 'Livingston 1-on-1 Surgeon Exam',
  bookingUrgencyText:
    'See Matthew Marano Jr., MD or Sherief Raouf, MD at 200 South Orange Ave, Suite 209. Written Medicare benefit breakdown provided upfront with $0 extra LENSAR ALLY® laser & Toric upgrade fees on premium IOLs (0% APR financing ~$171/mo per eye).',
};

export const DENVILLE_OFFICE: LocalOfficeData = {
  slug: 'denville-cataract-surgery',
  city: 'Denville',
  county: 'Morris County',
  officeLabel: 'Denville Office',
  h1: 'Laser Cataract Surgery & Premium IOLs in Denville, NJ',
  heroTitleLine1: 'Laser Cataract Surgery',
  heroTitleLine2: 'in Denville & Morristown, NJ.',
  heroHighlightCue: "On Pocono Rd near Saint Clare's · Free Lot & Elevator to Suite 301",
  eyebrow: 'Morris County · 16 Pocono Rd',
  heroSummary:
    'Meet 1-on-1 with Matthew Marano Jr., MD or Sherief Raouf, MD for 3D corneal scanning and personalized lens planning in Denville. Ideal for Morristown, Rockaway, Parsippany & Randolph patients—with surgery performed at accredited Ridgedale Surgery Center in Cedar Knolls.',
  metaTitle: 'Cataract Surgery Denville & Morristown NJ | Marano Eye Care',
  metaDescription:
    'Laser cataract surgery & Clareon Vivity, PanOptix Pro & TECNIS PureSee IOLs in Denville, NJ (16 Pocono Rd). Serving Morristown, Rockaway, Parsippany & Randolph.',
  keywords: [
    'cataract surgery denville nj',
    'cataract surgery morristown nj',
    'laser cataract surgery morris county',
    'cataract surgeon rockaway nj',
    'cataract surgery parsippany nj',
    'cataract surgery randolph nj',
    'premium iol denville nj',
    'marano eye care denville',
  ],
  streetAddress: '16 Pocono Rd, Suite 301',
  suite: 'Suite 301',
  postalCode: '07834',
  fullAddress: '16 Pocono Rd, Suite 301, Denville, NJ 07834',
  latitude: 40.8931,
  longitude: -74.4754,
  phoneDisplay: '(973) 625-7970',
  phoneHref: 'tel:9736257970',
  mapsUrl: 'https://maps.google.com/?q=16+Pocono+Rd+Suite+301+Denville+NJ+07834',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=16+Pocono+Rd+Suite+301+Denville+NJ+07834',
  embedMapUrl:
    'https://www.google.com/maps?q=16+Pocono+Rd+Suite+301+Denville+NJ+07834&z=15&output=embed',
  referencePageUrl: 'https://www.maranoeyecare.com/location/nj/denville',
  convenientLocationHeadline: 'Easy Morris County Access on Pocono Rd',
  convenientLocationCopy:
    "Located on Pocono Road on the same street as Saint Clare's Hospital and near I-80, Route 46, and Route 53, our Denville office offers a free parking lot, handicap-accessible spaces, and elevator access to Suite 301 for patients from Morristown, Rockaway, Parsippany, Randolph, Mountain Lakes, and Boonton.",
  accessHighlights: [
    {
      icon: 'MapPinIcon',
      label: 'Near I-80, Rt 46 & Rt 53',
      // TODO: confirm preferred highway cue from Denville front desk
      detail: "On Pocono Rd near Saint Clare's Hospital—convenient across Morris County.",
    },
    {
      icon: 'CheckCircleIcon',
      label: 'Free Lot & Elevator Access',
      detail: 'Free on-site parking lot with handicap spaces and elevator access to Suite 301.',
    },
    {
      icon: 'ClockIcon',
      label: 'Local Pre- & Post-Op Care',
      detail: 'Consultations, 3D biometry scans, and all post-op checks stay in Denville.',
    },
  ],
  nearbyTowns: [
    'Morristown',
    'Rockaway',
    'Parsippany',
    'Randolph',
    'Mountain Lakes',
    'Boonton',
    'Whippany',
  ],
  siblingOffice: {
    city: 'Livingston',
    county: 'Essex County',
    href: '/livingston-cataract-surgery',
    description:
      'Closer to Short Hills, Millburn, West Orange, or Summit? Visit our Livingston office on South Orange Ave.',
  },
  // Verbatim verified quotes from src/app/components/TestimonialsSection.tsx
  testimonials: [
    {
      name: 'Patricia W.',
      location: 'Denville, NJ',
      surgeon: 'Dr. Matthew Marano Jr.',
      lens: 'PanOptix Pro',
      lensColor: '#8B5CF6',
      concern: 'Needing readers for everything',
      quote:
        "Dr. Marano has cared for my family's eyes for decades, so when my cataracts got bad I trusted him completely. We went with the PanOptix Pro last summer. Now I'm baking with my grandkids, checking recipes on my iPad, and driving home after dark, and I honestly forget I used to carry readers in every purse.",
      avatar: '/assets/images/avatar_patricia.jpg',
    },
    {
      name: 'Linda M.',
      location: 'Morristown, NJ',
      surgeon: 'Dr. Matthew Marano Jr.',
      lens: 'TECNIS PureSee',
      lensColor: '#00A3FF',
      concern: 'Tracking golf balls & scorecards',
      quote:
        "I couldn't follow a tee shot against an overcast sky anymore. After getting the PureSee lens this past summer, I played the rest of the season tracking my drives cleanly and jotting down my scorecard without swapping to bifocals, and the clubhouse lights at dusk don't bother me at all.",
      avatar: '/assets/images/avatar_linda.jpg',
    },
  ],
  faqs: [
    {
      question: 'Where does cataract surgery take place for Denville and Morristown patients?',
      answer:
        'Your consultation, 3D corneal scan, and all post-operative follow-up visits happen right here at 16 Pocono Rd, Suite 301 in Denville. Your 10-minute laser cataract procedure is performed at the accredited Ridgedale Surgery Center in Cedar Knolls, NJ.',
    },
    {
      question: 'What are the Denville office hours? Are you open on Saturdays?',
      answer:
        'Our Denville office is open Monday through Thursday from 9:00 AM to 5:00 PM ET, and Friday from 8:00 AM to 4:00 PM ET. We are closed on Saturday, Sunday, and major holidays. Requests submitted after hours receive a callback first thing the next business morning.',
    },
    {
      question: 'How does Medicare coverage work for Denville cataract surgery?',
      answer:
        'Medicare Part B and major commercial plans cover your medically necessary cataract procedure, Ridgedale Surgery Center facility care, anesthesia, and a basic single-focus monofocal lens (subject to your deductible and coinsurance). Our coordinator provides a clear written quote with no hidden fees for optional upgrades—Clareon Vivity, PanOptix Pro, or TECNIS PureSee—always including the LENSAR ALLY® 3D robotic laser ($0 extra laser fee) and custom Toric astigmatism correction ($0 extra upgrade fee), with CareCredit 0% APR financing (~$171/mo per eye) and HSA/FSA eligibility.',
    },
    {
      question: 'Is parking and elevator access available at 16 Pocono Rd in Denville?',
      answer:
        'Yes. Our Denville office has a free on-site parking lot with handicap spaces and elevator access to Suite 301. Call our Denville desk at (973) 625-7970 before your appointment if you need any extra assistance.',
    },
    {
      question: 'Which Morris County towns does this office serve, and do I need a driver?',
      answer:
        'We regularly care for patients from Morristown, Rockaway, Parsippany, Randolph, Mountain Lakes, Boonton, and Whippany. You can drive yourself to most consultations, though on surgery day you will need a responsible adult to drive you home from Ridgedale Surgery Center in Cedar Knolls.',
    },
    {
      question: 'Helping Mom or Dad choose a cataract lens?',
      answer:
        'Family members are encouraged to join your parent’s Denville consultation so everyone can hear the surgeon’s recommendation firsthand, compare standard Medicare-covered and premium options, and review the written cost breakdown with no pressure. Call (973) 625-7970 to schedule together.',
    },
  ],
  bookingHeadline: 'Book My Denville Evaluation',
  bookingUrgencyTitle: 'Denville 1-on-1 Surgeon Exam',
  bookingUrgencyText:
    'See Matthew Marano Jr., MD or Sherief Raouf, MD at 16 Pocono Rd, Suite 301. Written Medicare benefit breakdown upfront with no hidden fees, $0 extra LENSAR ALLY® laser & Toric upgrade fees on premium IOLs, plus CareCredit 0% APR financing (~$171/mo per eye) and HSA/FSA eligibility.',
};

export const NEWARK_OFFICE: LocalOfficeData = {
  slug: 'newark-cataract-surgery',
  city: 'Newark',
  county: 'Essex County',
  officeLabel: 'Newark Office',
  h1: 'Laser Cataract Surgery & Premium IOLs in Newark, NJ',
  heroTitleLine1: 'Laser Cataract Surgery',
  heroTitleLine2: 'in Newark, NJ.',
  heroHighlightCue: '306 Martin L. King Blvd · Near Downtown Newark & University Heights',
  eyebrow: 'Essex County · 306 Martin L. King Blvd',
  heroSummary:
    'Meet 1-on-1 with Matthew Marano Jr., MD or Sherief Raouf, MD for 3D corneal scanning and personalized lens planning in Newark. Convenient to Montclair, Bloomfield, Nutley & Belleville—with same-day surgery performed at accredited Ridgedale Surgery Center in Cedar Knolls.',
  metaTitle: 'Cataract Surgery Newark NJ | Marano Eye Care',
  metaDescription:
    'Laser cataract surgery & Clareon Vivity, PanOptix Pro & TECNIS PureSee IOLs in Newark, NJ (306 Martin L. King Blvd). Serving Montclair, Bloomfield, Nutley & Belleville.',
  keywords: [
    'cataract surgery newark nj',
    'laser cataract surgery newark',
    'cataract surgeon essex county nj',
    'cataract surgery montclair nj',
    'cataract surgery bloomfield nj',
    'cataract surgery nutley nj',
    'premium iol newark nj',
    'marano eye care newark',
  ],
  streetAddress: '306 Martin L. King Blvd',
  suite: '',
  postalCode: '07102',
  fullAddress: '306 Martin L. King Blvd, Newark, NJ 07102',
  latitude: 40.7306,
  longitude: -74.1741,
  phoneDisplay: '(973) 877-5534',
  phoneHref: 'tel:9738775534',
  mapsUrl: 'https://maps.google.com/?q=306+Martin+L.+King+Blvd+Newark+NJ+07102',
  directionsUrl:
    'https://www.google.com/maps/dir/?api=1&destination=306+Martin+L.+King+Blvd+Newark+NJ+07102',
  embedMapUrl:
    'https://www.google.com/maps?q=306+Martin+L.+King+Blvd+Newark+NJ+07102&z=15&output=embed',
  referencePageUrl: 'https://www.maranoeyecare.com/location/nj/newark',
  convenientLocationHeadline: 'Convenient Downtown Newark & University Heights Access',
  convenientLocationCopy:
    'Our Newark clinic sits on Martin L. King Blvd near downtown Newark and University Heights, easily reachable from Route 21, I-280, and NJ Transit for patients from Montclair, Bloomfield, Nutley, Belleville, Harrison, Kearny, South Orange, and East Orange.',
  accessHighlights: [
    {
      icon: 'BuildingOfficeIcon',
      label: 'Downtown Newark Corridor',
      detail: 'Located at 306 Martin L. King Blvd near University Heights and NJ Transit.',
    },
    {
      icon: 'MapPinIcon',
      label: 'Easy Regional Access',
      detail: 'Minutes from I-280, Route 21, and surrounding Essex & Hudson County towns.',
    },
    {
      icon: 'ClockIcon',
      label: 'All Visits Stay Local',
      detail: 'Your exam, 3D biometry scan, and all post-op checks happen right here in Newark.',
    },
  ],
  nearbyTowns: [
    'Montclair',
    'Bloomfield',
    'Nutley',
    'Belleville',
    'Harrison',
    'Kearny',
    'South Orange',
    'East Orange',
  ],
  siblingOffice: {
    city: 'Livingston',
    county: 'Essex County',
    href: '/livingston-cataract-surgery',
    description:
      'Closer to Short Hills, Millburn, West Orange, or Summit? Visit our Livingston office on South Orange Ave.',
  },
  // Verbatim verified quotes from src/app/components/TestimonialsSection.tsx
  testimonials: [
    {
      name: 'Marcus L.',
      location: 'Montclair, NJ',
      surgeon: 'Dr. Sherief Raouf',
      lens: 'TECNIS PureSee',
      lensColor: '#00A3FF',
      concern: 'Prior corneal issues & astigmatism',
      quote:
        'Because of past corneal issues, I was nervous cataract surgery might leave me with visual distortion. Knowing Dr. Raouf completed a Cornea and Refractive fellowship made a huge difference, and he mapped everything with the LENSAR ALLY® laser before recommending the newly approved PureSee lens. Four months out, street signs are crisp, colors have real depth, and night driving feels effortless.',
      avatar: '/assets/images/avatar_marcus.jpg',
    },
    {
      name: 'Donna S.',
      location: 'Florham Park, NJ',
      surgeon: 'Dr. Sherief Raouf',
      lens: 'PanOptix Pro',
      lensColor: '#8B5CF6',
      concern: 'Recovery & after-hours questions',
      quote:
        "Being a retired nurse, I probably asked twice as many questions as the average patient about drops and healing. Dr. Raouf never once rushed me. When I had a concern late on a Thursday night, he called me back himself within twenty minutes. Six months post-op with PanOptix Pro, I'm seeing 20/15 and haven't touched a pair of glasses.",
      avatar: '/assets/images/avatar_donna.jpg',
    },
  ],
  faqs: [
    {
      question: 'Where does cataract surgery take place for Newark patients?',
      answer:
        'Your consultation, 3D corneal measurements, and all post-operative follow-up visits happen right here at 306 Martin L. King Blvd in Newark. Your 10-minute laser cataract procedure is performed at the accredited Ridgedale Surgery Center in Cedar Knolls, NJ.',
    },
    {
      question: 'What are the Newark office hours? Are you open on Saturdays?',
      answer:
        'Our Newark office is open Monday through Thursday from 9:00 AM to 5:00 PM ET, and Friday from 8:00 AM to 4:00 PM ET. We are closed on Saturday, Sunday, and major holidays. Requests submitted after hours receive a callback first thing the next business morning.',
    },
    {
      question: 'Does Medicare cover cataract surgery at your Newark office?',
      answer:
        'Yes. Medicare Part B and major commercial plans cover your medically necessary cataract surgery, Ridgedale Surgery Center facility fee, anesthesia, and a standard single-focus monofocal lens (subject to your deductible and coinsurance). Before you commit to anything, our coordinator provides a clear written quote for optional upgrades like Clareon Vivity, PanOptix Pro, or TECNIS PureSee—always including the LENSAR ALLY® 3D robotic laser ($0 extra laser fee) and custom Toric astigmatism correction ($0 extra upgrade fee), with 0% APR financing (~$171/mo per eye) available.',
    },
    {
      question: 'Is the Newark office easy to reach from Montclair, Bloomfield, or NJ Transit?',
      answer:
        'Yes. Our clinic at 306 Martin L. King Blvd sits near downtown Newark and University Heights with straightforward access from I-280, Route 21, and local transit routes. Please call our Newark desk at (973) 877-5534 before your visit for parking or accessibility assistance.',
    },
    {
      question: 'Do I need someone to drive me on surgery day?',
      answer:
        'Yes. Although your Newark consultations and follow-up visits are straightforward, you will need a responsible adult to drive you home from Ridgedale Surgery Center in Cedar Knolls on surgery day because of the relaxing numbing drops and light sedation used during your 10-minute procedure.',
    },
    {
      question: 'Researching cataract surgery for a parent?',
      answer:
        'Adult children and caregivers are welcome to attend the Newark consultation, ask questions about Medicare coverage and recovery, and receive a clear written quote before choosing a lens. Call (973) 877-5534 to schedule together.',
    },
  ],
  bookingHeadline: 'Book My Newark Evaluation',
  bookingUrgencyTitle: 'Newark 1-on-1 Surgeon Exam',
  bookingUrgencyText:
    'See Matthew Marano Jr., MD or Sherief Raouf, MD at 306 Martin L. King Blvd. Written Medicare benefit breakdown provided upfront with $0 extra LENSAR ALLY® laser & Toric upgrade fees on premium IOLs (0% APR financing ~$171/mo per eye).',
};
