"use client";

import React, { useState } from "react";
import { useRouter } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  Phone,
  MessageSquareText,
  X,
  ArrowRight,
  Loader2,
  ShieldCheck,
} from "lucide-react";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

/* Official WhatsApp Green (#25D366) & Crisp White Vector SVG */
function OfficialWhatsAppSvg({ className = "w-5 h-5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 48 48"
      fill="none"
      className={className}
      aria-hidden="true"
    >
      <circle cx="24" cy="24" r="24" fill="#25D366" />
      <path
        fill="#FFFFFF"
        fillRule="evenodd"
        clipRule="evenodd"
        d="M34.2 13.8A14.25 14.25 0 0 0 24.08 9.6c-7.88 0-14.3 6.4-14.3 14.28 0 2.52.66 4.98 1.91 7.15L9.66 38.4l7.56-1.98a14.27 14.27 0 0 0 6.85 1.75h.01c7.88 0 14.3-6.4 14.3-14.28 0-3.82-1.48-7.41-4.18-10.09zm-10.12 21.96h-.01a11.85 11.85 0 0 1-6.04-1.65l-.43-.26-4.49 1.18 1.2-4.37-.28-.45a11.83 11.83 0 0 1-1.82-6.33c0-6.54 5.33-11.86 11.88-11.86 3.17 0 6.15 1.24 8.39 3.48a11.8 11.8 0 0 1 3.47 8.39c0 6.54-5.33 11.87-11.87 11.87zm6.51-8.88c-.36-.18-2.11-1.04-2.44-1.16-.33-.12-.57-.18-.8.18-.24.36-.92 1.16-1.13 1.4-.21.24-.42.27-.77.09-.36-.18-1.51-.56-2.87-1.77-1.06-.95-1.78-2.12-1.99-2.47-.21-.36-.02-.55.16-.73.16-.16.36-.42.54-.63.18-.21.24-.36.36-.6.12-.24.06-.45-.03-.63-.09-.18-.8-1.94-1.1-2.65-.29-.7-.59-.6-.8-.61l-.68-.01c-.24 0-.62.09-.95.45-.33.36-1.25 1.22-1.25 2.98s1.28 3.45 1.46 3.69c.18.24 2.52 3.84 6.1 5.39.85.37 1.52.59 2.04.75.85.27 1.63.23 2.25.14.69-.1 2.11-.86 2.41-1.7.3-.83.3-1.55.21-1.7-.09-.15-.33-.24-.68-.42z"
      />
    </svg>
  );
}

export default function FloatingActions() {
  const router = useRouter();
  const [modalOpen, setModalOpen] = useState(false);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    countryCode: "+91",
    phone: "",
  });
  const [consent, setConsent] = useState(false); // Intentionally NOT pre-checked
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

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
          source: "Floating Actions — Quick Enquiry",
        }),
      });

      if (res.ok) {
        setModalOpen(false);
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
      {/* =====================================================================
          1. DESKTOP VIEW: RIGHT-MIDDLE STICKY VERTICAL STACK (Hover Labels)
         ===================================================================== */}
      <aside
        aria-label="Quick Actions"
        className="hidden lg:flex fixed right-5 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3"
      >
        {/* Call Button (Golf Gold) */}
        <a
          href={PROJECT_CONFIG.contact.phoneHref}
          aria-label="Call Sales Desk"
          className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-surface hover:bg-gold border border-gold text-gold-dark hover:text-white shadow-lg transition-all duration-300 hover:-translate-x-0.5"
        >
          <Phone className="w-4 h-4 shrink-0" />
          <span className="pointer-events-none absolute right-14 px-3 py-1.5 rounded-md bg-surface border border-gold/50 text-onyx text-[11px] font-semibold tracking-[0.1em] tabular-nums whitespace-nowrap shadow-md opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-250">
            {PROJECT_CONFIG.contact.phoneDisplay}
          </span>
        </a>

        {/* WhatsApp SVG Button (Official Green & White SVG) */}
        <a
          href={PROJECT_CONFIG.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Chat on WhatsApp"
          className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-[#25D366] hover:bg-[#20bd5a] border-2 border-white shadow-lg transition-all duration-300 hover:-translate-x-0.5"
        >
          <OfficialWhatsAppSvg className="w-11 h-11" />
          <span className="pointer-events-none absolute right-14 px-3 py-1.5 rounded-md bg-surface border border-[#25D366]/50 text-onyx text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap shadow-md opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-250">
            WhatsApp
          </span>
        </a>

        {/* Enquire Form Trigger (Fairway Leaf Green) */}
        <button
          type="button"
          onClick={() => {
            setErrorMsg("");
            setModalOpen(true);
          }}
          aria-label="Open Enquiry Form"
          className="group relative flex items-center justify-center w-12 h-12 rounded-full bg-leaf hover:bg-leaf-dark border-2 border-white text-white shadow-lg transition-all duration-300 hover:-translate-x-0.5 cursor-pointer"
        >
          <MessageSquareText className="w-4 h-4 shrink-0" />
          <span className="pointer-events-none absolute right-14 px-3 py-1.5 rounded-md bg-surface border border-leaf/50 text-onyx text-[10px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap shadow-md opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0 transition-all duration-250">
            Enquire Now
          </span>
        </button>
      </aside>

      {/* =====================================================================
          2. MOBILE & TABLET VIEW: STICKY BOTTOM BAR (Call | Enquire | WhatsApp)
         ===================================================================== */}
      <div
        role="region"
        aria-label="Mobile Quick Actions"
        className="flex lg:hidden fixed bottom-0 inset-x-0 z-40 h-14 bg-surface/98 backdrop-blur-md border-t border-hairline shadow-[0_-6px_20px_-6px_rgba(17,17,17,0.14)]"
      >
        {/* 1. Call */}
        <a
          href={PROJECT_CONFIG.contact.phoneHref}
          className="flex-1 flex items-center justify-center gap-1.5 text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-dark active:bg-canvas transition-colors"
        >
          <Phone className="w-3.5 h-3.5 shrink-0" />
          <span>Call</span>
        </a>

        {/* 2. Enquire */}
        <button
          type="button"
          onClick={() => {
            setErrorMsg("");
            setModalOpen(true);
          }}
          className="flex-1 flex items-center justify-center gap-1.5 bg-leaf active:bg-leaf-dark text-white text-[11px] font-semibold uppercase tracking-[0.14em] transition-colors cursor-pointer"
        >
          <MessageSquareText className="w-3.5 h-3.5 shrink-0" />
          <span>Enquire</span>
        </button>

        {/* 3. WhatsApp (Official Green & White SVG) */}
        <a
          href={PROJECT_CONFIG.contact.whatsappHref}
          target="_blank"
          rel="noopener noreferrer"
          className="flex-1 flex items-center justify-center gap-1.5 bg-[#25D366] active:bg-[#20bd5a] text-white text-[11px] font-bold uppercase tracking-[0.12em] transition-colors"
        >
          <OfficialWhatsAppSvg className="w-4 h-4 shrink-0" />
          <span>WhatsApp</span>
        </a>
      </div>

      {/* =====================================================================
          3. CONNECTED ENQUIRY MODAL (Unchecked Consent Checkbox)
         ===================================================================== */}
      <AnimatePresence>
        {modalOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25, ease: MOTION_EASE }}
            onClick={() => setModalOpen(false)}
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
                onClick={() => setModalOpen(false)}
                aria-label="Close modal"
                className="absolute top-4 right-4 w-8 h-8 rounded-md border border-hairline text-slate hover:text-onyx hover:border-gold flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>

              <form onSubmit={handleSubmit} className="space-y-3.5">
                <div className="border-b border-hairline pb-3 pr-8">
                  <span className="block text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
                    Instant Callback Desk
                  </span>
                  <h3 className="mt-0.5 font-serif text-2xl font-semibold text-onyx">
                    Enquire Now
                  </h3>
                </div>

                <div>
                  <label
                    htmlFor="fa-name"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Full Name *
                  </label>
                  <input
                    id="fa-name"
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
                    htmlFor="fa-email"
                    className="block text-[10px] font-semibold uppercase tracking-[0.15em] text-slate mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="fa-email"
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
                    htmlFor="fa-phone"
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
                      id="fa-phone"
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
                  htmlFor="fa-consent"
                  className="flex items-start gap-2.5 pt-1 cursor-pointer select-none"
                >
                  <input
                    id="fa-consent"
                    type="checkbox"
                    checked={consent}
                    onChange={(e) => setConsent(e.target.checked)}
                    required
                    className="mt-0.5 h-3.5 w-3.5 rounded-[3px] border-hairline accent-leaf cursor-pointer shrink-0"
                  />
                  <span className="text-[11px] leading-snug text-slate">
                    I agree to share my contact details to receive details and
                    pricing for {PROJECT_CONFIG.project.name}.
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
                      <span>Get Instant Details</span>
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