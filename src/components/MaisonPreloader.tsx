"use client";

import React, { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";

const SESSION_KEY = "mare_intro_seen_v1";

export function MaisonPreloader() {
  const prefersReduced = useReducedMotion();
  const [phase, setPhase] = useState<"active" | "exiting" | "done">("active");

  useEffect(() => {
    if (prefersReduced) {
      setPhase("done");
      return;
    }

    try {
      if (window.sessionStorage.getItem(SESSION_KEY) === "1") {
        setPhase("done");
        return;
      }
    } catch {
      // Safe fallback when sessionStorage is unavailable.
    }

    const exitTimer = window.setTimeout(() => {
      setPhase("exiting");
      try {
        window.sessionStorage.setItem(SESSION_KEY, "1");
        document.documentElement.setAttribute("data-intro", "done");
      } catch {
        // Ignore storage restrictions.
      }
    }, 1650);

    const doneTimer = window.setTimeout(() => {
      setPhase("done");
    }, 2350);

    return () => {
      window.clearTimeout(exitTimer);
      window.clearTimeout(doneTimer);
    };
  }, [prefersReduced]);

  if (phase === "done" || prefersReduced) return null;

  return (
    <motion.div
      key="mare-curtain"
      aria-hidden="true"
      initial={{ y: "0%" }}
      animate={phase === "exiting" ? { y: "-100%" } : { y: "0%" }}
      transition={{ duration: 0.68, ease: [0.77, 0, 0.175, 1] }}
      className={`mare-preloader fixed inset-0 z-[100] flex flex-col items-center justify-center bg-[#120D0B] text-[#FBF8F3] motion-reduce:hidden ${
        phase === "exiting" ? "pointer-events-none" : ""
      }`}
    >
      {/* Subtle warm Venetian Oxblood radial wash */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          background:
            "radial-gradient(circle at 50% 48%, rgba(74, 14, 28, 0.65) 0%, rgba(18, 13, 11, 0) 62%)",
        }}
      />

      <motion.div
        animate={phase === "exiting" ? { opacity: 0, y: -18 } : { opacity: 1, y: 0 }}
        transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        {/* Animated Diamond Venetian M Monogram Crest */}
        <svg
          width="58"
          height="58"
          viewBox="0 0 28 28"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="text-[#FBF8F3]"
        >
          <motion.path
            d="M14 1.5L26.5 14L14 26.5L1.5 14L14 1.5Z"
            stroke="#C9A461"
            strokeWidth="0.9"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
          />
          <motion.path
            d="M9.5 18.5V9.5L14 15L18.5 9.5V18.5"
            stroke="currentColor"
            strokeWidth="1.25"
            strokeLinecap="square"
            strokeLinejoin="miter"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.14, ease: [0.22, 1, 0.36, 1] }}
          />
        </svg>

        {/* Masked Display Wordmark Reveal */}
        <div className="mt-5 overflow-hidden">
          <motion.p
            initial={{ y: "105%", opacity: 0 }}
            animate={{ y: "0%", opacity: 1 }}
            transition={{ duration: 0.55, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
            className="font-display text-3xl font-medium tracking-[0.22em] text-[#FBF8F3] sm:text-4xl"
          >
            MAISON MARÉ
          </motion.p>
        </div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.8 }}
          transition={{ duration: 0.4, delay: 0.42 }}
          className="mt-2 font-display text-sm italic tracking-[0.06em] text-[#E6C78A]"
        >
          Milano
        </motion.p>

        {/* Fine Antique Gold Hairline Thread */}
        <div className="mt-6 h-[1px] w-36 overflow-hidden bg-white/15">
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: 1.25, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="h-full w-full origin-left bg-[#C9A461]"
          />
        </div>
      </motion.div>
    </motion.div>
  );
}
