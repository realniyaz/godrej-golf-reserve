"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { MOTION_EASE } from "@/app/data/projectConfig";

export default function PageIntro() {
  const [showIntro, setShowIntro] = useState(false);

  useEffect(() => {
    const hasSeen = sessionStorage.getItem("ggr_intro_seen");
    if (!hasSeen) {
      setShowIntro(true);
      sessionStorage.setItem("ggr_intro_seen", "true");
      const timer = setTimeout(() => setShowIntro(false), 1150);
      return () => clearTimeout(timer);
    }
  }, []);

  return (
    <AnimatePresence>
      {showIntro && (
        <motion.div
          initial={{ y: 0 }}
          exit={{
            y: "-100%",
            transition: { duration: 0.7, ease: MOTION_EASE },
          }}
          className="fixed inset-0 z-[100] bg-canvas flex flex-col items-center justify-center px-6 pointer-events-none"
        >
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.55, ease: MOTION_EASE }}
            className="flex flex-col items-center gap-4"
          >
            <div className="relative w-64 sm:w-80 h-20">
              <Image
                src="/images/logo.png"
                alt="Godrej Golf Reserve Greater Noida"
                fill
                priority
                className="object-contain"
              />
            </div>

            {/* Sleek Fairway -> Brass Progress Hairline */}
            <div className="w-40 h-[2px] bg-hairline overflow-hidden">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.9, ease: MOTION_EASE }}
                className="w-full h-full bg-gradient-to-r from-fairway via-fairway-bright to-brass"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}