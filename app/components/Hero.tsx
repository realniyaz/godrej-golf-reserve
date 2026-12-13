"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, MapPin, Loader2, ShieldCheck } from "lucide-react";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

const HERO_BANNERS = [
  {
    src: "/images/banner1.png",
    alt: "Godrej Golf Reserve — Integrated Township & Clubhouse Elevation",
  },
  {
    src: "/images/banner2.png",
    alt: "Godrej Golf Reserve — 9-Hole Golf Course Fairway View",
  },
  {
    src: "/images/banner3.png",
    alt: "Godrej Golf Reserve — Signature Clubhouse Lounge",
  },
];

const SLIDE_DURATION_MS = 6000;

export default function Hero() {
  const router = useRouter();
  const [currentBanner, setCurrentBanner] = useState(0);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
  });
  const [consent, setConsent] = useState(false); // Intentionally NOT pre-checked
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentBanner((prev) => (prev + 1) % HERO_BANNERS.length);
    }, SLIDE_DURATION_MS);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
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
          source: "Hero Section — Cost Sheet Request",
        }),
      });

      if (res.ok) {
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

  const scrollToPricing = () => {
    document.getElementById("pricing")?.scrollIntoView({ behavior: "smooth" });
  };

  const renderForm = (idPrefix: string) => (
    <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
      <div className="border-b border-hairline pb-3">
        <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
          Direct Sales Desk
        </span>
        <h2 className="mt-0.5 font-serif text-2xl font-semibold text-onyx">
          Request Cost Sheet
        </h2>
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-name`}
          className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
        >
          Full Name *
        </label>
        <input
          id={`${idPrefix}-name`}
          type="text"
          required
          placeholder="Your full name"
          value={formData.name}
          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
          className="w-full bg-canvas border border-hairline rounded-md px-3.5 py-2.5 text-sm text-onyx placeholder:text-slate/50 focus:outline-none focus:bg-surface focus:border-gold transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-email`}
          className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
        >
          Email Address
        </label>
        <input
          id={`${idPrefix}-email`}
          type="email"
          placeholder="name@example.com"
          value={formData.email}
          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
          className="w-full bg-canvas border border-hairline rounded-md px-3.5 py-2.5 text-sm text-onyx placeholder:text-slate/50 focus:outline-none focus:bg-surface focus:border-gold transition-colors"
        />
      </div>

      <div>
        <label
          htmlFor={`${idPrefix}-phone`}
          className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
        >
          Phone Number *
        </label>
        <div className="flex">
          <select
            aria-label="Country Code"
            value={formData.countryCode}
            onChange={(e) =>
              setFormData({ ...formData, countryCode: e.target.value })
            }
            className="bg-surface-muted border border-r-0 border-hairline rounded-l-md px-2.5 py-2.5 text-xs font-semibold text-onyx focus:outline-none cursor-pointer"
          >
            <option value="+91">+91</option>
            <option value="+971">+971</option>
            <option value="+1">+1</option>
            <option value="+44">+44</option>
          </select>
          <input
            id={`${idPrefix}-phone`}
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

      {/* Small Unchecked Consent Checkbox */}
      <label
        htmlFor={`${idPrefix}-consent`}
        className="flex items-start gap-2.5 pt-1 cursor-pointer select-none"
      >
        <input
          id={`${idPrefix}-consent`}
          type="checkbox"
          checked={consent}
          onChange={(e) => setConsent(e.target.checked)}
          required
          className="mt-0.5 h-3.5 w-3.5 rounded-[3px] border-hairline accent-leaf cursor-pointer shrink-0"
        />
        <span className="text-[11px] leading-snug text-slate">
          I agree to share my contact details to receive the brochure, floor
          plans, and pricing for {PROJECT_CONFIG.project.name}.
        </span>
      </label>

      {errorMsg && (
        <p className="text-xs text-magenta font-medium">{errorMsg}</p>
      )}

      {/* Vibrant Fairway Leaf Submit Button (Zero Black) */}
      <button
        type="submit"
        disabled={isSubmitting}
        className="group w-full bg-leaf hover:bg-leaf-dark disabled:opacity-60 text-white text-xs font-semibold uppercase tracking-[0.18em] py-3.5 rounded-md transition-all duration-300 flex items-center justify-center gap-2 shadow-xs cursor-pointer"
      >
        {isSubmitting ? (
          <>
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Submitting...</span>
          </>
        ) : (
          <>
            <span>Get Brochure & Pricing</span>
            <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
          </>
        )}
      </button>

      <div className="flex items-center justify-center gap-1.5 pt-1 text-[10px] text-slate">
        <ShieldCheck className="w-3.5 h-3.5 text-leaf shrink-0" />
        <span>UP RERA: {PROJECT_CONFIG.project.reraNumber}</span>
      </div>
    </form>
  );

  return (
    <section id="hero" className="relative w-full bg-canvas">
      {/* =====================================================================
          DESKTOP VIEW (lg+): Full-Bleed Cinematic Stage Below Solid Navbar
         ===================================================================== */}
      <div className="hidden lg:flex relative min-h-[calc(100vh-68px)] mt-[68px] w-full items-center py-12 overflow-hidden bg-slate-900">
        {/* Cinematic Auto-Revealing Banner Layer */}
        <div className="absolute inset-0 z-0">
          <AnimatePresence mode="sync">
            <motion.div
              key={currentBanner}
              initial={{ opacity: 0, scale: 1.05 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.1, ease: MOTION_EASE },
                scale: { duration: 6.0, ease: "easeOut" },
              }}
              className="absolute inset-0"
            >
              <Image
                src={HERO_BANNERS[currentBanner].src}
                alt={HERO_BANNERS[currentBanner].alt}
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          {/* Clean Directional Contrast Scrim */}
          <div className="absolute inset-0 bg-gradient-to-r from-black/75 via-black/40 to-black/15 pointer-events-none" />
          <div className="absolute inset-0 bg-gradient-to-t from-black/55 via-transparent to-black/15 pointer-events-none" />
        </div>

        {/* Desktop Content Grid */}
        <div className="relative z-10 max-w-7xl mx-auto w-full px-8 grid grid-cols-12 gap-8 xl:gap-12 items-center">
          {/* Left: Curved Location Pill + Title + Metrics + Aligned CTA Row */}
          <div className="col-span-7 space-y-6 text-white">
            {/* Curved Location Container (No Vertical Line) */}
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.55, ease: MOTION_EASE }}
              className="inline-flex items-center gap-2 rounded-full bg-white/15 backdrop-blur-md border border-gold-light/55 px-4 py-1.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-light"
            >
              <MapPin className="w-3.5 h-3.5 text-gold-light shrink-0" />
              <span>{PROJECT_CONFIG.project.locationShort}</span>
            </motion.div>

            {/* Project Title (No Tagline) */}
            <motion.h1
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.08, ease: MOTION_EASE }}
              className="font-serif text-5xl xl:text-[68px] font-semibold tracking-tight leading-[1.04] text-white"
            >
              {PROJECT_CONFIG.project.name}
            </motion.h1>

            {/* 4-Metric Architectural Strip */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.16, ease: MOTION_EASE }}
              className="grid grid-cols-4 border border-white/20 rounded-md divide-x divide-white/20 max-w-2xl bg-black/35 backdrop-blur-sm overflow-hidden"
            >
              {PROJECT_CONFIG.hero.quickMetrics.map((metric) => (
                <div key={metric.label} className="px-4 py-3.5">
                  <span className="block text-[10px] uppercase tracking-[0.15em] text-gold-light">
                    {metric.label}
                  </span>
                  <span className="mt-1 block text-sm font-semibold text-white tabular-nums">
                    {metric.value}
                  </span>
                </div>
              ))}
            </motion.div>

            {/* Aligned Price Block + Golf Gold CTA */}
            <motion.div
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.65, delay: 0.24, ease: MOTION_EASE }}
              className="flex items-stretch gap-4 pt-1"
            >
              <div className="bg-white/12 backdrop-blur-md border border-gold-light/50 px-5 py-3 rounded-md flex flex-col justify-center">
                <span className="block text-[10px] uppercase tracking-[0.2em] text-gold-light">
                  Starting Price
                </span>
                <span className="font-serif text-2xl font-semibold text-white tabular-nums leading-tight mt-0.5">
                  {PROJECT_CONFIG.project.startingPrice}
                </span>
              </div>

              <button
                onClick={scrollToPricing}
                className="group bg-gold hover:bg-gold-dark text-white text-xs font-semibold uppercase tracking-[0.18em] px-7 rounded-md transition-all duration-300 flex items-center gap-2.5 shadow-md cursor-pointer"
              >
                <span>View Configurations</span>
                <ArrowRight className="w-4 h-4 transition-transform duration-300 group-hover:translate-x-1" />
              </button>
            </motion.div>
          </div>

          {/* Right: Crisp Compact Lead Form */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.15, ease: MOTION_EASE }}
            className="col-span-5 max-w-[410px] ml-auto w-full bg-surface border border-hairline border-t-[3px] border-t-gold rounded-md p-6 shadow-2xl"
          >
            {renderForm("desktop")}
          </motion.div>
        </div>

        {/* Desktop Slide Progress Indicators */}
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-3">
          {HERO_BANNERS.map((_, idx) => (
            <button
              key={idx}
              onClick={() => setCurrentBanner(idx)}
              aria-label={`View banner ${idx + 1}`}
              className="relative h-[3px] w-12 bg-white/30 rounded-full overflow-hidden cursor-pointer"
            >
              {currentBanner === idx && (
                <motion.span
                  key={`progress-${currentBanner}`}
                  initial={{ scaleX: 0 }}
                  animate={{ scaleX: 1 }}
                  transition={{
                    duration: SLIDE_DURATION_MS / 1000,
                    ease: "linear",
                  }}
                  style={{ originX: 0 }}
                  className="absolute inset-0 bg-gold-light"
                />
              )}
            </button>
          ))}
        </div>
      </div>

      {/* =====================================================================
          MOBILE & TABLET VIEW (< lg): Banner First -> Centered Details -> Form
         ===================================================================== */}
      <div className="block lg:hidden pt-16 pb-12">
        {/* 1. UNOBSTRUCTED FULL-WIDTH BANNER REVEAL FIRST */}
        <div className="relative w-full aspect-[16/10] sm:aspect-[16/9] overflow-hidden bg-surface-muted">
          <AnimatePresence mode="sync">
            <motion.div
              key={currentBanner}
              initial={{ opacity: 0, scale: 1.04 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.0, ease: MOTION_EASE },
                scale: { duration: 6.0, ease: "easeOut" },
              }}
              className="absolute inset-0"
            >
              <Image
                src={HERO_BANNERS[currentBanner].src}
                alt={HERO_BANNERS[currentBanner].alt}
                fill
                priority
                sizes="100vw"
                className="object-cover object-center"
              />
            </motion.div>
          </AnimatePresence>

          <div className="absolute bottom-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2 bg-black/45 backdrop-blur-xs px-3 py-1.5 rounded-full">
            {HERO_BANNERS.map((_, idx) => (
              <button
                key={idx}
                onClick={() => setCurrentBanner(idx)}
                aria-label={`View banner ${idx + 1}`}
                className="relative h-[3px] w-7 bg-white/40 rounded-full overflow-hidden cursor-pointer"
              >
                {currentBanner === idx && (
                  <motion.span
                    key={`m-progress-${currentBanner}`}
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{
                      duration: SLIDE_DURATION_MS / 1000,
                      ease: "linear",
                    }}
                    style={{ originX: 0 }}
                    className="absolute inset-0 bg-gold-light"
                  />
                )}
              </button>
            ))}
          </div>
        </div>

        {/* 2. CENTER-ALIGNED PROJECT DETAILS */}
        <div className="max-w-lg mx-auto px-4 sm:px-6 pt-7 space-y-6 text-center">
          <div className="space-y-3">
            {/* Curved Location Pill (No Vertical Line) */}
            <div className="inline-flex items-center justify-center gap-1.5 rounded-full bg-surface border border-gold/45 px-4 py-1.5 text-[10px] font-semibold uppercase tracking-[0.22em] text-onyx shadow-2xs">
              <MapPin className="w-3.5 h-3.5 text-gold shrink-0" />
              <span>{PROJECT_CONFIG.project.locationShort}</span>
            </div>

            <h1 className="font-serif text-4xl sm:text-5xl font-semibold tracking-tight text-onyx leading-tight">
              {PROJECT_CONFIG.project.name}
            </h1>

            <div className="pt-0.5">
              <span className="inline-block rounded-md bg-surface border border-gold/40 py-2 px-5 font-serif text-xl font-semibold text-gold-dark tabular-nums">
                {PROJECT_CONFIG.project.startingPrice}
              </span>
            </div>
          </div>

          {/* Symmetrical 2x2 Metrics Grid */}
          <div className="grid grid-cols-2 border border-hairline bg-surface divide-x divide-y divide-hairline rounded-md overflow-hidden">
            {PROJECT_CONFIG.hero.quickMetrics.map((metric) => (
              <div key={metric.label} className="p-3.5 text-center">
                <span className="block text-[10px] uppercase tracking-[0.16em] text-slate">
                  {metric.label}
                </span>
                <span className="mt-0.5 block text-xs sm:text-sm font-semibold text-onyx tabular-nums">
                  {metric.value}
                </span>
              </div>
            ))}
          </div>

          {/* 3. CENTERED LEAD FORM */}
          <div className="bg-surface border border-hairline border-t-[3px] border-t-gold rounded-md p-5 sm:p-6 shadow-sm">
            {renderForm("mobile")}
          </div>
        </div>
      </div>
    </section>
  );
}