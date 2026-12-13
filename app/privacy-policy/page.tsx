"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft, ShieldCheck } from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

export default function PrivacyPolicyPage() {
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
              <span>Data Protection &amp; Consent</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-onyx tracking-tight">
              Privacy Policy
            </h1>

            <p className="mt-3 text-xs sm:text-sm text-slate leading-relaxed">
              Applies to inquiry and brochure requests for{" "}
              <strong className="font-semibold text-onyx">
                {PROJECT_CONFIG.project.name}
              </strong>{" "}
              • UP RERA:{" "}
              <strong className="font-semibold text-gold-dark tabular-nums">
                {PROJECT_CONFIG.project.reraNumber}
              </strong>
            </p>
          </motion.div>

          {/* Policy Body */}
          <motion.article
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.08, ease: MOTION_EASE }}
            className="bg-surface border border-hairline rounded-md p-6 sm:p-10 space-y-7 text-xs sm:text-sm leading-relaxed text-slate shadow-2xs"
          >
            <section className="space-y-2.5">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-onyx">
                1. Information We Collect
              </h2>
              <p>
                When you submit an inquiry form, request a cost sheet, unlock a
                floor plan, or schedule a site visit on this website, we may
                collect your full name, phone number (with country code), email
                address, preferred unit configuration, and any notes you
                voluntarily provide.
              </p>
            </section>

            <section className="space-y-2.5 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-onyx">
                2. Explicit Consent &amp; How We Use Your Details
              </h2>
              <p>
                We collect and process your contact information only when you
                actively check the consent box on our forms. Your details are
                used to:
              </p>
              <ul className="list-disc pl-5 space-y-1.5">
                <li>
                  Share requested brochures, floor plans, pricing sheets, and
                  project updates for Godrej Golf Reserve.
                </li>
                <li>
                  Arrange callbacks, virtual walkthroughs, or guided site visits
                  in Sector DMIC-1, Greater Noida.
                </li>
                <li>
                  Respond to genuine buyer queries via phone call, SMS, email,
                  or WhatsApp.
                </li>
              </ul>
            </section>

            <section className="space-y-2.5 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-onyx">
                3. Data Sharing, Security &amp; Retention
              </h2>
              <p>
                We do not sell your personal data to unrelated third-party
                brokers. Information may be shared strictly with authorized
                sales representatives or relevant project coordination desks to
                fulfill your inquiry, and is protected using reasonable
                technical and administrative safeguards.
              </p>
            </section>

            <section className="space-y-2.5 pt-5 border-t border-hairline">
              <h2 className="font-serif text-xl sm:text-2xl font-semibold text-onyx">
                4. Your Choices &amp; Contact
              </h2>
              <p>
                You may request updates or ask to have your inquiry contact
                record removed from active outreach at any time by calling our
                sales desk at{" "}
                <a
                  href={PROJECT_CONFIG.contact.phoneHref}
                  className="font-semibold text-gold-dark hover:underline tabular-nums"
                >
                  {PROJECT_CONFIG.contact.phoneDisplay}
                </a>{" "}
                or reaching out via WhatsApp.
              </p>
            </section>
          </motion.article>
        </div>
      </main>

      <Footer />
    </div>
  );
}