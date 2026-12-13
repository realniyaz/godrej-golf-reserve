"use client";

import React, { useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  ArrowRight,
  ArrowDown,
  Maximize2,
  X,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

const OVERVIEW_STATS = [
  { label: "Township Area", value: "23.2 Acres" },
  { label: "Golf Centerpiece", value: "9-Hole Course" },
  { label: "Residences", value: "1, 2 & 3 BHK" },
  { label: "Possession", value: "Sept 2031" },
];

const REVEAL_VIEWPORT = { once: false, amount: 0.12 } as const;

export default function Overview() {
  const router = useRouter();
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [brochureModalOpen, setBrochureModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
  });
  const [consent, setConsent] = useState(false); // Intentionally NOT pre-checked
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const scrollToFloorPlans = () => {
    document
      .getElementById("floorplans")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleBrochureSubmit = async (e: React.FormEvent) => {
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
          source: "Overview Section — Brochure Download",
        }),
      });

      if (res.ok) {
        setBrochureModalOpen(false);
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
        id="overview"
        className="relative w-full bg-canvas py-14 sm:py-20 lg:py-24 overflow-hidden"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* 1. FULL-WIDTH CENTERED LOGO SHOWCASE (Desktop & Mobile) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, ease: MOTION_EASE }}
            className="flex flex-col items-center text-center gap-2.5 mb-10 lg:mb-12"
          >
            <div className="relative h-10 w-44 sm:h-12 sm:w-52">
              <Image
                src={PROJECT_CONFIG.project.logoPath}
                alt={PROJECT_CONFIG.project.name}
                fill
                className="object-contain object-center"
              />
            </div>
            <div className="h-[2px] w-16 bg-gold rounded-full" />
          </motion.div>

          {/* 2. BALANCED 6 / 6 EDITORIAL SPLIT */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            {/* LEFT COLUMN (6 Cols): Centered on Mobile | Left-Aligned on Desktop */}
            <div className="lg:col-span-6 flex flex-col items-center lg:items-start text-center lg:text-left">
              {/* Eyebrow & Headline */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.55, delay: 0.06, ease: MOTION_EASE }}
                className="space-y-2 mb-4"
              >
                <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                  Project Overview
                </span>
                <h2 className="font-serif text-3xl sm:text-4xl xl:text-[42px] font-semibold text-onyx leading-[1.14] tracking-tight">
                  Golf-Course Living, Built for Everyday Calm
                </h2>
              </motion.div>

              {/* Easy, Natural Description */}
              <motion.p
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.55, delay: 0.12, ease: MOTION_EASE }}
                className="text-sm sm:text-[15px] leading-relaxed text-slate max-w-xl mb-6"
              >
                Spread across 23.2 acres in Sector DMIC-1, Greater Noida, Godrej
                Golf Reserve brings open fairways and modern city life together.
                With a 9-hole golf course at the center, spacious 1, 2 &amp; 3
                BHK homes, and a resort-style clubhouse, it is designed for
                families who want fresh air, open views, and easy access to the
                expressway.
              </motion.p>

              {/* Symmetrical 2x2 Key Facts Grid */}
              <motion.div
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.55, delay: 0.18, ease: MOTION_EASE }}
                className="w-full max-w-xl grid grid-cols-2 border border-hairline bg-surface rounded-md divide-x divide-y divide-hairline overflow-hidden mb-6"
              >
                {OVERVIEW_STATS.map((stat) => (
                  <div
                    key={stat.label}
                    className="p-3.5 sm:p-4 text-center lg:text-left"
                  >
                    <span className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate">
                      {stat.label}
                    </span>
                    <span className="mt-1 block font-serif text-lg sm:text-xl font-semibold text-onyx tabular-nums">
                      {stat.value}
                    </span>
                  </div>
                ))}
              </motion.div>

              {/* Single-Line Action Buttons (Zero Black, Zero Wrapping) */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={REVEAL_VIEWPORT}
                transition={{ duration: 0.55, delay: 0.24, ease: MOTION_EASE }}
                className="w-full max-w-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3"
              >
                <button
                  type="button"
                  onClick={() => setBrochureModalOpen(true)}
                  className="group flex-1 sm:flex-none bg-leaf hover:bg-leaf-dark text-white text-[11px] font-semibold uppercase tracking-[0.16em] px-6 py-3.5 rounded-md transition-colors duration-300 flex items-center justify-center gap-2 whitespace-nowrap shadow-xs cursor-pointer"
                >
                  <span>Download Brochure</span>
                  <ArrowRight className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
                </button>

                <button
                  type="button"
                  onClick={scrollToFloorPlans}
                  className="group flex-1 sm:flex-none border border-gold bg-surface hover:bg-gold text-gold-dark hover:text-white text-[11px] font-semibold uppercase tracking-[0.16em] px-6 py-3.5 rounded-md transition-colors duration-300 flex items-center justify-center gap-2 whitespace-nowrap cursor-pointer"
                >
                  <span>View Floor Plans</span>
                  <ArrowDown className="w-4 h-4 shrink-0 transition-transform duration-300 group-hover:translate-y-0.5" />
                </button>
              </motion.div>
            </div>

            {/* RIGHT COLUMN (6 Cols): Sunset Clubhouse & Pool Showcase */}
            <motion.div
              initial={{ opacity: 0, y: 28, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              viewport={REVEAL_VIEWPORT}
              transition={{ duration: 0.7, delay: 0.1, ease: MOTION_EASE }}
              className="lg:col-span-6 w-full"
            >
              <div className="bg-surface p-2.5 sm:p-3.5 border border-hairline rounded-md shadow-[0_14px_38px_-18px_rgba(17,17,17,0.14)]">
                <button
                  type="button"
                  onClick={() => setLightboxOpen(true)}
                  aria-label="Enlarge clubhouse and pool view"
                  className="group relative block w-full aspect-[16/10] overflow-hidden rounded-[4px] bg-surface-muted cursor-zoom-in focus:outline-none"
                >
                  <Image
                    src="/images/banner4.webp"
                    alt="Godrej Golf Reserve — Sunset Clubhouse & Infinity Pool"
                    fill
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />

                  <span className="absolute bottom-3 right-3 z-10 inline-flex items-center gap-1.5 rounded-full bg-surface/95 backdrop-blur-xs border border-hairline px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-onyx shadow-xs transition-colors duration-200 group-hover:bg-gold group-hover:text-white group-hover:border-gold">
                    <Maximize2 className="w-3 h-3" />
                    <span>View Full</span>
                  </span>
                </button>

                {/* Caption Bar */}
                <div className="mt-3 px-1 flex flex-col sm:flex-row items-center justify-between gap-1 text-center sm:text-left">
                  <span className="text-xs font-medium text-onyx">
                    Signature Clubhouse &amp; Poolside Deck
                  </span>
                  <span className="uppercase tracking-[0.14em] text-[10px] text-gold-dark font-semibold">
                    Sector DMIC-1 • Greater Noida
                  </span>
                </div>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Center-Outward Brass Divider */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-14 sm:mt-20">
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
          LIGHTBOX MODAL (Full-Screen Image Preview)
         ===================================================================== */}
      <AnimatePresence>
        {lightboxOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            onClick={() => setLightboxOpen(false)}
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-8"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.96 }}
              transition={{ duration: 0.3, ease: MOTION_EASE }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-5xl aspect-[16/10] bg-surface p-2 rounded-md shadow-2xl"
            >
              <button
                type="button"
                onClick={() => setLightboxOpen(false)}
                aria-label="Close image preview"
                className="absolute -top-3.5 -right-3.5 z-10 w-9 h-9 rounded-full bg-surface border border-hairline text-onyx hover:bg-gold hover:text-white hover:border-gold flex items-center justify-center shadow-md transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
              <div className="relative w-full h-full overflow-hidden rounded-[4px]">
                <Image
                  src="/images/banner4.webp"
                  alt="Godrej Golf Reserve — Sunset Clubhouse & Infinity Pool"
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
          BROCHURE DOWNLOAD MODAL (Unchecked Consent Checkbox)
         ===================================================================== */}
      <AnimatePresence>
        {brochureModalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            onClick={() => setBrochureModalOpen(false)}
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
                onClick={() => setBrochureModalOpen(false)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-md border border-hairline text-slate hover:text-onyx hover:border-gold flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <form onSubmit={handleBrochureSubmit} className="space-y-3.5">
                <div className="border-b border-hairline pb-3 pr-8">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    Official E-Brochure
                  </span>
                  <h3 className="mt-0.5 font-serif text-2xl font-semibold text-onyx">
                    Download Project Brochure
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="overview-name"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="overview-name"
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
                    htmlFor="overview-email"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="overview-email"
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
                    htmlFor="overview-phone"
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
                      id="overview-phone"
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
                  htmlFor="overview-consent"
                  className="flex items-start gap-2.5 pt-1 cursor-pointer select-none"
                >
                  <input
                    id="overview-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-0.5 h-3.5 w-3.5 rounded-[3px] border-hairline accent-leaf cursor-pointer shrink-0"
                  />
                  <span className="text-[11px] leading-snug text-slate">
                    I agree to share my contact details to receive the brochure,
                    floor plans, and pricing for {PROJECT_CONFIG.project.name}.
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
                      <span>Get Brochure Now</span>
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