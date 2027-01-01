"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ChevronDown } from "lucide-react";
import { type Product } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";

type SortOption = "featured" | "price-asc" | "price-desc";

interface CollectionPageClientProps {
  label: string;
  heroSummary: string;
  products: Product[];
}

export function CollectionPageClient({
  label,
  heroSummary,
  products,
}: CollectionPageClientProps) {
  const [sortBy, setSortBy] = useState<SortOption>("featured");

  const sortedProducts = useMemo(() => {
    if (sortBy === "price-asc") {
      return [...products].sort((a, b) => a.price - b.price);
    }
    if (sortBy === "price-desc") {
      return [...products].sort((a, b) => b.price - a.price);
    }
    return products;
  }, [products, sortBy]);

  return (
    <div className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
      <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/" className="transition-colors hover:text-[var(--ink)]">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="font-medium text-[var(--ink)]">
          {label}
        </span>
      </nav>

      <div className="flex flex-col justify-between gap-6 border-b border-[var(--border)] pb-6 md:flex-row md:items-end">
        <div className="max-w-2xl">
          <h1 className="font-display text-4xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-5xl">
            {label}
          </h1>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            {heroSummary}
          </p>
        </div>

        <div className="flex items-center justify-between gap-4 md:justify-end">
          <span className="text-sm text-[var(--muted)]">
            {sortedProducts.length} {sortedProducts.length === 1 ? "piece" : "pieces"}
          </span>

          <div className="relative">
            <label htmlFor="collection-sort" className="sr-only">
              Sort collection
            </label>
            <select
              id="collection-sort"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="h-11 appearance-none border border-[var(--border-strong)] bg-[var(--surface)] pl-4 pr-10 text-sm font-medium text-[var(--ink)] transition-colors hover:border-[var(--ink)]"
            >
              <option value="featured">Sort by: Featured</option>
              <option value="price-asc">Price: Low to high</option>
              <option value="price-desc">Price: High to low</option>
            </select>
            <ChevronDown
              className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[var(--muted)]"
              aria-hidden="true"
            />
          </div>
        </div>
      </div>

      {/* Product-Only Collection Grid: Zero cross-collection tabs, zero filler blocks */}
      <div className="mt-8 grid grid-cols-2 items-stretch gap-x-4 gap-y-8 md:grid-cols-3 lg:gap-x-6 lg:gap-y-10">
        {sortedProducts.map((product, idx) => (
          <ProductCard key={product.id} product={product} priority={idx < 3} />
        ))}
      </div>
    </div>
  );
}
