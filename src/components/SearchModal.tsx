"use client";

import React, { useMemo, useRef, useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { ArrowRight, Search, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { CATEGORIES, PRODUCTS, formatMoney } from "@/data/products";
import { useDialogFocusTrap } from "@/lib/useDialogFocusTrap";

function expandTokenStems(token: string): string[] {
  const clean = token.toLowerCase().trim();
  if (!clean) return [];
  const stems = new Set<string>([clean]);
  if (clean.endsWith("ies") && clean.length > 4) {
    stems.add(clean.slice(0, -1));
    stems.add(`${clean.slice(0, -3)}y`);
  }
  if (clean.endsWith("es") && clean.length > 3) {
    stems.add(clean.slice(0, -2));
    stems.add(clean.slice(0, -1));
  }
  if (clean.endsWith("s") && clean.length > 2) {
    stems.add(clean.slice(0, -1));
  }
  return Array.from(stems);
}

function matchesSearch(haystack: string, rawQuery: string): boolean {
  const tokens = rawQuery.trim().toLowerCase().split(/\s+/).filter(Boolean);
  if (tokens.length === 0) return true;
  const hay = haystack.toLowerCase();
  return tokens.every((token) =>
    expandTokenStems(token).some((stem) => hay.includes(stem))
  );
}

export function SearchModal() {
  const { isSearchOpen, closeSearch } = useStore();
  const [query, setQuery] = useState("");
  const containerRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  useDialogFocusTrap(isSearchOpen, closeSearch, containerRef, inputRef);

  const trimmedQuery = query.trim();

  const matchedCategories = useMemo(() => {
    if (!trimmedQuery) return CATEGORIES;
    return CATEGORIES.filter((c) =>
      matchesSearch(`${c.label} ${c.tagline}`, trimmedQuery)
    );
  }, [trimmedQuery]);

  const matchedProducts = useMemo(() => {
    if (!trimmedQuery) return PRODUCTS.slice(0, 4);
    return PRODUCTS.filter((p) => {
      const haystack = `${p.name} ${p.categoryLabel} ${p.shortSpec} ${p.fabricWeight} ${p.colors
        .map((c) => c.name)
        .join(" ")}`;
      return matchesSearch(haystack, trimmedQuery);
    });
  }, [trimmedQuery]);

  return (
    <AnimatePresence>
      {isSearchOpen ? (
        <div className="fixed inset-0 z-50 flex items-start justify-center px-4 pt-14 sm:pt-24">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={closeSearch}
            className="fixed inset-0 bg-[var(--overlay)] backdrop-blur-[2px]"
          />

          <motion.div
            ref={containerRef}
            role="dialog"
            aria-modal="true"
            aria-label="Search Maison Maré collection"
            initial={{ opacity: 0, y: -12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-[680px] overflow-hidden border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--ink)] shadow-2xl"
          >
            <div className="flex items-center border-b border-[var(--border)] px-4">
              <Search className="h-5 w-5 shrink-0 text-[var(--muted)]" aria-hidden="true" />
              <input
                ref={inputRef}
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search silk dresses, blazers, cashmere, leather bags..."
                aria-label="Search pieces and collections"
                className="h-14 w-full bg-transparent px-3 text-base text-[var(--ink)] placeholder:text-[var(--muted)] focus:outline-none"
              />
              {query ? (
                <button
                  type="button"
                  onClick={() => {
                    setQuery("");
                    inputRef.current?.focus();
                  }}
                  aria-label="Clear search query"
                  className="inline-flex h-11 w-11 shrink-0 items-center justify-center text-[var(--muted)] hover:text-[var(--ink)]"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : null}
              <button
                type="button"
                onClick={closeSearch}
                aria-label="Close search"
                className="ml-1 inline-flex h-10 min-w-[44px] shrink-0 items-center justify-center border border-[var(--border)] px-3 text-xs font-medium text-[var(--muted)] hover:text-[var(--ink)]"
              >
                Close
              </button>
            </div>

            <div className="max-h-[70vh] space-y-6 overflow-y-auto p-5">
              {matchedCategories.length > 0 ? (
                <div>
                  <p className="mb-2.5 text-xs font-medium text-[var(--muted)]">
                    Collections
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {matchedCategories.map((cat) => (
                      <Link
                        key={cat.slug}
                        href={`/collections/${cat.slug}`}
                        onClick={closeSearch}
                        className="inline-flex min-h-[44px] items-center gap-2 border border-[var(--border)] bg-[var(--surface-alt)] px-4 text-sm font-medium hover:border-[var(--ink)]"
                      >
                        {cat.label}
                        <ArrowRight className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              <div>
                <p className="mb-2.5 text-xs font-medium text-[var(--muted)]">
                  {query ? `Matching pieces (${matchedProducts.length})` : "Popular pieces"}
                </p>

                {matchedProducts.length === 0 ? (
                  <div className="border border-[var(--border)] bg-[var(--surface-alt)] p-6 text-center">
                    <p className="text-sm font-medium">No pieces matched &ldquo;{query}&rdquo;.</p>
                    <p className="mt-1 text-xs text-[var(--muted)]">
                      Try &ldquo;silk&rdquo;, &ldquo;dresses&rdquo;, &ldquo;cashmere&rdquo;, or browse the full collection.
                    </p>
                    <Link
                      href="/shop"
                      onClick={closeSearch}
                      className="mt-4 inline-flex min-h-[44px] items-center justify-center bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-ink)]"
                    >
                      View all pieces
                    </Link>
                  </div>
                ) : (
                  <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                    {matchedProducts.map((item) => (
                      <li key={item.id}>
                        <Link
                          href={`/product/${item.slug}`}
                          onClick={closeSearch}
                          className="flex items-center gap-3 border border-[var(--border)] p-2.5 transition-colors hover:border-[var(--ink)]"
                        >
                          <img
                            src={item.image}
                            alt={item.imageAlt}
                            width={100}
                            height={125}
                            className="h-16 w-14 shrink-0 bg-[var(--surface-alt)] object-cover object-top"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="truncate text-sm font-medium">{item.name}</p>
                            <p className="text-xs text-[var(--muted)]">
                              {item.fabricWeight}
                            </p>
                            <p className="tabular mt-0.5 text-xs font-semibold text-[var(--accent)]">
                              {formatMoney(item.price)}
                            </p>
                          </div>
                        </Link>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>
          </motion.div>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
