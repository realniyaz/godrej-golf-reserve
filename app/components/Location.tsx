"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  MapPin,
  Navigation,
  Clock,
  ExternalLink,
  ArrowRight,
  X,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

type LocationCategory =
  | "Connectivity"
  | "Education"
  | "Healthcare"
  | "Business & Retail";

interface LandmarkItem {
  name: string;
  time: string;
  category: LocationCategory;
}

const LOCATION_ADDRESS =
  "FHFJ+HP, Ghodi Bachheda, Greater Noida, Uttar Pradesh 201310";

const GOOGLE_MAPS_LINK =
  "https://www.google.com/maps/search/?api=1&query=28.473951,77.5818011";

const GOOGLE_MAPS_EMBED =
  "https://maps.google.com/maps?q=28.473951,77.5818011&z=14&output=embed";

const LANDMARKS: LandmarkItem[] = [
  // Connectivity
  { name: "Yamuna Expressway", time: "8 Mins", category: "Connectivity" },
  { name: "Boraki Railway Station", time: "12 Mins", category: "Connectivity" },
  { name: "Pari Chowk", time: "15 Mins", category: "Connectivity" },
  { name: "Dadri Railway Station", time: "18 Mins", category: "Connectivity" },
  {
    name: "Eastern Peripheral Expressway",
    time: "20 Mins",
    category: "Connectivity",
  },
  {
    name: "Noida-Greater Noida Expressway",
    time: "25 Mins",
    category: "Connectivity",
  },
  {
    name: "Noida International Airport (Jewar)",
    time: "50 Mins",
    category: "Connectivity",
  },

  // Education
  { name: "DPS Greater Noida", time: "15 Mins", category: "Education" },
  {
    name: "Cambridge School, Greater Noida",
    time: "18 Mins",
    category: "Education",
  },
  { name: "Galgotias University", time: "18 Mins", category: "Education" },
  { name: "Gautam Buddha University", time: "20 Mins", category: "Education" },
  { name: "KC International School", time: "20 Mins", category: "Education" },
  { name: "Sharda University", time: "22 Mins", category: "Education" },

  // Healthcare
  {
    name: "Kailash Hospital, Greater Noida",
    time: "20 Mins",
    category: "Healthcare",
  },
  { name: "Felix Hospital", time: "25 Mins", category: "Healthcare" },
  { name: "Yatharth Hospital", time: "28 Mins", category: "Healthcare" },

  // Business & Retail
  {
    name: "Ansal Plaza, Greater Noida",
    time: "18 Mins",
    category: "Business & Retail",
  },
  { name: "Knowledge Park II", time: "20 Mins", category: "Business & Retail" },
  { name: "Grand Venice Mall", time: "20 Mins", category: "Business & Retail" },
  {
    name: "Buddh International Circuit",
    time: "20 Mins",
    category: "Business & Retail",
  },
  { name: "I-Thum Galleria", time: "22 Mins", category: "Business & Retail" },
  {
    name: "Surajpur Industrial Area",
    time: "25 Mins",
    category: "Business & Retail",
  },
];

const CATEGORIES: LocationCategory[] = [
  "Connectivity",
  "Education",
  "Healthcare",
  "Business & Retail",
];

const REVEAL_VIEWPORT = { once: false, amount: 0.12 } as const;

export default function Location() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] =
    useState<LocationCategory>("Connectivity");
  const [visitModalOpen, setVisitModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
  });
  const [consent, setConsent] = useState(false); // Intentionally NOT pre-checked
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const activeLandmarks = LANDMARKS.filter(
    (item) => item.category === activeCategory
  );

  const handleVisitSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");

    if (!formData.name.trim() || !formData.phone.trim()) {
      setErrorMsg("Please enter your name and phone number.");
      return;
    }
    if (!consent) {
      setErrorMsg("Please check the consent box to proceed.");
      return;
    }

    setIsSubmitting(true);
    try {
      const res = await fetch(PROJECT_CONFIG.contact.leadApiEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          phone: `${formData.countryCode} ${formData.phone.trim()}`,
          consent: true,
          source: "Location Section — Site Visit & Directions",
        }),
      });

      if (res.ok) {
        setVisitModalOpen(false);
        router.push(PROJECT_CONFIG.project.thankYouRoute);
      } else {
        setErrorMsg("Unable to submit right now. Please try again.");
        setIsSubmitting(false);
      }
    } catch {
      setErrorMsg("Network error. Please try again.");
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <section
        id="location"
        className="relative w-full bg-surface py-16 sm:py-20 lg:py-24 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* =================================================================
              1. CENTERED SECTION HEADER (Reveal & Exit)
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.55, ease: MOTION_EASE }}
            className="text-center max-w-2xl mx-auto mb-10 lg:mb-14 space-y-2.5"
          >
            <div className="inline-flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              <span className="w-6 h-[1.5px] bg-gold" />
              <span>Location &amp; Connectivity</span>
              <span className="w-6 h-[1.5px] bg-gold" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-onyx leading-tight tracking-tight">
              A Well-Connected Address in Greater Noida
            </h2>

            <p className="text-xs sm:text-sm text-slate max-w-xl mx-auto">
              Positioned in the high-growth DMIC IITGNL Township Corridor with
              seamless access to expressways, universities, hospitals, and
              Noida International Airport.
            </p>
          </motion.div>

          {/* =================================================================
              2. BALANCED 6 / 6 SPLIT: MAP CARD (LEFT) + ADVANTAGES (RIGHT)
             ================================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
            {/* LEFT COLUMN (6 Cols): Live Google Map + Address Card */}
            <motion.div
              initial={{ opacity: 0, y: 24, scale: 0.98 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.65, ease: MOTION_EASE }}
              className="lg:col-span-6 flex flex-col bg-canvas border border-hairline rounded-md p-3 sm:p-4 shadow-2xs"
            >
              {/* Interactive Map Embed */}
              <div className="relative w-full aspect-[16/11] lg:aspect-auto lg:flex-1 min-h-[280px] sm:min-h-[340px] rounded-[4px] overflow-hidden border border-hairline bg-surface-muted">
                <iframe
                  title="Godrej Golf Reserve Greater Noida Location Map"
                  src={GOOGLE_MAPS_EMBED}
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-full"
                />
              </div>

              {/* Address & Direct Maps Trigger */}
              <div className="mt-4 pt-3.5 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                <div className="flex flex-col sm:flex-row items-center sm:items-start gap-2.5">
                  <span className="w-8 h-8 rounded-full bg-surface border border-gold/45 text-gold-dark flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                      Site Address
                    </span>
                    <p className="text-xs sm:text-[13px] font-medium text-onyx leading-snug mt-0.5">
                      {LOCATION_ADDRESS}
                    </p>
                  </div>
                </div>

                <a
                  href={GOOGLE_MAPS_LINK}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-1.5 px-4 py-2.5 rounded-md border border-gold bg-surface hover:bg-gold text-gold-dark hover:text-white text-[11px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap transition-colors duration-250 shrink-0"
                >
                  <span>Directions</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </motion.div>

            {/* RIGHT COLUMN (6 Cols): Categorized Location Advantages */}
            <motion.div
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.65, delay: 0.08, ease: MOTION_EASE }}
              className="lg:col-span-6 flex flex-col justify-between bg-canvas border border-hairline rounded-md p-4 sm:p-6 shadow-2xs"
            >
              <div>
                {/* Centered Filter Tabs */}
                <div className="flex justify-center lg:justify-start mb-5">
                  <div className="inline-flex flex-wrap justify-center items-center gap-1 p-1 bg-surface border border-hairline rounded-md">
                    {CATEGORIES.map((category) => {
                      const isActive = activeCategory === category;
                      return (
                        <button
                          key={category}
                          type="button"
                          onClick={() => setActiveCategory(category)}
                          className={`relative px-3 sm:px-3.5 py-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.13em] rounded-[4px] transition-colors duration-200 cursor-pointer ${
                            isActive
                              ? "text-white"
                              : "text-slate hover:text-onyx"
                          }`}
                        >
                          {isActive && (
                            <motion.span
                              layoutId="location-active-tab"
                              transition={{ duration: 0.3, ease: MOTION_EASE }}
                              className="absolute inset-0 bg-gold rounded-[4px] z-0"
                            />
                          )}
                          <span className="relative z-10">{category}</span>
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* Animated Landmarks List */}
                <div className="bg-surface border border-hairline rounded-md divide-y divide-hairline overflow-hidden">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeCategory}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.28, ease: MOTION_EASE }}
                      className="divide-y divide-hairline"
                    >
                      {activeLandmarks.map((item) => (
                        <div
                          key={item.name}
                          className="group flex items-center justify-between gap-3 px-4 sm:px-5 py-3.5 hover:bg-canvas/70 transition-colors"
                        >
                          <div className="flex items-center gap-3 min-w-0">
                            <Navigation className="w-3.5 h-3.5 text-gold shrink-0 transition-transform duration-200 group-hover:translate-x-0.5" />
                            <span className="text-xs sm:text-sm font-medium text-onyx truncate">
                              {item.name}
                            </span>
                          </div>
                          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-[4px] bg-canvas border border-hairline text-[11px] font-semibold text-gold-dark tabular-nums whitespace-nowrap shrink-0">
                            <Clock className="w-3 h-3 text-leaf" />
                            <span>{item.time}</span>
                          </span>
                        </div>
                      ))}
                    </motion.div>
                  </AnimatePresence>
                </div>

                <p className="mt-2.5 text-center lg:text-left text-[10px] text-slate/80">
                  *Approximate travel times via Google Maps under normal traffic
                  conditions.
                </p>
              </div>

              {/* Bottom CTA (Zero Black) */}
              <div className="mt-6 pt-5 border-t border-hairline flex flex-col sm:flex-row items-center justify-between gap-3 text-center sm:text-left">
                <div>
                  <span className="block font-serif text-lg font-semibold text-onyx">
                    Plan a Guided Site Tour
                  </span>
                  <span className="text-xs text-slate">
                    Experience the 9-hole golf enclave in person.
                  </span>
                </div>

                <button
                  type="button"
                  onClick={() => setVisitModalOpen(true)}
                  className="group w-full sm:w-auto bg-leaf hover:bg-leaf-dark text-white text-[11px] font-semibold uppercase tracking-[0.16em] px-6 py-3.5 rounded-md transition-colors duration-300 flex items-center justify-center gap-2 whitespace-nowrap shadow-xs cursor-pointer"
                >
                  <span>Book Site Visit</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* =====================================================================
          BOOK SITE VISIT MODAL (Unchecked Consent Checkbox)
         ===================================================================== */}
      <AnimatePresence>
        {visitModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            onClick={() => setVisitModalOpen(false)}
            className="fixed inset-0 z-[80] bg-black/60 backdrop-blur-xs flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ opacity: 0, y: 18, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.97 }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-md bg-surface border border-hairline border-t-[3px] border-t-gold rounded-md p-6 shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setVisitModalOpen(false)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-md border border-hairline text-slate hover:text-onyx hover:border-gold flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <form onSubmit={handleVisitSubmit} className="space-y-3.5">
                <div className="border-b border-hairline pb-3 pr-8">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    Site Visit &amp; Location Pin
                  </span>
                  <h3 className="mt-0.5 font-serif text-2xl font-semibold text-onyx">
                    Book a Site Visit
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="loc-name"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="loc-name"
                    type="text"
                    required
                    placeholder="Your full name"
                    value={formData.name}
                    onChange={(e) =>
                      setFormData({ ...formData, name: e.target.value })
                    }
                    className="w-full bg-canvas border border-hairline rounded-md px-3.5 py-2.5 text-sm text-onyx placeholder:text-slate/50 focus:outline-none focus:bg-surface focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="loc-email"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="loc-email"
                    type="email"
                    placeholder="name@example.com"
                    value={formData.email}
                    onChange={(e) =>
                      setFormData({ ...formData, email: e.target.value })
                    }
                    className="w-full bg-canvas border border-hairline rounded-md px-3.5 py-2.5 text-sm text-onyx placeholder:text-slate/50 focus:outline-none focus:bg-surface focus:border-gold transition-colors"
                  />
                </div>

                <div>
                  <label
                    htmlFor="loc-phone"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Phone Number *
                  </label>
                  <div className="flex">
                    <select
                      aria-label="Country Code"
                      value={formData.countryCode}
                      onChange={(e) =>
                        setFormData({
                          ...formData,
                          countryCode: e.target.value,
                        })
                      }
                      className="bg-surface-muted border border-r-0 border-hairline rounded-l-md px-2.5 py-2.5 text-xs font-semibold text-onyx focus:outline-none cursor-pointer"
                    >
                      <option value="+91">+91</option>
                      <option value="+971">+971</option>
                      <option value="+1">+1</option>
                      <option value="+44">+44</option>
                    </select>
                    <input
                      id="loc-phone"
                      type="tel"
                      required
                      placeholder="98765 43210"
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full bg-canvas border border-hairline rounded-r-md px-3.5 py-2.5 text-sm text-onyx tabular-nums placeholder:text-slate/50 focus:outline-none focus:bg-surface focus:border-gold transition-colors"
                    />
                  </div>
                </div>

                {/* Unchecked Consent Checkbox */}
                <label
                  htmlFor="loc-consent"
                  className="flex items-start gap-2.5 pt-1 cursor-pointer select-none"
                >
                  <input
                    id="loc-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-0.5 h-3.5 w-3.5 rounded-[3px] border-hairline accent-leaf cursor-pointer shrink-0"
                  />
                  <span className="text-[11px] leading-snug text-slate">
                    I agree to share my contact details to receive location
                    directions and schedule a visit for{" "}
                    {PROJECT_CONFIG.project.name}.
                  </span>
                </label>

                {errorMsg && (
                  <p className="text-xs text-magenta font-medium">{errorMsg}</p>
                )}

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="group w-full bg-leaf hover:bg-leaf-dark disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.18em] py-3.5 rounded-md transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer"
                >
                  {isSubmitting ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Submitting...</span>
                    </>
                  ) : (
                    <>
                      <span>Confirm Site Visit</span>
                      <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
                    </>
                  )}
                </button>

                <div className="flex items-center justify-center gap-1.5 pt-1 text-[10px] text-slate">
                  <ShieldCheck className="w-3.5 h-3.5 text-leaf shrink-0" />
                  <span>UP RERA: {PROJECT_CONFIG.project.reraNumber}</span>
                </div>
              </form>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}