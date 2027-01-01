"use client";

import React, { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, ArrowUpRight } from "lucide-react";
import { SALON_FIT_NOTES } from "@/data/products";

export function ClientFitNotes() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = SALON_FIT_NOTES[activeIdx] ?? SALON_FIT_NOTES[0];

  const handleStep = (dir: -1 | 1) => {
    setActiveIdx((prev) => (prev + dir + SALON_FIT_NOTES.length) % SALON_FIT_NOTES.length);
  };

  return (
    <section
      aria-labelledby="fit-notes-heading"
      className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
    >
      <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-[var(--accent)]">
            Client fitting notes
          </p>
          <h2
            id="fit-notes-heading"
            className="font-display mt-2 text-4xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-5xl"
          >
            How the pieces wear in real life.
          </h2>
        </div>

        <div className="flex items-center gap-2">
          <span className="tabular mr-2 text-xs text-[var(--muted)]">
            {activeIdx + 1} of {SALON_FIT_NOTES.length}
          </span>
          <button
            type="button"
            onClick={() => handleStep(-1)}
            aria-label="Previous client fitting note"
            className="btn-press inline-flex h-11 w-11 items-center justify-center border border-[var(--border-strong)] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          </button>
          <button
            type="button"
            onClick={() => handleStep(1)}
            aria-label="Next client fitting note"
            className="btn-press inline-flex h-11 w-11 items-center justify-center border border-[var(--border-strong)] text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
          >
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Asymmetric Fitting Ledger: Left Client Index -> Right Spacious Quote Stage */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left: Quiet Vertical Client Directory */}
        <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-5">
          {SALON_FIT_NOTES.map((note, idx) => {
            const selected = idx === activeIdx;
            return (
              <button
                key={note.id}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-pressed={selected}
                className={`group relative flex w-full items-center justify-between gap-4 py-6 pl-5 pr-3 text-left transition-colors ${
                  selected
                    ? "text-[var(--ink)]"
                    : "text-[var(--muted)] hover:text-[var(--ink)]"
                }`}
              >
                {selected ? (
                  <motion.span
                    layoutId="fit-note-active-bar"
                    transition={{ type: "spring", stiffness: 360, damping: 32 }}
                    aria-hidden="true"
                    className="absolute inset-y-3 left-0 w-[2px] bg-[var(--accent)]"
                  />
                ) : null}

                <div className="min-w-0">
                  <p className="font-display text-2xl font-medium leading-tight">
                    {note.author}
                  </p>
                  <p className="mt-1 truncate text-xs text-[var(--muted)]">
                    {note.productName}
                  </p>
                </div>

                <div className="shrink-0 text-right">
                  <span className="block text-xs font-medium">{note.city}</span>
                  <span className="mt-0.5 block text-[11px] text-[var(--muted)]">
                    {note.fitScale}
                  </span>
                </div>
              </button>
            );
          })}
        </div>

        {/* Right: Single Serene Limestone Quote & Tailor Fit Sheet */}
        <div className="flex flex-col justify-between bg-[var(--surface-alt)] p-7 sm:p-11 lg:col-span-7 lg:p-14">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
              className="flex h-full flex-col justify-between"
            >
              <div>
                <p className="text-xs font-medium text-[var(--accent)]">
                  Verified client in {current.city}
                </p>
                <blockquote className="font-display mt-5 text-[clamp(1.65rem,3vw,2.6rem)] font-light italic leading-[1.24] text-[var(--ink)]">
                  &ldquo;{current.quote}&rdquo;
                </blockquote>
              </div>

              <div className="mt-10 flex flex-wrap items-end justify-between gap-6 border-t border-[var(--border)] pt-6">
                <dl className="flex flex-wrap gap-x-8 gap-y-3 text-xs">
                  <div>
                    <dt className="text-[var(--muted)]">Size worn</dt>
                    <dd className="mt-1 font-medium text-[var(--ink)]">{current.sizeBought}</dd>
                  </div>
                  <div>
                    <dt className="text-[var(--muted)]">How it fits</dt>
                    <dd className="mt-1 font-medium text-[var(--ink)]">{current.fitScale}</dd>
                  </div>
                </dl>

                <Link
                  href={`/product/${current.productSlug}`}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-sm font-medium text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-8 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
                >
                  Inspect {current.productName}
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}
