export const SITE_CONFIG = {
  name: "Perspective Health Iowa",
  tagline: "Experience Healthcare From A New Perspective",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://perspectivehealthiowa.com",
  phone: "(515) 724-0377",
  phoneRaw: "15157240377",
  fax: "515-724-7018",
  email: "info@perspectivehealthiowa.com",
  address: {
    street: "8860 Northpark Dr., Suite 200",
    city: "Urbandale",
    state: "IA",
    zip: "50131",
    full: "8860 Northpark Dr., Suite 200, Urbandale, IA 50131",
  },
  hours: {
    monday: "8:00 AM – 5:00 PM",
    tuesday: "8:00 AM – 5:00 PM",
    wednesday: "8:00 AM – 12:00 PM",
    thursday: "8:00 AM – 5:00 PM",
    friday: "8:00 AM – 5:00 PM",
    saturday: "Closed",
    sunday: "Closed",
  },
  hocattBookingUrl:
    "https://book.squareup.com/appointments/fa4963azbg6vtb/location/LB3A4EPZZ23CA/services",
  thinnrBookingUrl:
    "https://book.squareup.com/appointments/fa4963azbg6vtb/location/LB3A4EPZZ23CA/services",
  // Square checkout links for prepaid session packages (from Jess, 2026-09-21)
  hocattPackages: [
    {
      name: "HOCATT 12 Session Package",
      sessions: 12,
      total: 1500,
      perSession: 125,
      bestValue: true,
      url: "https://square.link/u/ZILbPSkE",
    },
    {
      name: "HOCATT 6 Session Package",
      sessions: 6,
      total: 800,
      perSession: 133,
      bestValue: false,
      url: "https://square.link/u/NUIyVjnX",
    },
  ],
  // HOCATT monthly membership (from Jess's flyer, 2026-10-16). signupUrl is the
  // Square subscription checkout ($395 billed monthly), added 2026-11-20.
  // Set it to null to fall back to "Call to Join".
  hocattMonthlyPlan: {
    price: 395,
    sessions: 4,
    signupUrl: "https://square.link/u/ZU6Bpuin" as string | null,
  },
  hugoPackages: [
    {
      name: "HUGO PEMF 12 Session Package",
      sessions: 12,
      total: 800,
      perSession: 67,
      bestValue: true,
      url: "https://square.link/u/y0QySsYq",
    },
    {
      name: "HUGO PEMF 6 Session Package",
      sessions: 6,
      total: 426,
      perSession: 71,
      bestValue: false,
      url: "https://square.link/u/nVZhi4EJ",
    },
  ],
  social: {
    facebook: "https://www.facebook.com/profile.php?id=61566951063111",
    instagram: "https://www.instagram.com/perspective_health_iowa/",
    google:
      "https://www.google.com/maps/search/?api=1&query=Perspective+Health+Iowa+8860+Northpark+Dr+Urbandale+IA+50131",
  },
  googleReviews: {
    rating: 5.0,
    count: 62,
  },
};

export const SERVICES = [
  {
    slug: "comprehensive-primary-care",
    name: "Comprehensive Primary Care",
    shortName: "Primary Care",
    description:
      "Whole-person primary care that goes beyond symptom management to address root causes and support your long-term wellbeing.",
    image: "/images/service-primary-care.jpg",
    imageAlt: "Comprehensive primary care consultation in Iowa",
  },
  {
    slug: "hormone-health",
    name: "Hormone Health",
    shortName: "Hormone Health",
    description:
      "Personalized hormone evaluation and optimization for men and women experiencing hormonal imbalances affecting quality of life.",
    image: "/images/service-hormone-health.jpg",
    imageAlt: "Hormone health consultation in Iowa",
  },
  {
    slug: "integrative-functional-medicine",
    name: "Integrative and Functional Medicine",
    shortName: "Functional Medicine",
    description:
      "Evidence-based integrative approaches that look at the body as an interconnected system to find and address root causes of illness.",
    image: "/images/service-integrative-medicine.jpg",
    imageAlt: "Integrative and functional medicine in Iowa",
  },
  {
    slug: "digestive-metabolic-health",
    name: "Digestive & Metabolic Health",
    shortName: "Digestive Health",
    description:
      "Comprehensive assessment and support for digestive disorders, gut health optimization, and metabolic conditions.",
    image: "/images/service-digestive-metabolic.jpg",
    imageAlt: "Digestive and metabolic health services in Iowa",
  },
  {
    slug: "supplementary-services",
    name: "Supplementary Services",
    shortName: "Supplementary",
    description:
      "Targeted therapeutic services including IV therapy, nutrition counseling, and wellness support to complement your care plan.",
    image: "/images/service-supplementary.jpg",
    imageAlt: "Supplementary health services in Iowa",
  },
  {
    slug: "hocatt",
    name: "HOCATT Ozone Sauna",
    shortName: "HOCATT",
    description:
      "Advanced ozone therapy sauna that delivers up to 10 therapeutic modalities in a single 30-minute session - supporting detoxification, circulation, immune function, and whole-body recovery.",
    image: "/images/service-hocatt.jpg",
    imageAlt: "HOCATT ozone sauna therapy at Perspective Health Iowa",
  },
  {
    slug: "thinnr",
    name: "THINNR Weight Loss Program",
    shortName: "THINNR",
    description:
      "A medically-supervised, all-natural weight loss program combining a homeopathic protocol with a personalized nutrition strategy - a thoughtful alternative to GLP-1 medications.",
    image: "/images/service-thinnr.jpg",
    imageAlt: "THINNR medically-supervised weight loss program at Perspective Health Iowa",
  },
  {
    slug: "peptide-therapy",
    name: "Peptide Therapy",
    shortName: "Peptides",
    description:
      "Provider-guided peptide therapy built around your health history, labs, and goals. Personalized care, not a one-size-fits-all product.",
    image: "/images/service-peptide-therapy.jpg",
    imageAlt: "Fit, healthy couple outdoors - peptide therapy at Perspective Health Iowa",
  },
];

// Where each service photo is anchored when a banner or card crops it, so
// faces stay in frame. Services not listed here crop from the center.
export const SERVICE_IMAGE_POSITION: Record<string, string> = {
  "comprehensive-primary-care": "50% 0%",
  "integrative-functional-medicine": "50% 0%",
  "hormone-health": "50% 0%",
  thinnr: "50% 10%",
  "supplementary-services": "50% 0%",
};

export const PROVIDERS = [
  {
    id: "audrey-gries",
    name: "Audrey Gries",
    credentials: "PA-C",
    // Wording supplied by the clinic, 2026-11-13. Do not edit without asking them.
    title: "Primary Care Provider & Medical Director",
    bio: "Audrey brings a strong background in primary care to Perspective Health Iowa. As Medical Director, she makes sure every patient gets care that is thorough, safe, and grounded in sound medical practice.\n\nWhat sets Audrey apart is her attention to detail. She will make sure you have awareness of how different body systems connect, and she takes the time to look closely at the full picture of your health. Integrative care can feel new or overwhelming, so Audrey walks alongside her patients through it. She helps you understand your options and connects conventional and integrative medicine into one plan that makes sense for you.",
    image: "/images/audrey-gries.jpg",
    imageAlt: "Audrey Gries, PA-C - Primary Care Provider and Medical Director at Perspective Health Iowa",
    specialty: "",
  },
  {
    id: "stephanie-erdmann",
    name: "Stephanie Erdmann",
    credentials: "DNP",
    // Wording supplied by the clinic, 2026-11-16. Do not edit without asking them.
    title: "Hormone Replacement & Thyroid Care",
    bio: "Stephanie focuses on hormone replacement therapy and thyroid health for both women and men. She helps patients navigate hormonal changes throughout life, including perimenopause, menopause and andropause, as well as concerns related to energy, mood, metabolism, sexual health and overall well-being.\n\nStephanie believes informed patients are better equipped to make confident decisions about their health. She takes the time to explain your lab results, what they mean and the evidence behind your treatment options in clear, easy-to-understand terms. Together, you'll create a personalized plan that reflects your symptoms, health goals and stage of life.",
    image: "/images/stephanie-erdmann.jpg",
    imageAlt: "Stephanie Erdmann, DNP - Hormone Replacement and Thyroid Care at Perspective Health Iowa",
    specialty: "",
  },
  {
    id: "tara-sayer",
    name: "Tara Sayer",
    credentials: "RN, BSN, MSCN, CNSC",
    title: "Integrative And Functional Medicine Practitioner",
    bio: "Tara combines her extensive nursing background with specialized training in functional medicine and clinical nutrition. She focuses on digestive health, metabolic wellness, and the intricate relationship between nutrition and overall health outcomes.",
    image: "/images/tara-sayer.jpg",
    imageAlt: "Tara Sayer, RN, BSN, MSCN, CNSC - Functional Medicine Practitioner at Perspective Health Iowa",
    specialty: "Digestive Health & Clinical Nutrition",
  },
  {
    id: "stacey-darnold",
    name: "Stacey Darnold",
    credentials: "FNP-C",
    title: "Family Nurse Practitioner",
    // Wording supplied by the clinic, 2026-11-16. Do not edit without asking them.
    bio: "Stacey is a board-certified Family Nurse Practitioner with more than two decades of healthcare experience. She believes in meeting patients where they are, taking the time to understand their individual needs, goals and concerns, then working together toward optimal health and well-being.\n\nStacey provides compassionate, personalized care for chronic conditions, preventive wellness and overall health. Her clinical expertise includes hormone and peptide management, trigger point and joint injections and therapeutic and cosmetic Botox.",
    image: "/images/stacey-darnold.jpg",
    imageAlt: "Stacey Darnold, FNP-C - Family Nurse Practitioner at Perspective Health Iowa",
    specialty: "Hormone, Peptide & Injection Therapies",
  },
];

export const INSURANCE_PARTNERS = [
  {
    name: "Wellmark BlueCross BlueShield",
    logo: "/images/insurance-wellmark.webp",
  },
  {
    name: "Optum / UnitedHealthcare",
    logo: "/images/insurance-optum.webp",
  },
  {
    name: "Midlands Choice",
    logo: "/images/insurance-midlandschoice.jpeg",
  },
  {
    name: "Medicare",
    logo: "/images/insurance-medicare.png",
  },
  {
    name: "Aetna",
    logo: "/images/insurance-aetna.webp",
  },
  {
    name: "Cigna",
    logo: "/images/insurance-cigna.png",
  },
  {
    name: "Humana",
    logo: "/images/insurance-humana.svg",
  },
];

export const NAVIGATION_LINKS = [
  { label: "Home", href: "/" },
  {
    label: "Our Services",
    href: "/services",
    children: SERVICES.map((s) => ({
      label: s.name,
      href: `/services/${s.slug}`,
    })),
  },
  { label: "Our Team", href: "/about" },
  {
    label: "For Our Patients",
    href: "/for-patients",
    children: [
      { label: "New Patients", href: "/for-patients/new-patients" },
      { label: "Fullscript Supplements", href: "/for-patients/fullscript" },
      { label: "Elation Passport Portal", href: "https://app.elationpassport.com/passport/login/" },
    ],
  },
  { label: "Insurance", href: "/insurance" },
  { label: "Blog", href: "/blog" },
  { label: "Contact Us", href: "/contact#contact-form" },
];
