"use client";

import React, { useState } from "react";
import Link from "next/link";
import { Check, Heart, Plus } from "lucide-react";
import { formatMoney, type Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";

export function ProductCard({
  product,
  priority = false,
}: {
  product: Product;
  priority?: boolean;
}) {
  const { addItem, savedIds, toggleSaved } = useStore();
  const [quickAddedSize, setQuickAddedSize] = useState<string | null>(null);
  const isSaved = savedIds.includes(product.id);

  const handleQuickAdd = (sizeLabel: string) => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      color: product.colors[0].name,
      size: sizeLabel,
      editionId: product.editions[0].id,
      editionLabel: product.editions[0].label,
      unitPrice: product.price,
      qty: 1,
    });
    setQuickAddedSize(sizeLabel);
    window.setTimeout(() => setQuickAddedSize(null), 1400);
  };

  const firstAvailableSize = product.sizes.find((s) => s.inStock)?.label ?? product.sizes[0].label;

  return (
    <article className="group flex h-full flex-col">
      {/* Sharp 0px Portrait Card */}
      <div className="relative shrink-0 overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)]">
        <Link
          href={`/product/${product.slug}`}
          className="relative block aspect-[4/5] w-full overflow-hidden focus-visible:outline-2"
        >
          <img
            src={product.image}
            alt={product.imageAlt}
            width={800}
            height={1000}
            loading={priority ? "eager" : "lazy"}
            className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
              product.imagePos ?? "object-top"
            }`}
          />
        </Link>

        {product.badge ? (
          <span className="pointer-events-none absolute left-2 top-2 border border-[var(--border)] bg-[var(--surface)]/92 px-2 py-0.5 text-[11px] font-medium text-[var(--ink)] backdrop-blur-sm sm:left-2.5 sm:top-2.5 sm:px-2.5">
            {product.badge}
          </span>
        ) : null}

        {/* Accessible 44x44 tap target holding sleek sharp square save button */}
        <button
          type="button"
          onClick={() => toggleSaved(product.id)}
          aria-label={isSaved ? `Remove ${product.name} from wishlist` : `Save ${product.name} to wishlist`}
          aria-pressed={isSaved}
          className="btn-press absolute right-0.5 top-0.5 z-10 inline-flex h-11 w-11 items-center justify-center"
        >
          <span
            className={`inline-flex h-7 w-7 items-center justify-center border backdrop-blur-sm transition-colors ${
              isSaved
                ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                : "border-[var(--border)] bg-[var(--surface)]/85 text-[var(--ink)] hover:border-[var(--ink)]"
            }`}
          >
            <Heart className={`h-3.5 w-3.5 ${isSaved ? "fill-current" : ""}`} aria-hidden="true" />
          </span>
        </button>

        {/* Desktop Hover Sharp Quick-Add Size Drawer */}
        <div className="hidden md:block pointer-events-none absolute inset-x-0 bottom-0 translate-y-2 opacity-0 transition-all duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:pointer-events-auto group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:pointer-events-auto group-focus-within:translate-y-0 group-focus-within:opacity-100">
          <div className="border-t border-[var(--border)] bg-[var(--surface)]/96 p-2 text-[var(--ink)] backdrop-blur-md">
            <div className="mb-1 flex items-center justify-between px-0.5 text-[11px] font-medium text-[var(--muted)]">
              <span>Quick add size</span>
              {quickAddedSize ? (
                <span className="inline-flex items-center gap-1 text-[var(--accent)]">
                  <Check className="h-3 w-3" aria-hidden="true" />
                  Added {quickAddedSize}
                </span>
              ) : null}
            </div>
            <div className="flex flex-wrap gap-1">
              {product.sizes.map((size) => (
                <button
                  key={size.label}
                  type="button"
                  disabled={!size.inStock}
                  onClick={() => handleQuickAdd(size.label)}
                  aria-label={
                    size.inStock
                      ? `Quick add ${product.name} in size ${size.label}`
                      : `${size.label} sold out`
                  }
                  className={`flex-1 min-w-[34px] min-h-[34px] border text-xs font-medium transition-colors ${
                    size.inStock
                      ? "border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
                      : "cursor-not-allowed border-dashed border-[var(--border)] text-[var(--muted)]/50 line-through"
                  }`}
                >
                  {size.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Equal-Height Metadata Block */}
      <div className="flex flex-1 flex-col pt-2.5">
        <div className="flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between sm:gap-2">
          <h3 className="min-w-0 font-display text-[17px] font-semibold leading-snug text-[var(--ink)] line-clamp-2 sm:line-clamp-1 sm:text-[18px]">
            <Link
              href={`/product/${product.slug}`}
              className="transition-colors hover:text-[var(--accent)]"
            >
              {product.name}
            </Link>
          </h3>

          <div className="hidden sm:flex shrink-0 items-baseline gap-1.5 text-right">
            {product.compareAtPrice ? (
              <span className="tabular text-[11px] text-[var(--muted)] line-through">
                {formatMoney(product.compareAtPrice)}
              </span>
            ) : null}
            <span className="tabular text-sm font-medium text-[var(--ink)]">
              {formatMoney(product.price)}
            </span>
          </div>
        </div>

        {/* Clean mobile Price + Color dots row */}
        <div className="mt-1 flex items-center justify-between gap-2 sm:mt-0.5">
          <div className="flex items-baseline gap-1.5 sm:hidden">
            <span className="tabular text-sm font-semibold text-[var(--ink)]">
              {formatMoney(product.price)}
            </span>
            {product.compareAtPrice ? (
              <span className="tabular text-[11px] text-[var(--muted)] line-through">
                {formatMoney(product.compareAtPrice)}
              </span>
            ) : null}
          </div>

          <p className="hidden sm:block truncate text-xs text-[var(--muted)]">
            {product.fabricWeight}
          </p>

          <div className="flex shrink-0 items-center gap-1" aria-label={`Available shades for ${product.name}`}>
            {product.colors.map((color) => (
              <span
                key={color.name}
                title={color.name}
                className="h-3 w-3 border border-[var(--border-strong)]"
                style={{ backgroundColor: color.hex }}
              />
            ))}
          </div>
        </div>

        <p className="mt-0.5 truncate text-[11px] text-[var(--muted)] sm:hidden">
          {product.fabricWeight}
        </p>

        {/* Pinned mt-auto button guarantees 0px baseline drift across every mobile row */}
        <div className="mt-auto pt-2.5 md:hidden">
          <button
            type="button"
            onClick={() => handleQuickAdd(firstAvailableSize)}
            className="btn-press inline-flex min-h-[44px] w-full items-center justify-center gap-1.5 border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--ink)] hover:border-[var(--ink)]"
          >
            <Plus className="h-3.5 w-3.5" aria-hidden="true" />
            Add ({firstAvailableSize})
          </button>
        </div>
      </div>
    </article>
  );
}
