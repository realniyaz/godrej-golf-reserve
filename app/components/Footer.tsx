"use client";

import React from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { MapPin, ShieldCheck, ArrowUp, ExternalLink } from "lucide-react";
import { PROJECT_CONFIG, MOTION_EASE } from "@/app/data/projectConfig";

function PhoneSvg({ className = "w-3.5 h-3.5" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={className}
      aria-hidden="true"
    >
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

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

const LEGAL_LINKS = [
  { label: "Disclaimer", href: "/disclaimer" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms" },
];

const REVEAL_VIEWPORT = { once: false, amount: 0.1 } as const;

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleAnchorClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <footer className="relative w-full bg-[#111513] text-[#F9F8F5] border-t border-gold/25 overflow-hidden">
      {/* Top Center-Drawn Gold Accent Hairline */}
      <motion.div
        initial={{ scaleX: 0 }}
        whileInView={{ scaleX: 1 }}
        viewport={REVEAL_VIEWPORT}
        transition={{ duration: 0.75, ease: MOTION_EASE }}
        className="h-[2px] w-full origin-center bg-gradient-to-r from-transparent via-gold to-transparent"
      />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-14 sm:pt-16 pb-24 lg:pb-10">
        {/* ===================================================================
            1. MAIN 4-COLUMN MASTER GRID
               (Centered on Mobile | Left-Aligned on Desktop)
           =================================================================== */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={REVEAL_VIEWPORT}
          transition={{ duration: 0.6, ease: MOTION_EASE }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 pb-10 border-b border-white/10 text-center lg:text-left"
        >
          {/* COLUMN 1 (4 Cols): Crisp White Logo Container + Partner Badge + Address */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start space-y-4">
            {/* Solid White Rounded Logo Container */}
            <div className="inline-flex items-center justify-center bg-white rounded-md px-4 py-2.5 shadow-md">
              <div className="relative h-9 w-40 sm:h-10 sm:w-44">
                <Image
                  src={PROJECT_CONFIG.project.logoPath}
                  alt={PROJECT_CONFIG.project.name}
                  fill
                  className="object-contain object-center"
                />
              </div>
            </div>

            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-white/[0.06] border border-gold/40 text-[10px] font-semibold uppercase tracking-[0.2em] text-gold-light">
              <ShieldCheck className="w-3.5 h-3.5 text-leaf shrink-0" />
              <span>Authorised Channel Partner</span>
            </span>

            <p className="text-xs sm:text-[13px] text-white/70 leading-relaxed max-w-sm">
              A 23.2-acre integrated residential township centered around a
              9-hole golf course—offering 1, 2 &amp; 3 BHK residences in Sector
              DMIC-1, Greater Noida.
            </p>

            <div className="inline-flex items-start justify-center lg:justify-start gap-2 text-xs text-white/70 max-w-sm">
              <MapPin className="w-4 h-4 text-gold-light shrink-0 mt-0.5" />
              <span>
                FHFJ+HP, Ghodi Bachheda, Sector DMIC-1, Greater Noida, UP 201310
              </span>
            </div>
          </div>

          {/* COLUMNS 2 & 3 (4 Cols Combined — Side-by-Side on Mobile) */}
          <div className="lg:col-span-4 grid grid-cols-2 gap-6 sm:gap-8 text-center lg:text-left">
            {/* Quick Navigation */}
            <div className="space-y-3.5">
              <h4 className="font-serif text-base font-semibold uppercase tracking-[0.14em] text-gold-light">
                Explore
              </h4>
              <ul className="space-y-2.5 text-xs font-medium text-white/75">
                {PROJECT_CONFIG.navLinks.map((link) => (
                  <li key={link.href}>
                    <a
                      href={link.href}
                      onClick={(e) => handleAnchorClick(e, link.href)}
                      className="hover:text-gold-light transition-colors inline-block"
                    >
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            {/* Legal & Compliance */}
            <div className="space-y-3.5">
              <h4 className="font-serif text-base font-semibold uppercase tracking-[0.14em] text-gold-light">
                Information
              </h4>
              <ul className="space-y-2.5 text-xs font-medium text-white/75">
                {LEGAL_LINKS.map((link) => (
                  <li suppressHydrationWarning key={link.href}>
                    <Link
                      href={link.href}
                      className="hover:text-gold-light transition-colors inline-block"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
                {/* <li>
                  <a
                    href={PROJECT_CONFIG.project.reraUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="hover:text-gold-light transition-colors inline-flex items-center gap-1"
                  >
                    <span>UP RERA Portal</span>
                    <ExternalLink className="w-3 h-3 text-gold-light" />
                  </a>
                </li> */}
              </ul>
            </div>
          </div>

          {/* COLUMN 4 (4 Cols): Official RERA Card & Sales Desk */}
          <div className="lg:col-span-4 flex flex-col items-center lg:items-start space-y-4">
            <h4 className="font-serif text-base font-semibold uppercase tracking-[0.14em] text-gold-light">
              Sales &amp; RERA Desk
            </h4>

            <div className="w-full max-w-sm bg-white/[0.04] border border-white/10 rounded-md p-4 space-y-2 text-xs text-white/75 text-center lg:text-left">
              <p>
                <span className="font-semibold text-white">UP RERA No.:</span>{" "}
                <span className="font-semibold text-gold-light tabular-nums">
                  {PROJECT_CONFIG.project.reraNumber}
                </span>
              </p>
              <p>
                <span className="font-semibold text-white">Possession:</span>{" "}
                {PROJECT_CONFIG.project.possession}
              </p>
              {/* <p>
                <span className="font-semibold text-white">RERA Portal:</span>{" "}
                <a
                  href={PROJECT_CONFIG.project.reraUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold-light underline underline-offset-2 transition-colors"
                >
                  www.up-rera.in
                </a>
              </p> */}
            </div>

            {/* Direct Call (Gold) & WhatsApp (Green) Buttons */}
            <div className="w-full max-w-sm grid grid-cols-2 gap-2.5">
              <a
                href={PROJECT_CONFIG.contact.phoneHref}
                className="group inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md border border-gold/70 bg-gold/10 hover:bg-gold text-gold-light hover:text-white text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 whitespace-nowrap"
              >
                <PhoneSvg className="w-3.5 h-3.5 shrink-0" />
                <span>Call Desk</span>
              </a>

              <a
                href={PROJECT_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-1.5 py-2.5 px-3 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-[11px] font-semibold uppercase tracking-[0.12em] transition-colors duration-300 whitespace-nowrap shadow-xs"
              >
                <WhatsAppSvg className="w-4 h-4 shrink-0" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </motion.div>

        {/* ===================================================================
            2. LEGAL DISCLAIMER BLOCK
           =================================================================== */}
        <div className="py-6 border-b border-white/10 text-center lg:text-left">
          <p className="text-[11px] leading-relaxed text-white/55">
            <strong className="font-semibold text-white/85">Disclaimer:</strong>{" "}
            {PROJECT_CONFIG.legal.disclaimer}
          </p>
        </div>

        {/* ===================================================================
            3. BOTTOM BAR: Static 2026 Copyright | Centered RERA | Back to Top
           =================================================================== */}
        <div className="pt-6 flex flex-col lg:flex-row items-center justify-between gap-4 text-[11px] text-white/65 text-center lg:text-left">
          <p>© 2026 Godrej Golf Reserve. All Rights Reserved.</p>

          <p className="font-semibold text-white/90 tabular-nums">
            UP RERA Reg. No.:{" "}
            <span className="text-gold-light">
              {PROJECT_CONFIG.project.reraNumber}
            </span>
          </p>

          <button
            type="button"
            onClick={scrollToTop}
            className="group inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-md border border-white/15 bg-white/[0.04] hover:border-gold hover:text-gold-light text-white/85 text-[10px] font-semibold uppercase tracking-[0.16em] transition-colors cursor-pointer"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 transition-transform duration-200 group-hover:-translate-y-0.5" />
          </button>
        </div>
      </div>
    </footer>
  );
}