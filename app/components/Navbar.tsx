"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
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
    <svg viewBox="0 0 32 32" fill="currentColor" className={className} aria-hidden="true">
      <path d="M16.004 3.2c-7.06 0-12.8 5.74-12.8 12.8 0 2.256.59 4.458 1.71 6.398L3.1 28.9l6.684-1.754a12.74 12.74 0 0 0 6.22 1.614h.006c7.058 0 12.798-5.74 12.798-12.8 0-3.42-1.332-6.636-3.75-9.054A12.716 12.716 0 0 0 16.004 3.2zm0 23.404h-.004a10.6 10.6 0 0 1-5.404-1.48l-.388-.23-3.966 1.04 1.058-3.866-.252-.402a10.585 10.585 0 0 1-1.624-5.666c0-5.856 4.764-10.62 10.624-10.62 2.836 0 5.502 1.106 7.506 3.112a10.548 10.548 0 0 1 3.11 7.512c0 5.856-4.766 10.6-10.66 10.6zm5.826-7.946c-.32-.16-1.89-.932-2.182-1.038-.292-.106-.506-.16-.718.16-.214.32-.826 1.038-1.012 1.252-.186.212-.372.24-.692.08-.32-.16-1.35-.498-2.572-1.588-.95-.848-1.592-1.894-1.778-2.214-.186-.32-.02-.492.14-.652.144-.144.32-.372.48-.56.16-.186.212-.32.32-.532.106-.214.052-.4-.026-.56-.08-.16-.718-1.732-.984-2.372-.26-.622-.524-.538-.718-.548l-.612-.01c-.214 0-.56.08-.852.4-.292.32-1.118 1.092-1.118 2.664s1.144 3.09 1.304 3.304c.16.212 2.252 3.438 5.456 4.822.762.33 1.356.526 1.82.674.766.244 1.462.21 2.012.128.614-.092 1.89-.772 2.156-1.518.266-.746.266-1.384.186-1.518-.08-.132-.292-.212-.612-.372z" />
    </svg>
  );
}

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeHash, setActiveHash] = useState("");

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 16);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileMenuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    if (href === "/") {
      e.preventDefault();
      setActiveHash("");
      setMobileMenuOpen(false);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (href.startsWith("#")) {
      const target = document.querySelector(href);
      if (target) {
        e.preventDefault();
        setActiveHash(href);
        setMobileMenuOpen(false);
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 bg-surface/95 backdrop-blur-md border-b border-hairline transition-all duration-300 ${
          isScrolled
            ? "h-16 shadow-[0_6px_24px_-12px_rgba(17,17,17,0.1)]"
            : "h-[68px]"
        }`}
      >
        <div className="max-w-7xl mx-auto h-full px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* 1. LEFT: FULL-COLOR LOGO DIRECTLY ON CLEAN WHITE */}
          <div className="flex items-center justify-start">
            <Link
              href="/"
              onClick={(e) => handleNavClick(e, "/")}
              aria-label={`${PROJECT_CONFIG.project.name} Home`}
              className="inline-flex items-center focus:outline-none"
            >
              <div className="relative h-9 w-36 sm:h-10 sm:w-44 transition-opacity duration-200 hover:opacity-85">
                <Image
                  src={PROJECT_CONFIG.project.logoPath}
                  alt={PROJECT_CONFIG.project.name}
                  fill
                  priority
                  className="object-contain object-left"
                />
              </div>
            </Link>
          </div>

          {/* 2. CENTER: CRISP NAVIGATION LINKS (DESKTOP) */}
          <nav
             aria-label="Primary Navigation"
                className="hidden lg:flex items-center justify-center gap-5 xl:gap-8"
            >
            {PROJECT_CONFIG.navLinks.map((item) => {
              const isActive = activeHash === item.href;
              return (
                <a
                  key={item.href}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`group relative py-1 text-[11px] uppercase tracking-[0.18em] font-semibold whitespace-nowrap transition-colors duration-200 ${
                    isActive ? "text-gold-dark" : "text-slate hover:text-onyx"
                  }`}
                >
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-[1.5px] bg-gold transition-all duration-300 ease-out ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </a>
              );
            })}
          </nav>

          {/* 3. RIGHT: CALL (GOLD) & WHATSAPP (GREEN) — ZERO BLACK */}
          <div className="hidden lg:flex items-center justify-end gap-2.5">
            {/* Call Button: Clean White + Gold Border -> Warm Golf Gold Fill */}
            <a
              href={PROJECT_CONFIG.contact.phoneHref}
              className="group inline-flex items-center gap-2 h-9 px-3.5 rounded-md border border-gold/55 bg-canvas hover:bg-gold text-onyx hover:text-white hover:border-gold text-[11px] font-semibold tracking-[0.08em] tabular-nums whitespace-nowrap transition-all duration-300"
            >
              <PhoneSvg className="w-3.5 h-3.5 text-gold-dark group-hover:text-white transition-colors duration-300 shrink-0" />
              <span>{PROJECT_CONFIG.contact.phoneDisplay}</span>
            </a>

            {/* WhatsApp Button: Vibrant Official Green -> Deep Green */}
            <a
              href={PROJECT_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 h-9 px-4 rounded-md bg-[#16A34A] hover:bg-[#15803D] text-white text-[11px] font-semibold uppercase tracking-[0.14em] whitespace-nowrap shadow-xs transition-all duration-300 hover:-translate-y-[1px]"
            >
              <WhatsAppSvg className="w-4 h-4 text-white transition-transform duration-300 group-hover:scale-110 shrink-0" />
              <span>WhatsApp</span>
            </a>
          </div>

          {/* 4. MOBILE & TABLET CONTROLS (UNIFORM 36x36 ALIGNMENT, ZERO BLACK) */}
          <div className="flex lg:hidden items-center gap-2">
            <a
              href={PROJECT_CONFIG.contact.phoneHref}
              aria-label="Call Sales Desk"
              className="flex items-center justify-center w-9 h-9 rounded-md border border-gold/50 bg-canvas text-gold-dark active:scale-95 transition-transform"
            >
              <PhoneSvg className="w-4 h-4" />
            </a>

            <a
              href={PROJECT_CONFIG.contact.whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="flex items-center justify-center w-9 h-9 rounded-md bg-[#16A34A] text-white active:scale-95 transition-transform"
            >
              <WhatsAppSvg className="w-4 h-4" />
            </a>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="flex flex-col items-center justify-center w-9 h-9 rounded-md border border-hairline bg-surface text-onyx cursor-pointer"
            >
              <motion.span
                animate={
                  mobileMenuOpen ? { rotate: 45, y: 3.5 } : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.2, ease: MOTION_EASE }}
                className="block w-4 h-[1.5px] bg-gold-dark mb-1"
              />
              <motion.span
                animate={
                  mobileMenuOpen
                    ? { rotate: -45, y: -3.5 }
                    : { rotate: 0, y: 0 }
                }
                transition={{ duration: 0.2, ease: MOTION_EASE }}
                className="block w-4 h-[1.5px] bg-gold-dark"
              />
            </button>
          </div>
        </div>
      </header>

      {/* 5. MOBILE DRAWER */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            key="mobile-nav-drawer"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.28, ease: MOTION_EASE }}
            className="fixed inset-0 z-40 lg:hidden bg-surface pt-24 pb-8 px-6 flex flex-col justify-between overflow-y-auto"
          >
            <nav className="divide-y divide-hairline border-y border-hairline my-auto">
              {PROJECT_CONFIG.navLinks.map((item, idx) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  initial={{ opacity: 0, x: -10 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{
                    delay: 0.04 * idx,
                    duration: 0.25,
                    ease: MOTION_EASE,
                  }}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className="py-4 flex items-center justify-between font-serif text-lg tracking-[0.12em] uppercase text-onyx hover:text-gold-dark transition-colors"
                >
                  <span>{item.label}</span>
                  <span className="text-xs text-gold">→</span>
                </motion.a>
              ))}
            </nav>

            <div className="pt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={PROJECT_CONFIG.contact.phoneHref}
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-md border border-gold bg-canvas text-gold-dark text-xs font-semibold uppercase tracking-[0.14em] tabular-nums"
              >
                <PhoneSvg className="w-4 h-4 text-gold-dark" />
                <span>{PROJECT_CONFIG.contact.phoneDisplay}</span>
              </a>

              <a
                href={PROJECT_CONFIG.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 py-3.5 px-4 rounded-md bg-[#16A34A] text-white text-xs font-semibold uppercase tracking-[0.14em]"
              >
                <WhatsAppSvg className="w-4 h-4 text-white" />
                <span>WhatsApp Brochure</span>
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}