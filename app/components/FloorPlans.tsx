"use client";

import React, { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Lock,
  ArrowRight,
  ChevronLeft,
  ChevronRight,
  X,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

type PlanFilter = "All" | "1 BHK" | "2 BHK" | "3 BHK";

interface FloorPlanItem {
  id: string;
  category: Exclude<PlanFilter, "All">;
  name: string;
  size: string;
  price: string;
  rooms: string;
}

const FLOOR_PLANS: FloorPlanItem[] = [
  {
    id: "1bhk-grande",
    category: "1 BHK",
    name: "1 BHK Grande",
    size: "985 Sq. Ft.",
    price: "₹1.03 Cr*",
    rooms: "1 Bed • 1 Bath • Wide Balcony",
  },
  {
    id: "1bhk-luxe",
    category: "1 BHK",
    name: "1 BHK Luxe",
    size: "1,050 Sq. Ft.",
    price: "₹1.10 Cr*",
    rooms: "1 Bed • Extended Lounge • Deck",
  },
  {
    id: "2bhk-grande",
    category: "2 BHK",
    name: "2 BHK Grande",
    size: "1,320 Sq. Ft.",
    price: "₹1.38 Cr*",
    rooms: "2 Beds • 2 Baths • Utility Deck",
  },
  {
    id: "2bhk-study-luxe",
    category: "2 BHK",
    name: "2 BHK + Study Luxe",
    size: "1,540 Sq. Ft.",
    price: "₹1.61 Cr*",
    rooms: "2 Beds • Study Room • 2 Baths",
  },
  {
    id: "3b2t-grande",
    category: "3 BHK",
    name: "3 B2T Grande",
    size: "1,690 Sq. Ft.",
    price: "₹1.77 Cr*",
    rooms: "3 Beds • 2 Baths • Scenic Balcony",
  },
  {
    id: "3bhk",
    category: "3 BHK",
    name: "3 BHK",
    size: "1,890 Sq. Ft.",
    price: "₹1.98 Cr*",
    rooms: "3 Beds • 3 Baths • Grand Living",
  },
  {
    id: "3bhk-study",
    category: "3 BHK",
    name: "3 BHK + Study",
    size: "2,300 Sq. Ft.",
    price: "₹2.41 Cr*",
    rooms: "3 Beds • Private Study • 3 Baths",
  },
  {
    id: "3bhk-u",
    category: "3 BHK",
    name: "3 BHK + U",
    size: "2,500 Sq. Ft.",
    price: "₹2.62 Cr*",
    rooms: "3 Beds • Utility Suite • Wrap Deck",
  },
];

const FILTER_TABS: PlanFilter[] = ["All", "1 BHK", "2 BHK", "3 BHK"];
const REVEAL_VIEWPORT = { once: false, amount: 0.12 } as const;

/* Pure CSS/SVG Architectural Blueprint Wireframe (Zero Images Needed) */
function BlurredBlueprintSchematic({ label }: { label: string }) {
  return (
    <div className="relative w-full h-full bg-[#F3EFE6] select-none pointer-events-none overflow-hidden">
      {/* Fine CAD Grid */}
      <div
        className="absolute inset-0 opacity-65"
        style={{
          backgroundImage:
            "linear-gradient(to right, #DDD5C4 1px, transparent 1px), linear-gradient(to bottom, #DDD5C4 1px, transparent 1px)",
          backgroundSize: "22px 22px",
        }}
      />

      {/* Blurred Architectural Room Partition Wireframe */}
      <div className="absolute inset-4 border-2 border-gold/45 p-2.5 grid grid-cols-3 grid-rows-2 gap-2 blur-[2.5px] opacity-80">
        <div className="col-span-2 border border-dashed border-gold/55 bg-white/55 p-2 flex flex-col justify-between">
          <span className="text-[8px] font-mono text-gold-dark uppercase">
            Living &amp; Dining
          </span>
          <span className="text-[8px] font-mono text-slate">22&apos;0&quot; × 14&apos;6&quot;</span>
        </div>
        <div className="border border-dashed border-gold/55 bg-white/55 p-2 flex flex-col justify-between">
          <span className="text-[8px] font-mono text-gold-dark uppercase">
            Deck
          </span>
          <span className="text-[8px] font-mono text-slate">6&apos;0&quot; Wide</span>
        </div>
        <div className="border border-dashed border-gold/55 bg-white/55 p-2 flex flex-col justify-between">
          <span className="text-[8px] font-mono text-gold-dark uppercase">
            Master
          </span>
          <span className="text-[8px] font-mono text-slate">14&apos;0&quot; × 12&apos;0&quot;</span>
        </div>
        <div className="col-span-2 border border-dashed border-gold/55 bg-white/55 p-2 flex flex-col justify-between">
          <span className="text-[8px] font-mono text-gold-dark uppercase">
            {label} Layout
          </span>
          <span className="text-[8px] font-mono text-slate">Vaastu Compliant</span>
        </div>
      </div>

      {/* Frosted Privacy Veil */}
      <div className="absolute inset-0 bg-canvas/35 backdrop-blur-[2px] transition-colors duration-300 group-hover:bg-canvas/20" />
    </div>
  );
}

export default function FloorPlans() {
  const router = useRouter();
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const [activeFilter, setActiveFilter] = useState<PlanFilter>("All");
  const [selectedPlan, setSelectedPlan] = useState<FloorPlanItem | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
  });
  const [consent, setConsent] = useState(false); // Intentionally NOT pre-checked
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const visiblePlans =
    activeFilter === "All"
      ? FLOOR_PLANS
      : FLOOR_PLANS.filter((p) => p.category === activeFilter);

  const handleFilterChange = (tab: PlanFilter) => {
    setActiveFilter(tab);
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: "smooth" });
    }
  };

  const scrollTrack = (direction: "left" | "right") => {
    if (!scrollContainerRef.current) return;
    const distance = direction === "left" ? -360 : 360;
    scrollContainerRef.current.scrollBy({ left: distance, behavior: "smooth" });
  };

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
          source: selectedPlan
            ? `Floor Plan Unlock — ${selectedPlan.name} (${selectedPlan.size})`
            : "Floor Plans Section",
        }),
      });

      if (res.ok) {
        setSelectedPlan(null);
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
        id="floorplans"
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
            className="text-center max-w-2xl mx-auto mb-8 space-y-2.5"
          >
            <div className="inline-flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              <span className="w-6 h-[1.5px] bg-gold" />
              <span>Floor Plans</span>
              <span className="w-6 h-[1.5px] bg-gold" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-onyx leading-tight tracking-tight">
              Protected Architectural Layouts
            </h2>

            <p className="text-xs sm:text-sm text-slate">
              Swipe horizontally to explore all 8 residence layouts. Click any
              locked blueprint to unlock the dimensioned PDF.
            </p>
          </motion.div>

          {/* =================================================================
              2. CENTERED FILTER TABS + DESKTOP SWIPE ARROWS
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, delay: 0.06, ease: MOTION_EASE }}
            className="relative flex flex-col sm:flex-row items-center justify-center gap-4 mb-8"
          >
            {/* Segmented Filter Pills */}
            <div className="inline-flex items-center gap-1 p-1 bg-canvas border border-hairline rounded-md">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => handleFilterChange(tab)}
                    className={`relative px-4 sm:px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] rounded-[4px] transition-colors duration-200 cursor-pointer ${
                      isActive ? "text-white" : "text-slate hover:text-onyx"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="floorplan-active-tab"
                        transition={{ duration: 0.3, ease: MOTION_EASE }}
                        className="absolute inset-0 bg-gold rounded-[4px] z-0"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>

            {/* Desktop Horizontal Swipe Arrows */}
            <div className="hidden md:flex items-center gap-2 sm:absolute sm:right-0">
              <button
                type="button"
                onClick={() => scrollTrack("left")}
                aria-label="Scroll floor plans left"
                className="w-9 h-9 rounded-md border border-hairline bg-canvas hover:bg-gold hover:border-gold text-onyx hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
              >
                <ChevronLeft className="w-4 h-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollTrack("right")}
                aria-label="Scroll floor plans right"
                className="w-9 h-9 rounded-md border border-hairline bg-canvas hover:bg-gold hover:border-gold text-onyx hover:text-white flex items-center justify-center transition-colors duration-200 cursor-pointer"
              >
                <ChevronRight className="w-4 h-4" />
              </button>
            </div>
          </motion.div>

          {/* =================================================================
              3. HORIZONTAL SWIPE CAROUSEL (Centered & Snap-Aligned)
             ================================================================= */}
          <div className="relative">
            <div
              ref={scrollContainerRef}
              className={`flex gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth pb-4 pt-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${
                visiblePlans.length <= 2 ? "md:justify-center" : ""
              }`}
            >
              <AnimatePresence mode="popLayout">
                {visiblePlans.map((plan, idx) => (
                  <motion.div
                    key={plan.id}
                    layout
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    whileInView={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    viewport={REVEAL_VIEWPORT}
                    transition={{
                      duration: 0.45,
                      delay: Math.min(idx * 0.05, 0.2),
                      ease: MOTION_EASE,
                    }}
                    className="snap-center shrink-0 w-[84vw] sm:w-[330px] lg:w-[355px] bg-canvas border border-hairline hover:border-gold rounded-md overflow-hidden shadow-xs hover:shadow-md transition-all duration-300 flex flex-col justify-between"
                  >
                    {/* Card Top Header */}
                    <div className="px-5 py-4 bg-surface border-b border-hairline flex items-center justify-between gap-2">
                      <div className="text-left">
                        <span className="block text-[10px] font-semibold uppercase tracking-[0.16em] text-gold-dark">
                          {plan.category}
                        </span>
                        <h3 className="font-serif text-xl font-semibold text-onyx leading-snug">
                          {plan.name}
                        </h3>
                      </div>
                      <span className="px-2.5 py-1 rounded-[4px] bg-canvas border border-hairline text-xs font-semibold text-onyx tabular-nums shrink-0">
                        {plan.size}
                      </span>
                    </div>

                    {/* Locked & Blurred Blueprint Stage (Zero Images) */}
                    <div
                      role="button"
                      tabIndex={0}
                      onClick={() => setSelectedPlan(plan)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter" || e.key === " ") {
                          setSelectedPlan(plan);
                        }
                      }}
                      aria-label={`Unlock ${plan.name} floor plan`}
                      className="group relative w-full aspect-[16/11] overflow-hidden cursor-pointer border-b border-hairline"
                    >
                      <BlurredBlueprintSchematic label={plan.name} />

                      {/* Animated Lock Crest */}
                      <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-4 text-center">
                        <motion.div
                          animate={{ y: [0, -4, 0] }}
                          transition={{
                            duration: 2.8,
                            repeat: Infinity,
                            ease: "easeInOut",
                          }}
                          className="relative mb-2.5"
                        >
                          {/* Soft Gold Pulse Ring */}
                          <motion.span
                            animate={{
                              scale: [1, 1.32, 1],
                              opacity: [0.45, 0, 0.45],
                            }}
                            transition={{
                              duration: 2.6,
                              repeat: Infinity,
                              ease: "easeInOut",
                            }}
                            className="absolute inset-0 rounded-full border border-gold pointer-events-none"
                          />
                          <div className="relative w-12 h-12 rounded-full bg-surface border border-gold text-gold-dark group-hover:bg-gold group-hover:text-white flex items-center justify-center shadow-md transition-colors duration-300">
                            <Lock className="w-5 h-5" />
                          </div>
                        </motion.div>

                        <span className="inline-block px-3 py-1 rounded-full bg-surface/95 border border-hairline text-[10px] font-semibold uppercase tracking-[0.18em] text-onyx shadow-2xs">
                          Tap to Unlock Layout
                        </span>
                      </div>
                    </div>

                    {/* Card Footer: Specs + Leaf Green Unlock Button */}
                    <div className="p-5 bg-surface text-center space-y-3.5">
                      <div>
                        <p className="text-xs text-slate">{plan.rooms}</p>
                        <p className="mt-1 font-serif text-xl font-semibold text-gold-dark tabular-nums">
                          {plan.price}
                        </p>
                      </div>

                      <button
                        type="button"
                        onClick={() => setSelectedPlan(plan)}
                        className="group/btn w-full bg-leaf hover:bg-leaf-dark text-white text-[11px] font-semibold uppercase tracking-[0.16em] py-3 px-4 rounded-md transition-colors duration-300 flex items-center justify-center gap-2 cursor-pointer"
                      >
                        <span>Unlock Floor Plan</span>
                        <ArrowRight className="w-3.5 h-3.5 transition-transform duration-300 group-hover/btn:translate-x-1" />
                      </button>
                    </div>
                  </motion.div>
                ))}
              </AnimatePresence>
            </div>

            {/* Mobile Swipe Hint */}
            <p className="mt-2 text-center text-[11px] uppercase tracking-[0.18em] text-slate/80 md:hidden">
              ← Swipe to view all layouts →
            </p>
          </div>
        </div>

        {/* Center-Outward Gold Divider */}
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
          UNLOCK FLOOR PLAN MODAL (Unchecked Consent Checkbox)
         ===================================================================== */}
      <AnimatePresence>
        {selectedPlan && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            onClick={() => setSelectedPlan(null)}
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
                onClick={() => setSelectedPlan(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-md border border-hairline text-slate hover:text-onyx hover:border-gold flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="border-b border-hairline pb-3 pr-8">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    Dimensioned Floor Plan PDF
                  </span>
                  <h3 className="mt-0.5 font-serif text-2xl font-semibold text-onyx">
                    Unlock {selectedPlan.name}
                  </h3>
                  <p className="text-xs text-slate tabular-nums mt-0.5">
                    {selectedPlan.size} • Starting {selectedPlan.price}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="fp-name"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fp-name"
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
                    htmlFor="fp-email"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="fp-email"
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
                    htmlFor="fp-phone"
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
                      id="fp-phone"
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
                  htmlFor="fp-consent"
                  className="flex items-start gap-2.5 pt-1 cursor-pointer select-none"
                >
                  <input
                    id="fp-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-0.5 h-3.5 w-3.5 rounded-[3px] border-hairline accent-leaf cursor-pointer shrink-0"
                  />
                  <span className="text-[11px] leading-snug text-slate">
                    I agree to share my contact details to receive the floor
                    plan and pricing for {PROJECT_CONFIG.project.name}.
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
                      <span>Get Floor Plan PDF</span>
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