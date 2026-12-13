"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowRight, FileText, X, Loader2, ShieldCheck } from "lucide-react";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

type FilterCategory = "All" | "1 BHK" | "2 BHK" | "3 BHK";

interface PriceRow {
  id: string;
  category: Exclude<FilterCategory, "All">;
  type: string;
  size: string;
  price: string;
}

const PRICE_LIST: PriceRow[] = [
  {
    id: "1bhk-grande",
    category: "1 BHK",
    type: "1 BHK Grande",
    size: "985 Sq. Ft.",
    price: "₹1.03 Cr*",
  },
  {
    id: "1bhk-luxe",
    category: "1 BHK",
    type: "1 BHK Luxe",
    size: "1,050 Sq. Ft.",
    price: "₹1.10 Cr*",
  },
  {
    id: "2bhk-grande",
    category: "2 BHK",
    type: "2 BHK Grande",
    size: "1,320 Sq. Ft.",
    price: "₹1.38 Cr*",
  },
  {
    id: "2bhk-study-luxe",
    category: "2 BHK",
    type: "2 BHK + Study Luxe",
    size: "1,540 Sq. Ft.",
    price: "₹1.61 Cr*",
  },
  {
    id: "3b2t-grande",
    category: "3 BHK",
    type: "3 B2T Grande",
    size: "1,690 Sq. Ft.",
    price: "₹1.77 Cr*",
  },
  {
    id: "3bhk",
    category: "3 BHK",
    type: "3 BHK",
    size: "1,890 Sq. Ft.",
    price: "₹1.98 Cr*",
  },
  {
    id: "3bhk-study",
    category: "3 BHK",
    type: "3 BHK + Study",
    size: "2,300 Sq. Ft.",
    price: "₹2.41 Cr*",
  },
  {
    id: "3bhk-u",
    category: "3 BHK",
    type: "3 BHK + U",
    size: "2,500 Sq. Ft.",
    price: "₹2.62 Cr*",
  },
];

const FILTER_TABS: FilterCategory[] = ["All", "1 BHK", "2 BHK", "3 BHK"];
const REVEAL_VIEWPORT = { once: false, amount: 0.12 } as const;

export default function Pricing() {
  const router = useRouter();
  const [activeFilter, setActiveFilter] = useState<FilterCategory>("All");
  const [selectedUnit, setSelectedUnit] = useState<PriceRow | null>(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
  });
  const [consent, setConsent] = useState(false); // Intentionally NOT pre-checked
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const filteredRows =
    activeFilter === "All"
      ? PRICE_LIST
      : PRICE_LIST.filter((item) => item.category === activeFilter);

  const openBreakupModal = (unit: PriceRow) => {
    setSelectedUnit(unit);
    setErrorMsg("");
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
          source: selectedUnit
            ? `Pricing Table — ${selectedUnit.type} (${selectedUnit.size})`
            : "Pricing Section — Cost Sheet Request",
        }),
      });

      if (res.ok) {
        setSelectedUnit(null);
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
        id="pricing"
        className="relative w-full bg-canvas py-16 sm:py-20 lg:py-24 overflow-hidden"
      >
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* =================================================================
              1. CENTERED SECTION HEADER (Reveal & Exit)
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.55, ease: MOTION_EASE }}
            className="text-center max-w-2xl mx-auto mb-8 sm:mb-10 space-y-2.5"
          >
            <div className="inline-flex items-center justify-center gap-2.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              <span className="w-6 h-[1.5px] bg-gold" />
              <span>Price List &amp; Configurations</span>
              <span className="w-6 h-[1.5px] bg-gold" />
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-[44px] font-semibold text-onyx leading-tight tracking-tight">
              Transparent Pricing for Every Residence
            </h2>

            <p className="text-xs sm:text-sm text-slate">
              1, 2 &amp; 3 BHK Golf-Course Homes at Sector DMIC-1, Greater Noida
            </p>
          </motion.div>

          {/* =================================================================
              2. CENTERED TYPOLOGY FILTER TABS (Smooth Animated Pill)
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, delay: 0.06, ease: MOTION_EASE }}
            className="flex justify-center mb-8"
          >
            <div className="inline-flex items-center gap-1 p-1 bg-surface border border-hairline rounded-md shadow-2xs">
              {FILTER_TABS.map((tab) => {
                const isActive = activeFilter === tab;
                return (
                  <button
                    key={tab}
                    type="button"
                    onClick={() => setActiveFilter(tab)}
                    className={`relative px-4 sm:px-5 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] rounded-[4px] transition-colors duration-200 cursor-pointer ${
                      isActive ? "text-white" : "text-slate hover:text-onyx"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="pricing-active-tab"
                        transition={{ duration: 0.3, ease: MOTION_EASE }}
                        className="absolute inset-0 bg-gold rounded-[4px] z-0"
                      />
                    )}
                    <span className="relative z-10">{tab}</span>
                  </button>
                );
              })}
            </div>
          </motion.div>

          {/* =================================================================
              3. DESKTOP VIEW (md+): CLEAN, CENTERED ARCHITECTURAL TABLE
             ================================================================= */}
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.6, delay: 0.1, ease: MOTION_EASE }}
            className="hidden md:block bg-surface border border-hairline rounded-md shadow-[0_14px_38px_-18px_rgba(17,17,17,0.12)] overflow-hidden"
          >
            <table className="w-full border-collapse text-center">
              <thead>
                <tr className="bg-surface-muted border-b border-hairline text-[11px] font-semibold uppercase tracking-[0.18em] text-gold-dark">
                  <th className="py-4 px-6">Type</th>
                  <th className="py-4 px-6">Size (Sq. Ft.)</th>
                  <th className="py-4 px-6">Price (in ₹)</th>
                  <th className="py-4 px-6">Cost Sheet</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-hairline">
                <AnimatePresence mode="popLayout">
                  {filteredRows.map((row, idx) => (
                    <motion.tr
                      key={row.id}
                      layout
                      initial={{ opacity: 0, y: 12 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{
                        duration: 0.32,
                        delay: idx * 0.03,
                        ease: MOTION_EASE,
                      }}
                      className="group hover:bg-canvas/80 transition-colors duration-200"
                    >
                      <td className="py-4 px-6 font-serif text-lg font-semibold text-onyx">
                        {row.type}
                      </td>
                      <td className="py-4 px-6 text-sm font-medium text-slate tabular-nums">
                        {row.size}
                      </td>
                      <td className="py-4 px-6 font-serif text-xl font-semibold text-gold-dark tabular-nums">
                        {row.price}
                      </td>
                      <td className="py-4 px-6">
                        <button
                          type="button"
                          onClick={() => openBreakupModal(row)}
                          className="group/btn inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md border border-leaf/40 bg-leaf/5 hover:bg-leaf text-leaf-dark hover:text-white text-[11px] font-semibold uppercase tracking-[0.14em] transition-all duration-250 whitespace-nowrap cursor-pointer"
                        >
                          <FileText className="w-3.5 h-3.5 shrink-0" />
                          <span>Price Breakup</span>
                        </button>
                      </td>
                    </motion.tr>
                  ))}
                </AnimatePresence>
              </tbody>
            </table>
          </motion.div>

          {/* =================================================================
              4. MOBILE VIEW (< md): CENTERED SLEEK TABLE CARDS (ZERO OVERFLOW)
             ================================================================= */}
          <div className="md:hidden space-y-3">
            <AnimatePresence mode="popLayout">
              {filteredRows.map((row, idx) => (
                <motion.div
                  key={row.id}
                  layout
                  initial={{ opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  viewport={REVEAL_VIEWPORT}
                  transition={{
                    duration: 0.35,
                    delay: idx * 0.03,
                    ease: MOTION_EASE,
                  }}
                  className="bg-surface border border-hairline rounded-md p-4 text-center shadow-2xs space-y-3"
                >
                  <div>
                    <h3 className="font-serif text-xl font-semibold text-onyx">
                      {row.type}
                    </h3>
                    <div className="mt-1.5 flex items-center justify-center gap-3 text-xs text-slate tabular-nums">
                      <span>{row.size}</span>
                      <span className="text-hairline">|</span>
                      <span className="font-serif text-lg font-semibold text-gold-dark">
                        {row.price}
                      </span>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => openBreakupModal(row)}
                    className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-md bg-leaf hover:bg-leaf-dark text-white text-[11px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
                  >
                    <FileText className="w-3.5 h-3.5" />
                    <span>Request Price Breakup</span>
                  </button>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* =================================================================
              5. FOOTNOTE & RERA COMPLIANCE LINE
             ================================================================= */}
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={REVEAL_VIEWPORT}
            transition={{ duration: 0.5, delay: 0.15, ease: MOTION_EASE }}
            className="mt-5 text-center text-[11px] text-slate"
          >
            *Prices are indicative and subject to change. GST, PLC, AMC, IFMS &amp;
            other statutory charges additional.
          </motion.p>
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
          PRICE BREAKUP MODAL (Pre-filled with Selected Unit + Unchecked Consent)
         ===================================================================== */}
      <AnimatePresence>
        {selectedUnit && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            onClick={() => setSelectedUnit(null)}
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
                onClick={() => setSelectedUnit(null)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-md border border-hairline text-slate hover:text-onyx hover:border-gold flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="border-b border-hairline pb-3 pr-8">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    Complete Cost Sheet
                  </span>
                  <h3 className="mt-0.5 font-serif text-2xl font-semibold text-onyx">
                    {selectedUnit.type}
                  </h3>
                  <p className="text-xs text-slate tabular-nums mt-0.5">
                    {selectedUnit.size} • Starting {selectedUnit.price}
                  </p>
                </div>

                <div>
                  <label
                    htmlFor="price-name"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="price-name"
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
                    htmlFor="price-email"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="price-email"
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
                    htmlFor="price-phone"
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
                      id="price-phone"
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
                  htmlFor="price-consent"
                  className="flex items-start gap-2.5 pt-1 cursor-pointer select-none"
                >
                  <input
                    id="price-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-0.5 h-3.5 w-3.5 rounded-[3px] border-hairline accent-leaf cursor-pointer shrink-0"
                  />
                  <span className="text-[11px] leading-snug text-slate">
                    I agree to share my contact details to receive the payment
                    plan and cost sheet for {PROJECT_CONFIG.project.name}.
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
                      <span>Get Price Breakup</span>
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