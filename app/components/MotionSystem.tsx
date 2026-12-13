"use client";

import React, { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useSpring,
  HTMLMotionProps,
} from "framer-motion";
import { MOTION_EASE } from "@/app/data/projectConfig";

/* ============================================================================
   1. TOP SCROLL PROGRESS BAR (Vibrant Fairway -> Brass Hairline)
   ============================================================================ */
export function ScrollProgressBar() {
  const { scrollYProgress } = useScroll();
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 180,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <motion.div
      style={{ scaleX }}
      className="fixed top-0 left-0 right-0 h-[2.5px] bg-gradient-to-r from-fairway via-fairway-bright to-brass origin-left z-[60] pointer-events-none"
    />
  );
}

/* ============================================================================
   2. SECTION STAGE (Scroll-Linked Enter & Exit Transition Between Sections)
   ============================================================================ */
interface SectionStageProps {
  id?: string;
  children: React.ReactNode;
  className?: string;
  /** Set true on Hero so it starts at full opacity without waiting for scroll */
  immediate?: boolean;
}

export function SectionStage({
  id,
  children,
  className = "",
  immediate = false,
}: SectionStageProps) {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // Smooth spring physics for buttery scroll-linked enter & exit
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 140,
    damping: 26,
    mass: 0.4,
  });

  // Enters smoothly (0 -> 0.14), stays razor-sharp (0.14 -> 0.86), exits cleanly (0.86 -> 1)
  const opacity = useTransform(
    smoothProgress,
    immediate ? [0, 0.82, 1] : [0, 0.14, 0.86, 1],
    immediate ? [1, 1, 0.35] : [0.25, 1, 1, 0.35]
  );

  const y = useTransform(
    smoothProgress,
    immediate ? [0, 0.85, 1] : [0, 0.14, 0.86, 1],
    immediate ? [0, 0, -24] : [36, 0, 0, -24]
  );

  const scale = useTransform(
    smoothProgress,
    immediate ? [0, 0.85, 1] : [0, 0.14, 0.86, 1],
    immediate ? [1, 1, 0.985] : [0.985, 1, 1, 0.985]
  );

  return (
    <motion.section
      ref={sectionRef}
      id={id}
      style={{ opacity, y, scale }}
      className={`relative w-full will-change-transform ${className}`}
    >
      {children}
    </motion.section>
  );
}

/* ============================================================================
   3. REVEAL MASK (Editorial Baseline Slide-Up for Headings & Eyebrows)
   ============================================================================ */
interface RevealMaskProps {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}

export function RevealMask({
  children,
  delay = 0,
  className = "",
}: RevealMaskProps) {
  return (
    <div className={`overflow-hidden ${className}`}>
      <motion.div
        initial={{ y: "105%", opacity: 0 }}
        whileInView={{ y: "0%", opacity: 1 }}
        viewport={{ once: false, amount: 0.25 }}
        transition={{
          duration: 0.65,
          delay,
          ease: MOTION_EASE,
        }}
      >
        {children}
      </motion.div>
    </div>
  );
}

/* ============================================================================
   4. STAGGER GRID & ITEM (Enter & Exit Staggered Cards / Specs)
   ============================================================================ */
interface StaggerGridProps extends HTMLMotionProps<"div"> {
  children: React.ReactNode;
  className?: string;
  staggerDelay?: number;
}

export function StaggerGrid({
  children,
  className = "",
  staggerDelay = 0.08,
  ...rest
}: StaggerGridProps) {
  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: false, amount: 0.15 }}
      variants={{
        hidden: {},
        visible: {
          transition: {
            staggerChildren: staggerDelay,
            delayChildren: 0.04,
          },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

export function StaggerItem({
  children,
  className = "",
  ...rest
}: HTMLMotionProps<"div"> & { children: React.ReactNode }) {
  return (
    <motion.div
      variants={{
        hidden: { opacity: 0, y: 22 },
        visible: {
          opacity: 1,
          y: 0,
          transition: { duration: 0.52, ease: MOTION_EASE },
        },
      }}
      className={className}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/* ============================================================================
   5. IMAGE CURTAIN (Architectural Wipe + Subtle Camera Settle)
   ============================================================================ */
interface ImageCurtainProps {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}

export function ImageCurtain({
  children,
  className = "",
  delay = 0,
}: ImageCurtainProps) {
  return (
    <div className={`relative overflow-hidden ${className}`}>
      {/* Image scales down gently into crisp focus */}
      <motion.div
        initial={{ scale: 1.07 }}
        whileInView={{ scale: 1 }}
        viewport={{ once: false, amount: 0.2 }}
        transition={{ duration: 0.9, delay, ease: MOTION_EASE }}
        className="w-full h-full"
      >
        {children}
      </motion.div>

      {/* Sleek Fairway Curtain Wipe */}
      <motion.div
        initial={{ scaleY: 1 }}
        whileInView={{ scaleY: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{ duration: 0.72, delay, ease: MOTION_EASE }}
        style={{ originY: 0 }}
        className="absolute inset-0 bg-fairway z-10 pointer-events-none"
      />
    </div>
  );
}

/* ============================================================================
   6. ANIMATED BRASS DIVIDER (Center-Outward Draw Between Sections)
   ============================================================================ */
export function AnimatedDivider({ className = "" }: { className?: string }) {
  return (
    <div className={`w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ${className}`}>
      <motion.div
        initial={{ scaleX: 0, opacity: 0 }}
        whileInView={{ scaleX: 1, opacity: 1 }}
        viewport={{ once: false, amount: 0.6 }}
        transition={{ duration: 0.75, ease: MOTION_EASE }}
        className="section-divider origin-center"
      />
    </div>
  );
}