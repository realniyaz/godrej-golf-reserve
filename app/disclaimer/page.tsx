"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck, ExternalLink } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

export default function DisclaimerPage() {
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
              <span>Legal &amp; RERA Disclosure</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-onyx tracking-tight">
              Disclaimer
            </h1>

            <p className="mt-3 text-xs sm:text-sm text-slate leading-relaxed">
              Project:{" "}
              <strong className="font-semibold text-onyx">
                {PROJECT_CONFIG.project.name}
              </strong>{" "}
              • UP RERA Registration No.:{" "}
              <strong className="font-semibold text-gold-dark tabular-nums">
                {PROJECT_CONFIG.project.reraNumber}
              </strong>{" "}
              (Dated {PROJECT_CONFIG.project.reraDate})
            </p>
          </motion.div>

          {/* Structured Legal Clauses */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: MOTION_EASE }}
            className="bg-surface border border-hairline rounded-md p-6 sm:p-10 space-y-7 text-xs sm:text-sm leading-relaxed text-slate shadow-2xs"
          >
            <section className="space-y-2.5">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-onyx">
                1. Informational &amp; Illustrative Nature
              </h2>
              <p>
                This website is operated as an informational and marketing
                portal for{" "}
                <strong className="font-semibold text-onyx">
                  Godrej Golf Reserve
                </strong>{" "}
                located at Plot No. RE-3, Sector DMIC-1, Greater Noida, Uttar
                Pradesh (91,135 sq. m. project land, leasehold from DMIC
                Integrated Industrial Township Greater Noida Limited). All
                visuals, floor plan schematics, 9-hole golf course renderings,
                and amenities descriptions are purely conceptual, illustrative,
                and for indicative purposes only. They do not constitute a
                formal legal offering, prospectus, or binding commitment.
              </p>
            </section>

            <section className="space-y-2.5 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-onyx">
                2. UP RERA &amp; Approvals
              </h2>
              <p>
                The project is registered under the Uttar Pradesh Real Estate
                Regulatory Authority (UP RERA) bearing Registration No.{" "}
                <strong className="font-semibold text-onyx tabular-nums">
                  {PROJECT_CONFIG.project.reraNumber}
                </strong>{" "}
                dated {PROJECT_CONFIG.project.reraDate}. Prospective buyers are
                advised to verify project status, approved plans, and statutory
                disclosures directly on the official UP RERA portal (
                <a
                  href={PROJECT_CONFIG.project.reraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gold-dark hover:underline inline-flex items-center gap-1 font-medium"
                >
                  <span>www.up-rera.in</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
                ) prior to making any booking or financial commitment.
              </p>
            </section>

            <section className="space-y-2.5 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-onyx">
                3. Pricing, Availability &amp; Allotment Terms
              </h2>
              <p>
                Indicative starting prices (including ₹1.35 Cr* onwards as
                referenced on the developer listing and configuration price
                lists) and target possession timelines (September 2031) are
                subject to availability, revision, and change without prior
                notice. GST, PLC, AMC, IFMS, stamp duty, registration, and
                other statutory or maintenance charges are additional. Final
                terms of allotment, sale, or sub-lease are governed strictly by
                the application form, allotment letter, agreement for
                sub-lease / sub-lease deed, sanctioned building plans, and
                applicable occupation certificates.
              </p>
            </section>

            <section className="space-y-2.5 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-onyx">
                4. Independent Buyer Due Diligence
              </h2>
              <p>
                Travel times and proximity figures to landmarks such as Noida
                International Airport (Jewar), Yamuna Expressway, Pari Chowk,
                and educational or healthcare institutions are approximate
                estimates based on mapping data under normal traffic conditions.
                Viewers and prospective buyers should exercise independent
                discretion and seek legal or financial advice before taking any
                property decision.
              </p>
            </section>
          </motion.article>
        </div>
      </main>

      <Footer />
    </div>
  );
}