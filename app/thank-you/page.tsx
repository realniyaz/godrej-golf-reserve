"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  CheckCircle2,
  Phone,
  Mail,
  ArrowLeft,
  ShieldCheck,
  ArrowRight,
} from "lucide-react";
import Navbar from "@/app/components/Navbar";
import Footer from "@/app/components/Footer";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

function WhatsAppSvg({ className = "w-4 h-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="currentColor"
      className={className}
      aria-hidden="true"
    >
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.1 28.9l6.684-1.754a12.74 12.74 0 0 0 6.22 1.614h.006c7.058 0 12.798-5.74 12.798-12.8 0-3.42-1.332-6.636-3.75-9.054A12.716 12.716 0 0 0 16.004 3.2zm0 23.404h-.004a10.6 10.6 0 0 1-5.404-1.48l-.388-.23-3.966 1.04 1.058-3.866-.252-.402a10.585 10.585 0 0 1-1.624-5.666c0-5.856 4.764-10.62 10.624-10.62 2.836 0 5.502 1.106 7.506 3.112a10.548 10.548 0 0 1 3.11 7.512c0 5.856-4.766 10.6-10.66 10.6zm5.826-7.946c-.32-.16-1.89-.932-2.182-1.038-.292-.106-.506-.16-.718.16-.214.32-.826 1.038-1.012 1.252-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.56.16-.186.212-.32.32-.532.106-.214.052-.4-.026-.56-.08-.16-.718-1.732-.984-2.372-.26-.622-.524-.538-.718-.548l-.612-.01c-.214 0-.56.08-.852.4-.292.32-1.118 1.092-1.118 2.664s1.144 3.09 1.304 3.304c.16.212 2.252 3.438 5.456 4.822.762.33 1.356.526 1.82.674.766.244 1.462.21 2.012.128.614-.092 1.89-.772 2.156-1.518.266-.746.266-1.384.186-1.518-.08-.132-.292-.212-.612-.372z" />
    </svg>
  );
}

const DESK_EMAIL = "realtyfmleads@gmail.com";

export default function ThankYouPage() {
  const prefilledWhatsappUrl = `https://wa.me/${
    PROJECT_CONFIG.contact.whatsappNumber
  }?text=${encodeURIComponent(
    "Hi! I just submitted an enquiry for Godrej Golf Reserve, Sector DMIC-1, Greater Noida. Please share the latest cost sheet, brochure, and floor plans."
  )}`;

  return (
    <div className="min-h-screen flex flex-col bg-canvas text-onyx">
      <Navbar />

      <main className="flex-1 pt-24 sm:pt-32 pb-16 sm:pb-24 px-4 sm:px-6 lg:px-8 flex items-center justify-center">
        <motion.div
          initial={{ opacity: 0, y: 22, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.6, ease: MOTION_EASE }}
          className="max-w-xl w-full bg-surface border border-hairline border-t-[3px] border-t-gold rounded-md p-6 sm:p-10 text-center shadow-[0_18px_48px_-18px_rgba(17,17,17,0.14)] space-y-6"
        >
          {/* Confirmed Check Crest */}
          <motion.div
            initial={{ scale: 0.85, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.08, ease: MOTION_EASE }}
            className="w-16 h-16 mx-auto rounded-full bg-leaf/10 border border-leaf/35 flex items-center justify-center text-leaf-dark"
          >
            <CheckCircle2 className="w-8 h-8" />
          </motion.div>

          {/* Eyebrow & Headline */}
          <div className="space-y-2">
            <div className="inline-flex items-center justify-center gap-2 px-3.5 py-1 rounded-full bg-canvas border border-gold/45 text-[10px] font-semibold uppercase tracking-[0.22em] text-gold-dark">
              <span>Enquiry Confirmed</span>
            </div>

            <h1 className="font-serif text-3xl sm:text-4xl lg:text-[42px] font-semibold text-onyx tracking-tight leading-tight">
              Thank You for Connecting
            </h1>

            <p className="text-xs sm:text-sm text-slate leading-relaxed max-w-md mx-auto">
              Your request for{" "}
              <strong className="font-semibold text-onyx">
                {PROJECT_CONFIG.project.name}
              </strong>{" "}
              ({PROJECT_CONFIG.project.locationShort}) has been received. Our
              property advisor will share the brochure, cost sheet, and layout
              details shortly.
            </p>
          </div>

          {/* Direct Call & Email Desk Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-left">
            <a
              href={PROJECT_CONFIG.contact.phoneHref}
              className="group flex items-center gap-3 p-3.5 rounded-md bg-canvas border border-hairline hover:border-gold transition-colors"
            >
              <span className="w-9 h-9 rounded-full bg-surface border border-gold/40 flex items-center justify-center text-gold-dark group-hover:bg-gold group-hover:text-white transition-colors shrink-0">
                <Phone className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-slate">
                  Direct Call
                </span>
                <span className="block text-xs font-semibold text-onyx tabular-nums truncate">
                  {PROJECT_CONFIG.contact.phoneDisplay}
                </span>
              </div>
            </a>

            <a
              href={`mailto:${DESK_EMAIL}`}
              className="group flex items-center gap-3 p-3.5 rounded-md bg-canvas border border-hairline hover:border-gold transition-colors"
            >
              <span className="w-9 h-9 rounded-full bg-surface border border-gold/40 flex items-center justify-center text-gold-dark group-hover:bg-gold group-hover:text-white transition-colors shrink-0">
                <Mail className="w-4 h-4" />
              </span>
              <div className="min-w-0">
                <span className="block text-[9px] font-semibold uppercase tracking-[0.16em] text-slate">
                  Sales Desk Email
                </span>
                <span className="block text-xs font-semibold text-onyx truncate">
                  {DESK_EMAIL}
                </span>
              </div>
            </a>
          </div>

          {/* Primary Action Buttons (Zero Black) */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center gap-3 pt-1">
            <a
              href={prefilledWhatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-[11px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap shadow-xs transition-colors duration-300"
            >
              <WhatsAppSvg className="w-4 h-4 text-white shrink-0" />
              <span>Chat on WhatsApp</span>
              <ArrowRight className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </a>

            <Link
              href="/"
              className="group flex-1 inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-md bg-leaf hover:bg-leaf-dark text-white text-[11px] font-semibold uppercase tracking-[0.16em] whitespace-nowrap shadow-xs transition-colors duration-300"
            >
              <ArrowLeft className="w-3.5 h-3.5 shrink-0 transition-transform duration-300 group-hover:-translate-x-1" />
              <span>Return to Home</span>
            </Link>
          </div>

          {/* UP RERA Footer Note */}
          <div className="pt-4 border-t border-hairline flex items-center justify-center gap-1.5 text-[10px] text-slate tabular-nums">
            <ShieldCheck className="w-3.5 h-3.5 text-leaf shrink-0" />
            <span>UP RERA Reg. No.: {PROJECT_CONFIG.project.reraNumber}</span>
          </div>
        </motion.div>
      </main>

      <Footer />
    </div>
  );
}