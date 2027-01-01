"use client";

import React, { useRef } from "react";
import { motion, useInView, useReducedMotion } from "motion/react";

const QUOTE_WORDS =
  "“Quiet tailoring leaves room for pure silk, warm wool, and supple leather to speak for decades.”".split(
    " "
  );

export function HandwrittenManifesto() {
  const sectionRef = useRef<HTMLElement>(null);
  const inView = useInView(sectionRef, { once: true, amount: 0.35 });
  const prefersReduced = useReducedMotion();

  const shouldShow = prefersReduced || inView;
  const wordStep = 0.11;
  const flourishDelay = QUOTE_WORDS.length * wordStep + 0.15;

  return (
    <section
      ref={sectionRef}
      aria-label="Maison Maré house note"
      className="bg-[var(--oxblood)] py-16 text-[#FBF8F3] sm:py-24"
    >
      <div className="mx-auto grid max-w-[1400px] grid-cols-1 gap-8 px-4 sm:px-6 lg:grid-cols-12 lg:items-center lg:px-8">
        <div className="lg:col-span-7">
          <motion.p
            initial={prefersReduced ? false : { opacity: 0, y: 6 }}
            animate={shouldShow ? { opacity: 1, y: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-xs font-medium text-[#E6C78A]"
          >
            Maison Maré, Milan
          </motion.p>

          <h2 className="font-display mt-3 text-[clamp(1.85rem,4.2vw,3.15rem)] font-light italic leading-[1.18] text-[#FBF8F3]">
            {QUOTE_WORDS.map((word, idx) => (
              <span
                key={`${word}-${idx}`}
                className="relative mr-[0.26em] inline-block align-baseline"
              >
                {/* Ghost word keeps wrapping and line height 100% locked across all viewports */}
                <span aria-hidden="true" className="invisible select-none">
                  {word}
                </span>

                {/* Smooth left-to-right fountain-pen ink reveal per word */}
                <motion.span
                  initial={
                    prefersReduced
                      ? false
                      : { clipPath: "inset(-12% 100% -12% -6%)", opacity: 0.3 }
                  }
                  animate={
                    shouldShow
                      ? { clipPath: "inset(-12% -14% -12% -6%)", opacity: 1 }
                      : { clipPath: "inset(-12% 100% -12% -6%)", opacity: 0.3 }
                  }
                  transition={{
                    duration: prefersReduced ? 0 : 0.44,
                    delay: prefersReduced ? 0 : idx * wordStep,
                    ease: [0.25, 0.1, 0.25, 1],
                  }}
                  className="absolute inset-0 inline-block will-change-[clip-path]"
                >
                  {word}
                </motion.span>
              </span>
            ))}
          </h2>

          {/* Animated Antique Gold Calligraphic Signature Flourish */}
          <svg
            viewBox="0 0 320 26"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
            aria-hidden="true"
            className="mt-3 h-5 w-48 sm:w-64 text-[#E6C78A]"
          >
            <motion.path
              d="M3 16.5C58 10.5 138 6.5 224 10.5C259 12.1 292 10.5 316 5.5"
              stroke="currentColor"
              strokeWidth="1.35"
              strokeLinecap="round"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={
                shouldShow
                  ? { pathLength: 1, opacity: 0.9 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{
                pathLength: {
                  duration: prefersReduced ? 0 : 0.9,
                  delay: prefersReduced ? 0 : flourishDelay,
                  ease: [0.22, 1, 0.36, 1],
                },
                opacity: { duration: 0.2, delay: prefersReduced ? 0 : flourishDelay },
              }}
            />
            <motion.path
              d="M174 20.5C208 17.5 244 16.5 276 18"
              stroke="currentColor"
              strokeWidth="1"
              strokeLinecap="round"
              initial={prefersReduced ? false : { pathLength: 0, opacity: 0 }}
              animate={
                shouldShow
                  ? { pathLength: 1, opacity: 0.55 }
                  : { pathLength: 0, opacity: 0 }
              }
              transition={{
                pathLength: {
                  duration: prefersReduced ? 0 : 0.55,
                  delay: prefersReduced ? 0 : flourishDelay + 0.45,
                  ease: [0.22, 1, 0.36, 1],
                },
                opacity: { duration: 0.2, delay: prefersReduced ? 0 : flourishDelay + 0.42 },
              }}
            />
          </svg>
        </div>

        {/* Right-side specs hidden completely on mobile so the quote stands calm and uncluttered */}
        <dl className="hidden lg:col-span-5 lg:grid lg:grid-cols-3 lg:gap-4 lg:border-l lg:border-white/20 lg:pl-8">
          <div>
            <dt className="text-xs font-medium text-[#E6C78A]">
              Natural fabrics
            </dt>
            <dd className="font-display mt-1 text-2xl font-medium">Silk, wool, cashmere</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#E6C78A]">
              Small batches
            </dt>
            <dd className="font-display mt-1 text-2xl font-medium">Runs of 40 pieces</dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#E6C78A]">
              Hardware care
            </dt>
            <dd className="font-display mt-1 text-2xl font-medium">5-year repair</dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
