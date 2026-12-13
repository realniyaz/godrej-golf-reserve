// app/data/projectConfig.ts

export type TypologyGroup = "1 BHK" | "2 BHK" | "3 BHK";

export interface UnitConfig {
  id: string;
  group: TypologyGroup;
  name: string;
  sizeSqFt: string;
  price: string;
  tag: string;
  specs: string[];
  planImage: string;
}

export interface AmenityItem {
  id: string;
  title: string;
  category: "Golf & Outdoors" | "Club & Leisure" | "Wellness" | "Sports";
  subtitle: string;
  image: string;
}

export interface LocationItem {
  landmark: string;
  time: string;
  category: "Connectivity" | "Education" | "Healthcare" | "Business & Retail";
}

/* ============================================================================
   UNSLOP ARCHITECTURAL MOTION PRESETS (Enter Reveal + Smooth Scroll/Tab Exit)
   ============================================================================ */
export const MOTION_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const SECTION_REVEAL = {
  hidden: { opacity: 0, y: 28, scale: 0.99 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.65, ease: MOTION_EASE },
  },
  exit: {
    opacity: 0,
    y: -18,
    scale: 0.99,
    transition: { duration: 0.35, ease: MOTION_EASE },
  },
};

export const STAGGER_CONTAINER = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.08,
      delayChildren: 0.05,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.04,
      staggerDirection: -1,
    },
  },
};

export const ITEM_REVEAL = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: MOTION_EASE },
  },
  exit: {
    opacity: 0,
    y: -12,
    transition: { duration: 0.25, ease: MOTION_EASE },
  },
};

export const TAB_PANEL_TRANSITION = {
  initial: { opacity: 0, y: 14, filter: "blur(3px)" },
  animate: {
    opacity: 1,
    y: 0,
    filter: "blur(0px)",
    transition: { duration: 0.38, ease: MOTION_EASE },
  },
  exit: {
    opacity: 0,
    y: -14,
    filter: "blur(3px)",
    transition: { duration: 0.22, ease: MOTION_EASE },
  },
};

/* ============================================================================
   PROJECT DATA CONFIGURATION
   ============================================================================ */
export const PROJECT_CONFIG = {
  project: {
    name: "Godrej Golf Reserve",
    subBrand: "Godrej Global Business City",
    tagline: "Your World. Your Move.",
    subTagline: "1, 2 & 3 BHK Residences Anchored by a 9-Hole Golf Course",
    developer: "Godrej Properties Limited",
    locationShort: "Sector DMIC-1, Greater Noida",
    address:
      "Plot No. RE-3, Sector DMIC-1, DMIC IITGNL Township Corridor, Ghodi Bachheda, Greater Noida, UP 201310",
    landParcel: "23.2 Acres (91,135 Sq. M.)",
    golfCourse: "9-Hole Signature Golf Course",
    startingPrice: "₹1.35 Cr* Onwards",
    possession: "September 2031",
    reraNumber: "UPRERAPRJ800585/12/2026",
    reraDate: "10/12/2026",
    reraUrl: "https://www.up-rera.in",
    logoPath: "/images/logo.png",
    thankYouRoute: "/thank-you",
  },

  contact: {
    phoneDisplay: "+91 99103 74156", // Replace with your active desk number
    phoneHref: "tel:+919910374156",
    whatsappNumber: "917042080055",
    whatsappHref:
      "https://wa.me/917042080055?text=Hi%2C%20I%20am%20interested%20in%20Godrej%20Golf%20Reserve%2C%20Greater%20Noida.%20Please%20share%20the%20official%20cost%20sheet%2C%20brochure%2C%20and%20floor%20plans.",
    leadApiEndpoint: "/api/lead",
  },

  navLinks: [
    { label: "Overview", href: "#overview" },
    { label: "Highlights", href: "#highlights" },
    { label: "Pricing", href: "#pricing" },
    { label: "Floor Plans", href: "#floorplans" },
    { label: "Amenities", href: "#amenities" },
    { label: "Location", href: "#location" },
  ],

  hero: {
    eyebrow: "Sector DMIC-1 • Greater Noida",
    headline: "Your World.",
    headlineAccent: "Your Move.",
    description:
      "A 23.2-acre integrated residential enclave shaped around a 9-hole golf course—where expansive fairways meet contemporary architectural living.",
    banners: [
      "/images/banner1.png",
      "/images/banner2.png",
      "/images/banner3.png",
    ],
    quickMetrics: [
      { label: "Land Parcel", value: "23.2 Acres" },
      { label: "Centerpiece", value: "9-Hole Golf Course" },
      { label: "Residences", value: "1, 2 & 3 BHK" },
      { label: "Possession", value: "Sept 2031" },
    ],
  },

  overview: {
    eyebrow: "Golf-Centric Living",
    title: "A Life That Finds Its Rhythm On & Off The Course",
    paragraphs: [
      "Set amidst expansive greens and open landscapes in the high-growth Delhi-Mumbai Industrial Corridor (DMIC), Godrej Golf Reserve brings the timeless calm of golf-course living to Greater Noida.",
      "At its heart, a thoughtfully designed 9-hole golf course invites you to embrace the outdoors, unwind across landscaped fairways, and experience a connected township engineered for long-term value.",
    ],
    stats: [
      { value: "91,135", unit: "Sq. M.", label: "Integrated Township" },
      { value: "9-Hole", unit: "Course", label: "Signature Golf Greens" },
      { value: "2031", unit: "Sept", label: "RERA Possession" },
      { value: "5-Tier", unit: "AI", label: "Smart Security System" },
    ],
  },

  highlights: [
    {
      index: "01",
      title: "23.2-Acre Integrated Township",
      detail:
        "Master-planned across 91,135 sq. m. inside the DMIC IITGNL Township Corridor, Greater Noida.",
    },
    {
      index: "02",
      title: "9-Hole Golf Course Centerpiece",
      detail:
        "Expansive fairways, landscaped greens, and scenic deck views right outside your residence.",
    },
    {
      index: "03",
      title: "Smart-Home Enabled Residences",
      detail:
        "Digital lock systems, video door phones, and AI-enabled perimeter surveillance.",
    },
    {
      index: "04",
      title: "Vaastu-Inspired Spatial Layouts",
      detail:
        "Cross-ventilated 1, 2 & 3 BHK residences with generous balconies and sunlit living zones.",
    },
    {
      index: "05",
      title: "Elevated Infinity-Edge Pool & Clubhouse",
      detail:
        "Resort-style leisure anchored by a Royal Restaurant, Mini Theatre, Spa & Business Centres.",
    },
    {
      index: "06",
      title: "Sustainable Green Infrastructure",
      detail:
        "Rainwater harvesting, dedicated jogging trails, and 100% power backup for common areas.",
    },
    {
      index: "07",
      title: "Direct Expressway Connectivity",
      detail:
        "8 mins to Yamuna Expressway, 15 mins to Pari Chowk, and 20 mins to Eastern Peripheral Expressway.",
    },
    {
      index: "08",
      title: "Jewar International Airport Corridor",
      detail:
        "Strong capital appreciation backed by proximity to Noida International Airport & Knowledge Park II.",
    },
  ],

  configurations: [
    {
      id: "1bhk-grande",
      group: "1 BHK",
      name: "1 BHK Grande",
      sizeSqFt: "985 Sq. Ft.",
      price: "₹1.35 Cr* Onwards",
      tag: "Signature Entry",
      specs: ["Spacious Living & Dining", "Wide View Balcony", "Smart Digital Lock"],
      planImage: "/plans/1bhk-grande.jpg",
    },
    {
      id: "1bhk-luxe",
      group: "1 BHK",
      name: "1 BHK Luxe",
      sizeSqFt: "1,050 Sq. Ft.",
      price: "On Request",
      tag: "Extended Layout",
      specs: ["Expanded Lounge Area", "Modular Kitchen Deck", "Vaastu Compliant"],
      planImage: "/plans/1bhk-luxe.jpg",
    },
    {
      id: "2bhk-grande",
      group: "2 BHK",
      name: "2 BHK Grande",
      sizeSqFt: "1,320 Sq. Ft.",
      price: "On Request",
      tag: "Most Preferred",
      specs: ["2 Bedrooms + 2 Baths", "Golf-Facing Deck Option", "Dedicated Utility Zone"],
      planImage: "/plans/2bhk-grande.jpg",
    },
    {
      id: "2bhk-study",
      group: "2 BHK",
      name: "2 BHK + Study Luxe",
      sizeSqFt: "1,540 Sq. Ft.",
      price: "On Request",
      tag: "Work-From-Home Suite",
      specs: ["Flexible Study / Office", "Wide Sundeck Balcony", "Cross-Ventilated Corner"],
      planImage: "/plans/2bhk-study.jpg",
    },
    {
      id: "3bhk-grande",
      group: "3 BHK",
      name: "3 BHK Grande",
      sizeSqFt: "1,690 – 1,890 Sq. Ft.",
      price: "On Request",
      tag: "Family Residence",
      specs: ["3 Spacious Bedrooms", "Grand Living & Dining", "Multiple Scenic Balconies"],
      planImage: "/plans/3bhk-grande.jpg",
    },
    {
      id: "3bhk-study-utility",
      group: "3 BHK",
      name: "3 BHK + Study / Utility",
      sizeSqFt: "2,300 – 2,500 Sq. Ft.",
      price: "On Request",
      tag: "Flagship Golf Edition",
      specs: ["Study + Utility Suite", "Panoramic Fairway Views", "Priority Tower Placement"],
      planImage: "/plans/3bhk-study.jpg",
    },
  ] as UnitConfig[],

  amenities: [
    {
      id: "golf-course",
      title: "9-Hole Golf Course",
      category: "Golf & Outdoors",
      subtitle: "Manicured fairways & putting greens at the heart of the enclave",
      image: "/amenities/a1.jpg",
    },
    {
      id: "infinity-pool",
      title: "Elevated Infinity-Edge Pool",
      category: "Wellness",
      subtitle: "Resort-style deck overlooking landscaped township greens",
      image: "/amenities/a2.jpg",
    },
    {
      id: "lotus-pond",
      title: "Lotus Pond & Stepped Seating",
      category: "Golf & Outdoors",
      subtitle: "Tranquil water court designed for evening reflection",
      image: "/amenities/a3.jpg",
    },
    {
      id: "royal-restaurant",
      title: "Royal Restaurant & Lounge",
      category: "Club & Leisure",
      subtitle: "Fine-dining clubhouse hospitality for residents and guests",
      image: "/amenities/a4.jpg",
    },
    {
      id: "business-centre",
      title: "Executive Business Centres",
      category: "Club & Leisure",
      subtitle: "Private meeting pods and co-working lounges",
      image: "/amenities/a5.jpg",
    },
    {
      id: "spa-sauna",
      title: "Spa, Salon, Steam & Sauna",
      category: "Wellness",
      subtitle: "Holistic recovery suites inside the main clubhouse",
      image: "/amenities/a6.jpg",
    },
    {
      id: "mini-theatre",
      title: "Private Mini Theatre",
      category: "Club & Leisure",
      subtitle: "Acoustic screening room for family cinema nights",
      image: "/amenities/a7.jpg",
    },
    {
      id: "badminton-gym",
      title: "Modern Gym & Badminton Court",
      category: "Sports",
      subtitle: "Pro-grade fitness floor, indoor games & yoga deck",
      image: "/amenities/a8.jpg",
    },
  ] as AmenityItem[],

  locationBenefits: [
    { landmark: "Yamuna Expressway", time: "8 Mins", category: "Connectivity" },
    { landmark: "Boraki Railway Station", time: "12 Mins", category: "Connectivity" },
    { landmark: "Pari Chowk", time: "15 Mins", category: "Connectivity" },
    { landmark: "Eastern Peripheral Expressway", time: "20 Mins", category: "Connectivity" },
    { landmark: "Noida International Airport (Jewar)", time: "50 Mins", category: "Connectivity" },
    { landmark: "DPS Greater Noida", time: "15 Mins", category: "Education" },
    { landmark: "Cambridge School Greater Noida", time: "18 Mins", category: "Education" },
    { landmark: "Galgotias & Gautam Buddha University", time: "18–20 Mins", category: "Education" },
    { landmark: "Kailash Hospital Greater Noida", time: "20 Mins", category: "Healthcare" },
    { landmark: "Felix & Yatharth Hospital", time: "25–28 Mins", category: "Healthcare" },
    { landmark: "Knowledge Park II", time: "20 Mins", category: "Business & Retail" },
    { landmark: "Grand Venice Mall & Ansal Plaza", time: "18–20 Mins", category: "Business & Retail" },
  ] as LocationItem[],

  legal: {
    reraLine:
      "Registered under UP RERA. Registration No.: UPRERAPRJ800585/12/2026 dated 10/12/2026 (https://www.up-rera.in).",
    disclaimer:
      "Godrej Golf Reserve is being developed by Godrej Properties Limited on Plot No. RE-3, Sector DMIC-1, Greater Noida (91,135 sq. m., leasehold from DMIC IITGNL). Building Plan No. DMIC IITGNL/2026-27/Plng/BP(S)/GH/RE-3/528 dated 23/10/2026. GST, AMC, IFMS & other charges additional. This website is for informational and illustrative purposes only and does not constitute a legal offering.",
  },
};