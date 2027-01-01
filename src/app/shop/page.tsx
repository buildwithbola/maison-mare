"use client";

import React, { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import { Check, ChevronDown, Heart, RotateCcw, SlidersHorizontal, X } from "lucide-react";
import {
  ALL_COLORS,
  ALL_SIZES,
  CATEGORIES,
  PRODUCTS,
  type CategorySlug,
} from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { useStore } from "@/context/StoreContext";
import { useDialogFocusTrap } from "@/lib/useDialogFocusTrap";

type SortKey = "featured" | "price-asc" | "price-desc";
type PriceTier = "all" | "under-450" | "450-700" | "over-700";

const PRICE_TIERS: { key: PriceTier; label: string }[] = [
  { key: "all", label: "All prices" },
  { key: "under-450", label: "Under $450" },
  { key: "450-700", label: "$450 to $700" },
  { key: "over-700", label: "$700+" },
];

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "featured", label: "Sort: Featured" },
  { value: "price-asc", label: "Price: Low to high" },
  { value: "price-desc", label: "Price: High to low" },
];

function matchesPriceTier(price: number, tier: PriceTier): boolean {
  if (tier === "under-450") return price < 450;
  if (tier === "450-700") return price >= 450 && price <= 700;
  if (tier === "over-700") return price > 700;
  return true;
}

function matchesFilters(
  product: (typeof PRODUCTS)[number],
  cats: CategorySlug[],
  sizes: string[],
  colors: string[],
  priceTier: PriceTier,
  savedOnly: boolean,
  savedIds: string[]
) {
  if (savedOnly && !savedIds.includes(product.id)) return false;
  if (!matchesPriceTier(product.price, priceTier)) return false;
  if (cats.length > 0 && !cats.includes(product.category)) return false;
  if (sizes.length > 0 && !product.sizes.some((s) => s.inStock && sizes.includes(s.label))) {
    return false;
  }
  if (colors.length > 0 && !product.colors.some((c) => colors.includes(c.name))) {
    return false;
  }
  return true;
}

function ShopCatalogInner() {
  const searchParams = useSearchParams();
  const { savedIds, announce } = useStore();

  const initialCat = searchParams.get("category");
  const validInitialCat = CATEGORIES.some((c) => c.slug === initialCat)
    ? [initialCat as CategorySlug]
    : [];

  const [selectedCategories, setSelectedCategories] = useState<CategorySlug[]>(validInitialCat);
  const [selectedSizes, setSelectedSizes] = useState<string[]>([]);
  const [selectedColors, setSelectedColors] = useState<string[]>([]);
  const [priceTier, setPriceTier] = useState<PriceTier>("all");
  const [savedOnly, setSavedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<SortKey>("featured");
  const [sortOpen, setSortOpen] = useState(false);
  const [mobileFilterOpen, setMobileFilterOpen] = useState(false);

  const sortContainerRef = useRef<HTMLDivElement>(null);
  const mobileSheetRef = useRef<HTMLDivElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  useDialogFocusTrap(mobileFilterOpen, () => setMobileFilterOpen(false), mobileSheetRef, mobileCloseRef);

  useEffect(() => {
    if (!sortOpen) return;
    const onPointerDown = (e: MouseEvent) => {
      if (!sortContainerRef.current?.contains(e.target as Node)) {
        setSortOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSortOpen(false);
    };
    window.addEventListener("mousedown", onPointerDown);
    window.addEventListener("keydown", onKeyDown);
    return () => {
      window.removeEventListener("mousedown", onPointerDown);
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [sortOpen]);

  const filteredProducts = useMemo(() => {
    const base = PRODUCTS.filter((p) =>
      matchesFilters(
        p,
        selectedCategories,
        selectedSizes,
        selectedColors,
        priceTier,
        savedOnly,
        savedIds
      )
    );
    if (sortBy === "price-asc") return [...base].sort((a, b) => a.price - b.price);
    if (sortBy === "price-desc") return [...base].sort((a, b) => b.price - a.price);
    return base;
  }, [selectedCategories, selectedSizes, selectedColors, priceTier, savedOnly, savedIds, sortBy]);

  const toggleCategory = (slug: CategorySlug) => {
    setSelectedCategories((prev) => {
      const next = prev.includes(slug) ? prev.filter((c) => c !== slug) : [...prev, slug];
      const count = PRODUCTS.filter((p) =>
        matchesFilters(p, next, selectedSizes, selectedColors, priceTier, savedOnly, savedIds)
      ).length;
      announce(`Showing ${count} matching pieces`);
      return next;
    });
  };

  const toggleSize = (size: string) => {
    setSelectedSizes((prev) => {
      const next = prev.includes(size) ? prev.filter((s) => s !== size) : [...prev, size];
      const count = PRODUCTS.filter((p) =>
        matchesFilters(p, selectedCategories, next, selectedColors, priceTier, savedOnly, savedIds)
      ).length;
      announce(`Showing ${count} matching pieces`);
      return next;
    });
  };

  const toggleColor = (color: string) => {
    setSelectedColors((prev) => {
      const next = prev.includes(color) ? prev.filter((c) => c !== color) : [...prev, color];
      const count = PRODUCTS.filter((p) =>
        matchesFilters(p, selectedCategories, selectedSizes, next, priceTier, savedOnly, savedIds)
      ).length;
      announce(`Showing ${count} matching pieces`);
      return next;
    });
  };

  const clearAllFilters = () => {
    setSelectedCategories([]);
    setSelectedSizes([]);
    setSelectedColors([]);
    setPriceTier("all");
    setSavedOnly(false);
    setSortBy("featured");
    announce(`Showing all ${PRODUCTS.length} pieces`);
  };

  const activeFilterCount =
    selectedCategories.length +
    selectedSizes.length +
    selectedColors.length +
    (priceTier !== "all" ? 1 : 0) +
    (savedOnly ? 1 : 0);

  const filterSections = (
    <div className="space-y-7">
      <div>
        <button
          type="button"
          onClick={() => setSavedOnly((v) => !v)}
          aria-pressed={savedOnly}
          className={`flex min-h-[46px] w-full items-center justify-between border px-4 text-xs font-medium transition-colors ${
            savedOnly
              ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
              : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
          }`}
        >
          <span className="inline-flex items-center gap-2">
            <Heart className={`h-3.5 w-3.5 ${savedOnly ? "fill-current" : ""}`} aria-hidden="true" />
            Saved wishlist
          </span>
          <span className="tabular">{savedIds.length}</span>
        </button>
      </div>

      <div>
        <h2 className="mb-3 text-xs font-medium text-[var(--muted)]">
          Collection
        </h2>
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategories.includes(cat.slug);
            const hypothetical = active
              ? selectedCategories
              : [...selectedCategories, cat.slug];
            const wouldMatch = PRODUCTS.filter((p) =>
              matchesFilters(p, hypothetical, selectedSizes, selectedColors, priceTier, savedOnly, savedIds)
            ).length;
            const disabled = !active && wouldMatch === 0;

            return (
              <button
                key={cat.slug}
                type="button"
                disabled={disabled}
                aria-pressed={active}
                onClick={() => toggleCategory(cat.slug)}
                className={`min-h-[44px] border px-3.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                    : disabled
                    ? "cursor-not-allowed border-[var(--border)] bg-[var(--surface-alt)] opacity-40"
                    : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="mb-3 text-xs font-medium text-[var(--muted)]">
          Price range
        </h2>
        <div className="flex flex-wrap gap-2">
          {PRICE_TIERS.map((tier) => {
            const active = priceTier === tier.key;
            return (
              <button
                key={tier.key}
                type="button"
                aria-pressed={active}
                onClick={() => setPriceTier(tier.key)}
                className={`min-h-[44px] border px-3.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                    : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
                }`}
              >
                {tier.label}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="mb-3 text-xs font-medium text-[var(--muted)]">
          In-stock size
        </h2>
        <div className="flex flex-wrap gap-2">
          {ALL_SIZES.map((size) => {
            const active = selectedSizes.includes(size);
            const hypothetical = active ? selectedSizes : [...selectedSizes, size];
            const wouldMatch = PRODUCTS.filter((p) =>
              matchesFilters(p, selectedCategories, hypothetical, selectedColors, priceTier, savedOnly, savedIds)
            ).length;
            const disabled = !active && wouldMatch === 0;

            return (
              <button
                key={size}
                type="button"
                disabled={disabled}
                aria-pressed={active}
                onClick={() => toggleSize(size)}
                className={`min-h-[44px] min-w-[48px] border px-3 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                    : disabled
                    ? "cursor-not-allowed border-dashed border-[var(--border)] line-through opacity-35"
                    : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
                }`}
              >
                {size}
              </button>
            );
          })}
        </div>
      </div>

      <div>
        <h2 className="mb-3 text-xs font-medium text-[var(--muted)]">
          Shade
        </h2>
        <div className="flex flex-wrap gap-2">
          {ALL_COLORS.map((color) => {
            const active = selectedColors.includes(color.name);
            const hypothetical = active ? selectedColors : [...selectedColors, color.name];
            const wouldMatch = PRODUCTS.filter((p) =>
              matchesFilters(p, selectedCategories, selectedSizes, hypothetical, priceTier, savedOnly, savedIds)
            ).length;
            const disabled = !active && wouldMatch === 0;

            return (
              <button
                key={color.name}
                type="button"
                disabled={disabled}
                aria-pressed={active}
                onClick={() => toggleColor(color.name)}
                className={`inline-flex min-h-[44px] items-center gap-2 border px-3.5 text-xs font-medium transition-colors ${
                  active
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                    : disabled
                    ? "cursor-not-allowed border-[var(--border)] opacity-40"
                    : "border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] hover:bg-[var(--surface-alt)]"
                }`}
              >
                <span
                  className="h-3.5 w-3.5 shrink-0 border border-[var(--border-strong)]"
                  style={{ backgroundColor: color.hex }}
                  aria-hidden="true"
                />
                {color.name}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8">
      <div className="flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 sm:flex-row sm:items-end">
        <div>
          <p className="text-xs font-medium text-[var(--muted)]">
            Complete seasonal catalog
          </p>
          <h1 className="font-display mt-1 text-4xl font-semibold text-[var(--ink)] sm:text-5xl">
            Silk, tailoring, knitwear, and leather
          </h1>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={() => setMobileFilterOpen(true)}
            className="btn-press inline-flex min-h-[44px] items-center gap-2 border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-sm font-medium lg:hidden"
          >
            <SlidersHorizontal className="h-4 w-4" aria-hidden="true" />
            Filter {activeFilterCount > 0 ? `(${activeFilterCount})` : ""}
          </button>

          <div ref={sortContainerRef} className="relative">
            <button
              id="catalog-sort"
              type="button"
              aria-haspopup="listbox"
              aria-expanded={sortOpen}
              onClick={() => setSortOpen((o) => !o)}
              className="btn-press inline-flex h-11 min-w-[200px] items-center justify-between gap-3 border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
            >
              <span>{SORT_OPTIONS.find((opt) => opt.value === sortBy)?.label}</span>
              <ChevronDown
                className={`h-4 w-4 shrink-0 text-[var(--muted)] transition-transform duration-150 ${
                  sortOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {sortOpen ? (
              <ul
                role="listbox"
                aria-labelledby="catalog-sort"
                className="absolute right-0 top-full z-20 mt-1 w-full min-w-[210px] border border-[var(--border-strong)] bg-[var(--surface)] py-1 shadow-xl"
              >
                {SORT_OPTIONS.map((opt) => {
                  const selected = opt.value === sortBy;
                  return (
                    <li key={opt.value} role="option" aria-selected={selected}>
                      <button
                        type="button"
                        onClick={() => {
                          setSortBy(opt.value);
                          setSortOpen(false);
                          announce(`Sorted by ${opt.label}`);
                        }}
                        className={`flex min-h-[44px] w-full items-center justify-between px-4 text-left text-sm transition-colors ${
                          selected
                            ? "bg-[var(--surface-alt)] font-semibold text-[var(--ink)]"
                            : "text-[var(--muted)] hover:bg-[var(--surface-alt)] hover:text-[var(--ink)]"
                        }`}
                      >
                        <span>{opt.label}</span>
                        {selected ? <Check className="h-3.5 w-3.5 text-[var(--accent)]" aria-hidden="true" /> : null}
                      </button>
                    </li>
                  );
                })}
              </ul>
            ) : null}
          </div>
        </div>
      </div>

      {/* Live Match Count & Filter Pills */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] py-4">
        <p className="text-xs text-[var(--muted)]">
          Showing {filteredProducts.length} of {PRODUCTS.length} pieces
        </p>

        {activeFilterCount > 0 ? (
          <div className="flex flex-wrap items-center gap-2">
            {savedOnly && (
              <button
                type="button"
                onClick={() => setSavedOnly(false)}
                className="inline-flex min-h-[36px] items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs"
              >
                Saved wishlist <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
            {priceTier !== "all" && (
              <button
                type="button"
                onClick={() => setPriceTier("all")}
                className="inline-flex min-h-[36px] items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs"
              >
                {PRICE_TIERS.find((t) => t.key === priceTier)?.label}{" "}
                <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            )}
            {selectedCategories.map((c) => (
              <button
                key={`pill-cat-${c}`}
                type="button"
                onClick={() => toggleCategory(c)}
                className="inline-flex min-h-[36px] items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs capitalize"
              >
                {c} <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ))}
            {selectedSizes.map((s) => (
              <button
                key={`pill-size-${s}`}
                type="button"
                onClick={() => toggleSize(s)}
                className="inline-flex min-h-[36px] items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs"
              >
                Size {s} <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ))}
            {selectedColors.map((col) => (
              <button
                key={`pill-col-${col}`}
                type="button"
                onClick={() => toggleColor(col)}
                className="inline-flex min-h-[36px] items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs"
              >
                {col} <X className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            ))}
            <button
              type="button"
              onClick={clearAllFilters}
              className="inline-flex min-h-[36px] items-center gap-1 px-2.5 text-xs font-semibold text-[var(--accent)] hover:underline"
            >
              <RotateCcw className="h-3 w-3" aria-hidden="true" />
              Clear all
            </button>
          </div>
        ) : null}
      </div>

      <div className="mt-8 grid grid-cols-1 gap-8 lg:grid-cols-12">
        <aside className="hidden border-r border-[var(--border)] pr-5 lg:col-span-3 lg:block">
          {filterSections}
        </aside>

        <div className="lg:col-span-9">
          {filteredProducts.length === 0 ? (
            <div className="border border-[var(--border)] bg-[var(--surface)] p-10 text-center">
              <h2 className="font-display text-2xl font-semibold">No exact matches</h2>
              <p className="mt-1 text-sm text-[var(--muted)]">
                Reset active filters to browse all 12 seasonal pieces.
              </p>
              <button
                type="button"
                onClick={clearAllFilters}
                className="btn-press mt-5 inline-flex min-h-[48px] items-center bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-ink)]"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-2 items-stretch gap-x-3.5 gap-y-8 md:grid-cols-3 sm:gap-x-6 sm:gap-y-10">
              {filteredProducts.map((product, i) => (
                <ProductCard key={product.id} product={product} priority={i < 3} />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Mobile Filter Drawer */}
      <AnimatePresence>
        {mobileFilterOpen ? (
          <div className="fixed inset-0 z-50 lg:hidden">
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileFilterOpen(false)}
              className="fixed inset-0 bg-[var(--overlay)]"
            />
            <motion.div
              ref={mobileSheetRef}
              role="dialog"
              aria-modal="true"
              aria-label="Filter catalog"
              initial={{ y: "100%" }}
              animate={{ y: 0 }}
              exit={{ y: "100%" }}
              transition={{ type: "spring", stiffness: 310, damping: 32 }}
              className="fixed inset-x-0 bottom-0 flex max-h-[86vh] flex-col border-t border-[var(--border)] bg-[var(--surface)] text-[var(--ink)]"
            >
              <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
                <h2 className="font-display text-2xl font-semibold">Filter collection</h2>
                <button
                  ref={mobileCloseRef}
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  aria-label="Close filter drawer"
                  className="inline-flex h-11 w-11 items-center justify-center border border-[var(--border)]"
                >
                  <X className="h-5 w-5" aria-hidden="true" />
                </button>
              </div>
              <div className="flex-1 overflow-y-auto p-5">{filterSections}</div>
              <div className="flex gap-3 border-t border-[var(--border)] bg-[var(--surface-alt)] p-4">
                {activeFilterCount > 0 ? (
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="min-h-[48px] border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-sm font-medium"
                  >
                    Clear
                  </button>
                ) : null}
                <button
                  type="button"
                  onClick={() => setMobileFilterOpen(false)}
                  className="min-h-[48px] flex-1 bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-ink)]"
                >
                  Show {filteredProducts.length} pieces
                </button>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default function ShopPage() {
  return (
    <Suspense
      fallback={
        <div className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8">
          <div className="h-10 w-64 animate-pulse bg-[var(--surface-alt)]" />
          <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, idx) => (
              <div
                key={idx}
                className="aspect-[4/5] w-full animate-pulse border border-[var(--border)] bg-[var(--surface-alt)]"
              />
            ))}
          </div>
        </div>
      }
    >
      <ShopCatalogInner />
    </Suspense>
  );
}
