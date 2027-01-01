"use client";

import React, { useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowLeft, ArrowRight, Plus, ShoppingBag, X } from "lucide-react";
import { PRODUCTS, RUNWAY_LOOKS, formatMoney, type RunwayLook } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { useDialogFocusTrap } from "@/lib/useDialogFocusTrap";

export function RunwayLookStrip() {
  const { addItem } = useStore();
  const trackRef = useRef<HTMLDivElement>(null);
  const drawerRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);

  const [selectedLook, setSelectedLook] = useState<RunwayLook | null>(null);
  const [sizeBySlug, setSizeBySlug] = useState<Record<string, string>>({});

  useDialogFocusTrap(
    Boolean(selectedLook),
    () => setSelectedLook(null),
    drawerRef,
    closeBtnRef
  );

  const scrollStrip = (dir: -1 | 1) => {
    const el = trackRef.current;
    if (!el) return;
    el.scrollBy({ left: dir * 360, behavior: "smooth" });
  };

  const drawerProducts = selectedLook
    ? selectedLook.productSlugs
        .map((slug) => PRODUCTS.find((p) => p.slug === slug))
        .filter((p): p is (typeof PRODUCTS)[number] => Boolean(p))
    : [];

  return (
    <section
      id="runway-looks"
      aria-labelledby="runway-strip-heading"
      className="bg-[var(--emerald)] py-20 text-[#F7F1E8] sm:py-24"
    >
      <div className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-white/15 pb-6">
          <div>
            <p className="text-xs font-medium text-[#C9A461]">
              Autumn and Winter, Palazzo Brera
            </p>
            <h2
              id="runway-strip-heading"
              className="font-display mt-2 text-4xl font-light tracking-[-0.02em] sm:text-5xl"
            >
              The Runway <span className="italic">Looks.</span>
            </h2>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => scrollStrip(-1)}
              aria-label="Previous runway looks"
              className="btn-press inline-flex h-11 w-11 items-center justify-center border border-white/30 text-white hover:border-[#C9A461] hover:text-[#C9A461]"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            </button>
            <button
              type="button"
              onClick={() => scrollStrip(1)}
              aria-label="Next runway looks"
              className="btn-press inline-flex h-11 w-11 items-center justify-center border border-white/30 text-white hover:border-[#C9A461] hover:text-[#C9A461]"
            >
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </button>
            <Link
              href="/runway"
              className="btn-press ml-2 inline-flex min-h-[44px] items-center border border-white/30 px-5 text-sm font-medium text-white hover:border-[#C9A461] hover:text-[#C9A461]"
            >
              View runway
            </Link>
          </div>
        </div>

        {/* Horizontal Runway Scroll Track (4 unique editorial looks, 4-up grid on desktop) */}
        <div
          ref={trackRef}
          className="runway-scroll flex snap-x snap-mandatory gap-5 overflow-x-auto pb-2 lg:grid lg:grid-cols-4 lg:overflow-visible"
        >
          {RUNWAY_LOOKS.map((look) => (
            <button
              key={look.id}
              type="button"
              onClick={() => setSelectedLook(look)}
              className="group w-[260px] shrink-0 snap-start text-left sm:w-[300px] lg:w-auto"
            >
              <div className="relative aspect-[3/4] w-full overflow-hidden border border-white/15 bg-black/30">
                <img
                  src={look.image}
                  alt={look.title}
                  width={600}
                  height={800}
                  className="h-full w-full object-cover object-top transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                />
                <span className="absolute left-3 top-3 border border-white/25 bg-[#120D0B]/80 px-2.5 py-1 text-xs font-medium text-[#F7F1E8] backdrop-blur-sm">
                  {look.lookLabel}
                </span>
                <span className="btn-press absolute bottom-3 right-3 inline-flex min-h-[40px] items-center gap-1.5 border border-white/30 bg-[#120D0B]/85 px-3 text-xs font-medium text-white backdrop-blur-sm group-hover:border-[#C9A461] group-hover:bg-[#C9A461] group-hover:text-[#120D0B]">
                  <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                  Shop look
                </span>
              </div>

              <div className="pt-3">
                <span className="text-xs font-medium text-[#C9A461]">
                  {look.chapter}
                </span>
                <h3 className="font-display mt-0.5 text-2xl font-medium text-[#F7F1E8]">
                  {look.title}
                </h3>
                <p className="mt-1 text-xs leading-relaxed text-[#B5A69A] line-clamp-2">
                  {look.caption}
                </p>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Slide-Over "Shop This Runway Look" Drawer */}
      <AnimatePresence>
        {selectedLook ? (
          <div className="fixed inset-0 z-50 flex justify-end">
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setSelectedLook(null)}
              className="fixed inset-0 bg-[var(--overlay)] backdrop-blur-[2px]"
            />

            <motion.aside
              ref={drawerRef}
              role="dialog"
              aria-modal="true"
              aria-label={`Shop ${selectedLook.lookLabel}: ${selectedLook.title}`}
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32 }}
              className="relative z-10 flex h-full w-full max-w-[460px] flex-col border-l border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-4">
                <div>
                  <span className="text-xs font-medium text-[var(--accent)]">
                    {selectedLook.lookLabel}, {selectedLook.chapter}
                  </span>
                  <h3 className="font-display mt-0.5 text-2xl font-semibold text-[var(--ink)]">
                    {selectedLook.title}
                  </h3>
                </div>

                <button
                  ref={closeBtnRef}
                  type="button"
                  onClick={() => setSelectedLook(null)}
                  aria-label="Close runway look drawer"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border)] text-[var(--ink)] hover:border-[var(--ink)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>

              <div className="flex-1 space-y-5 overflow-y-auto p-5">
                {drawerProducts.map((prod) => {
                  const chosenSize =
                    sizeBySlug[prod.slug] ??
                    prod.sizes.find((s) => s.inStock)?.label ??
                    "One Size";

                  return (
                    <div
                      key={prod.id}
                      className="border border-[var(--border)] bg-[var(--bg)] p-4"
                    >
                      <div className="flex gap-4">
                        <Link
                          href={`/product/${prod.slug}`}
                          onClick={() => setSelectedLook(null)}
                          className="h-28 w-22 shrink-0 overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)]"
                        >
                          <img
                            src={prod.image}
                            alt={prod.imageAlt}
                            width={180}
                            height={225}
                            className="h-full w-full object-cover object-top"
                          />
                        </Link>
                        <div className="min-w-0 flex-1">
                          <Link
                            href={`/product/${prod.slug}`}
                            onClick={() => setSelectedLook(null)}
                            className="font-display text-xl font-semibold text-[var(--ink)] hover:text-[var(--accent)]"
                          >
                            {prod.name}
                          </Link>
                          <p className="mt-0.5 text-xs text-[var(--muted)]">
                            {prod.fabricWeight}
                          </p>
                          <p className="tabular mt-2 text-sm font-semibold text-[var(--ink)]">
                            {formatMoney(prod.price)}
                          </p>
                        </div>
                      </div>

                      <div className="mt-3 flex flex-wrap gap-1.5">
                        {prod.sizes.map((s) => {
                          const active = chosenSize === s.label;
                          return (
                            <button
                              key={s.label}
                              type="button"
                              disabled={!s.inStock}
                              onClick={() =>
                                setSizeBySlug((prev) => ({
                                  ...prev,
                                  [prod.slug]: s.label,
                                }))
                              }
                              className={`min-h-[40px] flex-1 border px-2 text-xs font-medium transition-colors ${
                                !s.inStock
                                  ? "cursor-not-allowed border-dashed border-[var(--border)] text-[var(--muted)]/50 line-through"
                                  : active
                                  ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]"
                              }`}
                            >
                              {s.label}
                            </button>
                          );
                        })}
                      </div>

                      <button
                        type="button"
                        onClick={() => {
                          setSelectedLook(null);
                          addItem({
                            productId: prod.id,
                            slug: prod.slug,
                            name: prod.name,
                            image: prod.image,
                            color: prod.colors[0].name,
                            size: chosenSize,
                            editionId: prod.editions[0].id,
                            editionLabel: prod.editions[0].label,
                            unitPrice: prod.price,
                            qty: 1,
                          });
                        }}
                        className="btn-press mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 bg-[var(--accent)] px-4 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                      >
                        <ShoppingBag className="h-3.5 w-3.5" aria-hidden="true" />
                        Add piece ({chosenSize}), {formatMoney(prod.price)}
                      </button>
                    </div>
                  );
                })}
              </div>
            </motion.aside>
          </div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
