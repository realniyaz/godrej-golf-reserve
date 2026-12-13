"use client";

import React, { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  X,
  Loader2,
  ShieldCheck,
  Maximize2,
} from "lucide-react";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

const BEST_HIGHLIGHTS = [
  {
    number: "01",
    title: "23.2-Acre Integrated Township",
    detail:
      "Grand gated entrance surrounded by expansive landscaped green zones and open fairways.",
  },
  {
    number: "02",
    title: "High-Growth DMIC Corridor",
    detail:
      "Prime Sector DMIC-1 location with strong appreciation potential from expressway & airport connectivity.",
  },
  {
    number: "03",
    title: "Vaastu-Inspired 1, 2 & 3 BHK Homes",
    detail:
      "Contemporary architecture featuring spacious scenic balconies and sunlit, cross-ventilated layouts.",
  },
  {
    number: "04",
    title: "Smart-Home & AI Security",
    detail:
      "Digital lock systems, video door phones, and 24×7 AI-enabled perimeter surveillance.",
  },
  {
    number: "05",
    title: "Resort Clubhouse & Entertainment",
    detail:
      "Resort-style swimming pool, modern gym, mini theatre, indoor games lounge, and party hall.",
  },
  {
    number: "06",
    title: "All-Age Wellness & Outdoors",
    detail:
      "Dedicated jogging tracks, yoga & meditation lawn, kids' activity zone, and senior citizen deck.",
  },
  {
    number: "07",
    title: "Sustainable Infrastructure",
    detail:
      "Rainwater harvesting, eco-conscious landscaping, and 100% power backup for common areas.",
  },
];

const LEFT_FLOW_IMAGES = [
  {
    src: "/images/banner1.png",
    alt: "Godrej Golf Reserve — 23.2-Acre Township Elevation",
    caption: "23.2-Acre Gated Township",
  },
  {
    src: "/images/banner3.png",
    alt: "Godrej Golf Reserve — Clubhouse Lounge",
    caption: "Signature Clubhouse Lounge",
  },
];

const RIGHT_FLOW_IMAGES = [
  {
    src: "/images/banner2.png",
    alt: "Godrej Golf Reserve — 9-Hole Golf Course Fairway",
    caption: "9-Hole Golf Fairways",
  },
  {
    src: "/images/banner4.webp",
    alt: "Godrej Golf Reserve — Resort Poolside Deck",
    caption: "Resort-Style Pool & Deck",
  },
];

const REVEAL_VIEWPORT = { once: false, amount: 0.12 } as const;

export default function Highlights() {
  const router = useRouter();
  const sectionRef = useRef<HTMLElement>(null);

  const [lightboxImage, setLightboxImage] = useState<{
    src: string;
    alt: string;
  } | null>(null);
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

  // Scroll-linked physics for Left & Right flowing images
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 110,
    damping: 24,
    mass: 0.5,
  });

  // Left column flows smoothly downward & slightly inward
  const leftFlowY = useTransform(smoothScroll, [0, 1], [-48, 72]);
  const leftFlowX = useTransform(smoothScroll, [0, 0.5, 1], [-14, 0, -8]);

  // Right column flows downward at an offset cadence for architectural depth
  const rightFlowY = useTransform(smoothScroll, [0, 1], [-72, 56]);
  const rightFlowX = useTransform(smoothScroll, [0, 0.5, 1], [14, 0, 8]);

  const scrollToAmenities = () => {
    document
      .getElementById("amenities")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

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
          source: "Highlights Section — Site Visit Request",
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
        ref={sectionRef}
        id="highlights"
        className="relative w-full bg-surface py-16 sm:py-20 lg:py-24 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* =================================================================
              1. CENTERED SECTION HEADER
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.55, ease: MOTION_EASE }}
            className="text-center max-w-2xl mx-auto mb-12 lg:mb-16 space-y-2.5"
          >
            <div className="inline-flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              <span className="w-6 h-[1.5px] bg-gold" />
              <span>Project Highlights</span>
              <span className="w-6 h-[1.5px] bg-gold" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-onyx leading-tight tracking-tight">
              7 Reasons to Choose Godrej Golf Reserve
            </h2>
          </motion.div>

          {/* =================================================================
              2. DESKTOP 3-COLUMN STAGE:
                 LEFT FLOWING IMAGES | CENTER 01-07 LIST | RIGHT FLOWING IMAGES
             ================================================================= */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 xl:gap-10 items-start">
            {/* LEFT FLOWING IMAGES (Desktop Only) */}
            <motion.div
              style={{ y: leftFlowY, x: leftFlowX }}
              className="hidden lg:flex lg:col-span-3 flex-col gap-7 pt-4 will-change-transform"
            >
              {LEFT_FLOW_IMAGES.map((img) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setLightboxImage({ src: img.src, alt: img.alt })}
                  className="group text-left bg-canvas p-2 border border-hairline rounded-md shadow-xs hover:border-gold transition-colors duration-300 cursor-zoom-in focus:outline-none"
                >
                  <div className="relative w-full aspect-[4/5] overflow-hidden rounded-[4px] bg-surface-muted">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="24vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-surface/90 text-onyx flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <span className="mt-2.5 block px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate group-hover:text-gold-dark transition-colors">
                    {img.caption}
                  </span>
                </button>
              ))}
            </motion.div>

            {/* CENTER COLUMN: 01–07 ARCHITECTURAL LIST + ACTION BUTTONS */}
            <div className="lg:col-span-6 w-full max-w-2xl mx-auto">
              <div className="bg-canvas border border-hairline rounded-md divide-y divide-hairline overflow-hidden shadow-2xs">
                {BEST_HIGHLIGHTS.map((item, idx) => (
                  <motion.div
                    key={item.number}
                    initial={{ opacity: 0, y: 16 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={REVEAL_VIEWPORT}
                    transition={{
                      duration: 0.45,
                      delay: idx * 0.05,
                      ease: MOTION_EASE,
                    }}
                    className="group relative flex items-start gap-4 sm:gap-5 px-4 sm:px-6 py-4 sm:py-5 bg-surface hover:bg-canvas/70 transition-colors duration-300"
                  >
                    {/* Left Gold Accent Bar on Hover */}
                    <span className="absolute left-0 top-0 bottom-0 w-[3px] bg-gold scale-y-0 group-hover:scale-y-100 origin-top transition-transform duration-300" />

                    {/* Sequential Index */}
                    <span className="font-serif text-xl sm:text-2xl font-semibold text-gold tabular-nums leading-none pt-0.5 shrink-0 w-7">
                      {item.number}
                    </span>

                    {/* Title & Concise 1-Line Detail */}
                    <div className="min-w-0 flex-1 transition-transform duration-300 group-hover:translate-x-1">
                      <h3 className="font-serif text-lg sm:text-xl font-semibold text-onyx leading-snug">
                        {item.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-slate">
                        {item.detail}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* MOBILE & TABLET FLOWING 2x2 IMAGE GRID (Drifts In Left & Right) */}
              <div className="grid grid-cols-2 gap-3 sm:gap-4 mt-8 lg:hidden">
                {[...LEFT_FLOW_IMAGES, ...RIGHT_FLOW_IMAGES].map((img, idx) => {
                  const isLeft = idx % 2 === 0;
                  return (
                    <motion.button
                      key={img.src}
                      type="button"
                      initial={{ opacity: 0, x: isLeft ? -18 : 18, y: 12 }}
                      whileInView={{ opacity: 1, x: 0, y: 0 }}
                      viewport={REVEAL_VIEWPORT}
                      transition={{
                        duration: 0.5,
                        delay: idx * 0.06,
                        ease: MOTION_EASE,
                      }}
                      onClick={() =>
                        setLightboxImage({ src: img.src, alt: img.alt })
                      }
                      className="group text-left bg-canvas p-1.5 border border-hairline rounded-md focus:outline-none"
                    >
                      <div className="relative w-full aspect-[4/3] overflow-hidden rounded-[4px]">
                        <Image
                          src={img.src}
                          alt={img.alt}
                          fill
                          sizes="50vw"
                          className="object-cover object-center"
                        />
                      </div>
                      <span className="mt-1.5 block text-center text-[10px] font-semibold uppercase tracking-[0.12em] text-slate truncate px-1">
                        {img.caption}
                      </span>
                    </motion.button>
                  );
                })}
              </div>

              {/* BOTTOM ACTION BAR (Zero Black Buttons, Single-Line) */}
              <motion.div
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.5, delay: 0.1, ease: MOTION_EASE }}
                className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3"
              >
                <button
                  type="button"
                  onClick={() => setVisitModalOpen(true)}
                  className="group flex-1 sm:flex-none bg-leaf hover:bg-leaf-dark text-white text-[11px] font-semibold uppercase tracking-[0.16em] px-6 py-3.5 rounded-md transition-colors duration-300 flex items-center justify-center gap-2 whitespace-nowrap shadow-xs cursor-pointer"
                >
                  <span>Schedule Site Visit</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={scrollToAmenities}
                  className="group flex-1 sm:flex-none border border-gold bg-surface hover:bg-gold text-gold-dark hover:text-white text-[11px] font-semibold uppercase tracking-[0.16em] px-6 py-3.5 rounded-md transition-colors duration-300 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>Explore Amenities</span>
                  <ArrowDown className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5" />
                </button>
              </motion.div>
            </div>

            {/* RIGHT FLOWING IMAGES (Desktop Only) */}
            <motion.div
              style={{ y: rightFlowY, x: rightFlowX }}
              className="hidden lg:flex lg:col-span-3 flex-col gap-7 pt-14 will-change-transform"
            >
              {RIGHT_FLOW_IMAGES.map((img) => (
                <button
                  key={img.src}
                  type="button"
                  onClick={() => setLightboxImage({ src: img.src, alt: img.alt })}
                  className="group text-left bg-canvas p-2 border border-hairline rounded-md shadow-xs hover:border-gold transition-colors duration-300 cursor-zoom-in focus:outline-none"
                >
                  <div className="relative w-full aspect-[4/5] overflow-hidden rounded-[4px] bg-surface-muted">
                    <Image
                      src={img.src}
                      alt={img.alt}
                      fill
                      sizes="24vw"
                      className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <span className="absolute top-2.5 right-2.5 w-7 h-7 rounded-full bg-surface/90 text-onyx flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                      <Maximize2 className="w-3.5 h-3.5" />
                    </span>
                  </div>
                  <span className="mt-2.5 block px-1 text-[11px] font-semibold uppercase tracking-[0.14em] text-slate group-hover:text-gold-dark transition-colors">
                    {img.caption}
                  </span>
                </button>
              ))}
            </motion.div>
          </div>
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
          LIGHTBOX MODAL
         ===================================================================== */}
      <AnimatePresence>
        {lightboxImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            onClick={() => setLightboxImage(null)}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-4xl aspect-[16/10] bg-surface p-2 rounded-md shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxImage(null)}
                aria-label="Close preview"
                className="absolute -top-3.5 -right-3.5 z-10 w-9 h-9 rounded-full bg-surface border border-hairline text-onyx hover:bg-gold hover:text-white hover:border-gold flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="relative w-full h-full overflow-hidden rounded-[4px]">
                <Image
                  src={lightboxImage.src}
                  alt={lightboxImage.alt}
                  fill
                  sizes="100vw"
                  className="object-cover"
                />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* =====================================================================
          SCHEDULE SITE VISIT MODAL (Unchecked Consent Checkbox)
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
                    Private Guided Tour
                  </span>
                  <h3 className="mt-0.5 font-serif text-2xl font-semibold text-onyx">
                    Schedule a Site Visit
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="hl-name"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="hl-name"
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
                    htmlFor="hl-email"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="hl-email"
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
                    htmlFor="hl-phone"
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
                      id="hl-phone"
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
                  htmlFor="hl-consent"
                  className="flex items-start gap-2.5 pt-1 cursor-pointer select-none"
                >
                  <input
                    id="hl-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-0.5 h-3.5 w-3.5 rounded-[3px] border-hairline accent-leaf cursor-pointer shrink-0"
                  />
                  <span className="text-[11px] leading-snug text-slate">
                    I agree to share my contact details to schedule a visit and
                    receive details for {PROJECT_CONFIG.project.name}.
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