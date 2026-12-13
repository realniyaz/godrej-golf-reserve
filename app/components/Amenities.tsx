"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

type AmenityCategory = "All" | "Wellness" | "Leisure" | "Outdoors";

interface AmenityCard {
  id: string;
  title: string;
  subtitle: string;
  category: Exclude<AmenityCategory, "All">;
  image: string;
}

const AMENITIES_LIST: AmenityCard[] = [
  {
    id: "edge-pool",
    title: "Infinity-Edge Pool",
    subtitle: "Elevated resort deck with skyline views",
    category: "Wellness",
    image: "/images/Edge-pool.jpeg",
  },
  {
    id: "royal-restaurant",
    title: "Royal Restaurant",
    subtitle: "Fine-dining clubhouse lounge",
    category: "Leisure",
    image: "/images/Royal-restaurant.jpeg",
  },
  {
    id: "business-centre",
    title: "Business Centres",
    subtitle: "Grand atrium & executive retail plaza",
    category: "Leisure",
    image: "/images/Business.jpeg",
  },
  {
    id: "gym",
    title: "Modern Gymnasium",
    subtitle: "Sunlit fitness studio overlooking greens",
    category: "Wellness",
    image: "/images/gym.jpeg",
  },
  {
    id: "garden",
    title: "Landscaped Gardens",
    subtitle: "Expansive floral avenues & lawns",
    category: "Outdoors",
    image: "/images/Garden.jpeg",
  },
  {
    id: "lotus-pond",
    title: "Lotus Pond & Seating",
    subtitle: "Tranquil water court with stepped greens",
    category: "Outdoors",
    image: "/images/Lotus-pond.jpeg",
  },
  {
    id: "open-yoga",
    title: "Yoga & Meditation Deck",
    subtitle: "Shaded open-air mindfulness pavilion",
    category: "Wellness",
    image: "/images/Open-yoga.jpeg",
  },
  {
    id: "spa",
    title: "Spa, Salon & Sauna",
    subtitle: "Holistic recovery & wellness suites",
    category: "Wellness",
    image: "/images/Spa.jpeg",
  },
];

const CATEGORIES: AmenityCategory[] = ["All", "Wellness", "Leisure", "Outdoors"];
const REVEAL_VIEWPORT = { once: false, amount: 0.12 } as const;

export default function Amenities() {
  const router = useRouter();
  const [activeCategory, setActiveCategory] = useState<AmenityCategory>("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [deckModalOpen, setDeckModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
  });
  const [consent, setConsent] = useState(false); // Intentionally NOT pre-checked
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const filteredAmenities =
    activeCategory === "All"
      ? AMENITIES_LIST
      : AMENITIES_LIST.filter((item) => item.category === activeCategory);

  const handlePrevImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex(
      (lightboxIndex - 1 + filteredAmenities.length) % filteredAmenities.length
    );
  };

  const handleNextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex === null) return;
    setLightboxIndex((lightboxIndex + 1) % filteredAmenities.length);
  };

  const handleDeckSubmit = async (e: React.FormEvent) => {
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
          source: "Amenities Section — Amenities Deck Request",
        }),
      });

      if (res.ok) {
        setDeckModalOpen(false);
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
        id="amenities"
        className="relative w-full bg-canvas py-16 sm:py-20 lg:py-24 overflow-hidden"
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
            className="text-center max-w-2xl mx-auto mb-8 space-y-2.5"
          >
            <div className="inline-flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              <span className="w-6 h-[1.5px] bg-gold" />
              <span>Curated Lifestyle</span>
              <span className="w-6 h-[1.5px] bg-gold" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-onyx leading-tight tracking-tight">
              Resort-Grade Amenities
            </h2>

            <p className="text-xs sm:text-sm text-slate">
              Thoughtfully crafted spaces for wellness, dining, business, and
              open-air leisure across 23.2 acres.
            </p>
          </motion.div>

          {/* =================================================================
              2. CENTERED CATEGORY FILTER TABS
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, delay: 0.06, ease: MOTION_EASE }}
            className="flex justify-center mb-9"
          >
            <div className="inline-flex flex-wrap justify-center items-center gap-1 p-1 bg-surface border border-hairline rounded-md shadow-2xs">
              {CATEGORIES.map((category) => {
                const isActive = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => {
                      setActiveCategory(category);
                      setLightboxIndex(null);
                    }}
                    className={`relative px-3.5 sm:px-5 py-2 text-[10px] sm:text-[11px] font-semibold uppercase tracking-[0.15em] rounded-[4px] transition-colors duration-200 cursor-pointer ${
                      isActive ? "text-white" : "text-slate hover:text-onyx"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="amenities-active-tab"
                        transition={{ duration: 0.3, ease: MOTION_EASE }}
                        className="absolute inset-0 bg-gold rounded-[4px] z-0"
                      />
                    )}
                    <span className="relative z-10">{category}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* =================================================================
              3. RESPONSIVE GALLERY GRID
                 Mobile: Compact 2-Col Centered | Desktop: 4-Col Architectural Grid
             ================================================================= */}
          <motion.div
            layout
            className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-5 lg:gap-6"
          >
            <AnimatePresence mode="popLayout">
              {filteredAmenities.map((item, idx) => (
                <motion.button
                  key={item.id}
                  layout
                  type="button"
                  initial={{ opacity: 0, y: 20, scale: 0.96 }}
                  whileInView={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.94 }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{
                    duration: 0.45,
                    delay: Math.min(idx * 0.04, 0.2),
                    ease: MOTION_EASE,
                  }}
                  onClick={() => setLightboxIndex(idx)}
                  className="group text-center bg-surface border border-hairline hover:border-gold rounded-md overflow-hidden shadow-2xs hover:shadow-md transition-all duration-300 flex flex-col cursor-zoom-in focus:outline-none"
                >
                  {/* Image Container */}
                  <div className="relative w-full aspect-[4/3] overflow-hidden bg-surface-muted">
                    <Image
                      src={item.image}
                      alt={item.title}
                      fill
                      sizes="(max-width: 640px) 50vw, (max-width: 1024px) 50vw, 25vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />

                    {/* Subtle Category Tag (Top-Left) */}
                    <span className="absolute top-2 left-2 px-2 py-0.5 rounded-[3px] bg-surface/90 backdrop-blur-xs text-[9px] font-semibold uppercase tracking-[0.14em] text-gold-dark">
                      {item.category}
                    </span>

                    {/* Hover Expand Icon */}
                    <span className="hidden sm:flex absolute bottom-2.5 right-2.5 w-7 h-7 rounded-full bg-surface/95 text-onyx group-hover:bg-gold group-hover:text-white items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-250 shadow-xs">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>

                  {/* Centered Card Caption */}
                  <div className="p-3 sm:p-4 flex-1 flex flex-col items-center justify-center">
                    <h3 className="font-serif text-base sm:text-lg font-semibold text-onyx group-hover:text-gold-dark transition-colors leading-snug">
                      {item.title}
                    </h3>
                    <p className="mt-1 text-[11px] sm:text-xs text-slate line-clamp-2 leading-relaxed">
                      {item.subtitle}
                    </p>
                  </div>
                </motion.button>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* =================================================================
              4. CENTERED CTA BUTTON (Zero Black)
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, delay: 0.1, ease: MOTION_EASE }}
            className="mt-10 sm:mt-12 text-center"
          >
            <button
              type="button"
              onClick={() => setDeckModalOpen(true)}
              className="group inline-flex items-center justify-center gap-2 bg-leaf hover:bg-leaf-dark text-white text-[11px] font-semibold uppercase tracking-[0.18em] px-7 py-3.5 rounded-md transition-colors duration-300 shadow-xs cursor-pointer"
            >
              <span>Download Amenities Brochure</span>
              <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
            </button>
          </motion.div>
        </div>

        {/* Center-Outward Gold Divider */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-16 sm:mt-20">
          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            whileInView={{ scaleX: 1, opacity: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.75, ease: MOTION_EASE }}
            className="section-divider origin-center"
          />
        </div>
      </section>

      {/* =====================================================================
          LIGHTBOX MODAL WITH NEXT / PREVIOUS NAVIGATION
         ===================================================================== */}
      <AnimatePresence>
        {lightboxIndex !== null && filteredAmenities[lightboxIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            onClick={() => setLightboxIndex(null)}
            className="fixed inset-0 z-[80] bg-black/85 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl bg-surface p-2 sm:p-3 rounded-md shadow-2xl"
            >
              {/* Close */}
              <button
                type="button"
                onClick={() => setLightboxIndex(null)}
                aria-label="Close amenity preview"
                className="absolute -top-3.5 -right-3.5 z-20 w-9 h-9 rounded-full bg-surface border border-hairline text-onyx hover:bg-gold hover:text-white hover:border-gold flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              {/* Image */}
              <div className="relative w-full aspect-[16/10] overflow-hidden rounded-[4px] bg-surface-muted">
                <Image
                  src={filteredAmenities[lightboxIndex].image}
                  alt={filteredAmenities[lightboxIndex].title}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />

                {/* Prev / Next Controls */}
                {filteredAmenities.length > 1 && (
                  <>
                    <button
                      type="button"
                      onClick={handlePrevImage}
                      aria-label="Previous amenity"
                      className="absolute left-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-surface/90 hover:bg-gold text-onyx hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                    >
                      <ChevronLeft className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleNextImage}
                      aria-label="Next amenity"
                      className="absolute right-3 top-1/2 -translate-y-1/2 w-9 h-9 rounded-full bg-surface/90 hover:bg-gold text-onyx hover:text-white flex items-center justify-center shadow-md transition-colors cursor-pointer"
                    >
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </>
                )}
              </div>

              {/* Caption Footer */}
              <div className="mt-3 px-2 flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
                <div>
                  <h3 className="font-serif text-xl font-semibold text-onyx">
                    {filteredAmenities[lightboxIndex].title}
                  </h3>
                  <p className="text-xs text-slate">
                    {filteredAmenities[lightboxIndex].subtitle}
                  </p>
                </div>
                <span className="text-[11px] font-semibold uppercase tracking-[0.16em] text-gold-dark tabular-nums">
                  {lightboxIndex + 1} / {filteredAmenities.length}
                </span>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          AMENITIES DECK MODAL (Unchecked Consent Checkbox)
         ===================================================================== */}
      <AnimatePresence>
        {deckModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            onClick={() => setDeckModalOpen(false)}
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
                onClick={() => setDeckModalOpen(false)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-md border border-hairline text-slate hover:text-onyx hover:border-gold flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <form onSubmit={handleDeckSubmit} className="space-y-3.5">
                <div className="border-b border-hairline pb-3 pr-8">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    Clubhouse &amp; Lifestyle Deck
                  </span>
                  <h3 className="mt-0.5 font-serif text-2xl font-semibold text-onyx">
                    Download Amenities Brochure
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="am-name"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="am-name"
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
                    htmlFor="am-email"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="am-email"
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
                    htmlFor="am-phone"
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
                      id="am-phone"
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
                  htmlFor="am-consent"
                  className="flex items-start gap-2.5 pt-1 cursor-pointer select-none"
                >
                  <input
                    id="am-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-0.5 h-3.5 w-3.5 rounded-[3px] border-hairline accent-leaf cursor-pointer shrink-0"
                  />
                  <span className="text-[11px] leading-snug text-slate">
                    I agree to share my contact details to receive the amenities
                    brochure and details for {PROJECT_CONFIG.project.name}.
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
                      <span>Get Amenities Deck</span>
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