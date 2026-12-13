"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

export default function TermsPage() {
  return (
    <div className="min-h-screen flex flex-col bg-canvas text-onyx">
      <Navbar />

      <main className="flex-1 pt-24 sm:pt-28 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          {/* Top Back Link */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: MOTION_EASE }}
            className="mb-6"
          >
            <Link
              href="/"
              className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.18em] text-slate hover:text-gold-dark transition-colors"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-gold" />
              <span>Back to Project Overview</span>
            </Link>
          </motion.div>

          {/* Header Card */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: MOTION_EASE }}
            className="bg-surface border border-hairline border-t-[3px] border-t-gold rounded-md p-6 sm:p-10 shadow-2xs mb-8 text-center sm:text-left"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-canvas border border-gold/40 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-dark mb-3">
              <ShieldCheck className="w-3.5 h-3.5 text-leaf" />
              <span>Website Usage Terms</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-onyx tracking-tight">
              Terms &amp; Conditions
            </h1>

            <p className="mt-3 text-xs sm:text-sm text-slate leading-relaxed">
              Terms governing access to{" "}
              <strong className="font-semibold text-onyx">
                {PROJECT_CONFIG.project.name}
              </strong>{" "}
              information • UP RERA:{" "}
              <strong className="font-semibold text-gold-dark tabular-nums">
                {PROJECT_CONFIG.project.reraNumber}
              </strong>
            </p>
          </motion.div>

          {/* Terms Body */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: MOTION_EASE }}
            className="bg-surface border border-hairline rounded-md p-6 sm:p-10 space-y-7 text-xs sm:text-sm leading-relaxed text-slate shadow-2xs"
          >
            <section className="space-y-2.5">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-onyx">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing or browsing this website and submitting an inquiry
                for{" "}
                <strong className="font-semibold text-onyx">
                  Godrej Golf Reserve
                </strong>{" "}
                (Sector DMIC-1, Greater Noida), you agree to use this site
                lawfully and solely for personal real estate research and
                information purposes.
              </p>
            </section>

            <section className="space-y-2.5 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-onyx">
                2. No Offer or Guarantee of Allotment
              </h2>
              <p>
                Nothing published on this website—including unit sizes,
                configurations (1, 2 &amp; 3 BHK), indicative prices, payment
                schedules, amenities lists, or possession targets (September
                2031)—constitutes a binding offer, warranty, or guaranteed
                inventory allotment. All transactions remain subject to statutory
                approvals, RERA records, and executed agreement documents.
              </p>
            </section>

            <section className="space-y-2.5 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-onyx">
                3. Intellectual Property
              </h2>
              <p>
                All page layouts, custom copy, and interface components on this
                portal are protected by applicable copyright and intellectual
                property laws. Brand marks, project titles, and project visuals
                belong to their respective lawful owners. Reproduction or
                commercial scraping without prior permission is prohibited.
              </p>
            </section>

            <section className="space-y-2.5 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-onyx">
                4. Jurisdiction &amp; Updates
              </h2>
              <p>
                These terms are governed by the laws of India, with jurisdiction
                subject to Gautam Buddh Nagar / Uttar Pradesh courts where
                applicable. We may update these terms periodically to reflect
                regulatory or operational updates.
              </p>
            </section>
          </motion.article>
        </div>
      </main>

      <Footer />
    </div>
  );
}