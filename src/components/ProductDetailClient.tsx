"use client";

import React, { useEffect, useId, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  Check,
  Expand,
  Plus,
  RotateCcw,
  Ruler,
  ShieldCheck,
  Star,
  Truck,
  X,
} from "lucide-react";
import {
  SALON_FIT_NOTES,
  formatMoney,
  getProductBySlug,
  type Product,
  type SalonFitNote,
} from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { useDialogFocusTrap } from "@/lib/useDialogFocusTrap";
import { ProductCard } from "@/components/ProductCard";

interface ProductDetailClientProps {
  product: Product;
  related: Product[];
}

const FIT_SCALE = ["Tailored Slim", "True to Size", "Fluid Drape"] as const;

export function ProductDetailClient({ product, related }: ProductDetailClientProps) {
  const { addItem, announce } = useStore();

  const firstInStockSize = useMemo(
    () => product.sizes.find((s) => s.inStock)?.label ?? product.sizes[0]?.label ?? "One Size",
    [product.sizes]
  );

  const pairedProduct = useMemo(
    () => getProductBySlug(product.pairWithSlug),
    [product.pairWithSlug]
  );

  const [selectedColor, setSelectedColor] = useState(product.colors[0]);
  const [selectedEdition, setSelectedEdition] = useState(product.editions[0]);
  const [selectedSize, setSelectedSize] = useState(firstInStockSize);
  const [qty, setQty] = useState(1);

  const [sizeUnit, setSizeUnit] = useState<"cm" | "in">("cm");
  const [isZoomOpen, setIsZoomOpen] = useState(false);
  const [openAccordion, setOpenAccordion] = useState<"measurements" | "craft" | "care" | null>(
    "measurements"
  );
  const [showStickyMobileBar, setShowStickyMobileBar] = useState(false);
  const [addedFeedback, setAddedFeedback] = useState(false);
  const [pairedAdded, setPairedAdded] = useState(false);

  // Wearer notes & collapsible composer
  const initialNotes = useMemo(() => {
    const exact = SALON_FIT_NOTES.filter((n) => n.productSlug === product.slug);
    return exact.length > 0 ? exact : SALON_FIT_NOTES.slice(0, 2);
  }, [product.slug]);

  const [wearerNotes, setWearerNotes] = useState<SalonFitNote[]>(initialNotes);
  const [composerOpen, setComposerOpen] = useState(false);
  const [noteAuthor, setNoteAuthor] = useState("");
  const [noteCity, setNoteCity] = useState("");
  const [noteSize, setNoteSize] = useState(firstInStockSize);
  const [noteFit, setNoteFit] = useState<SalonFitNote["fitScale"]>("True to Size");
  const [noteQuote, setNoteQuote] = useState("");
  const [noteError, setNoteError] = useState("");

  const primaryCtaRef = useRef<HTMLDivElement>(null);
  const measurementsRef = useRef<HTMLDivElement>(null);
  const zoomDialogRef = useRef<HTMLDivElement>(null);
  const zoomCloseRef = useRef<HTMLButtonElement>(null);
  const zoomTitleId = useId();

  useDialogFocusTrap(
    isZoomOpen,
    () => setIsZoomOpen(false),
    zoomDialogRef,
    zoomCloseRef
  );

  useEffect(() => {
    const target = primaryCtaRef.current;
    if (!target || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        setShowStickyMobileBar(!entry.isIntersecting && entry.boundingClientRect.top < 0);
      },
      { threshold: 0 }
    );

    observer.observe(target);
    return () => observer.disconnect();
  }, []);

  const liveUnitPrice = product.price + (selectedEdition?.upcharge ?? 0);
  const pairedDiscountPrice = pairedProduct ? Math.round(pairedProduct.price * 0.9) : 0;
  const pairedSavings = pairedProduct ? pairedProduct.price - pairedDiscountPrice : 0;

  const handleAdd = () => {
    addItem({
      productId: product.id,
      slug: product.slug,
      name: product.name,
      image: product.image,
      color: selectedColor.name,
      size: selectedSize,
      editionId: selectedEdition.id,
      editionLabel: selectedEdition.label,
      unitPrice: liveUnitPrice,
      qty,
    });
    setAddedFeedback(true);
    window.setTimeout(() => setAddedFeedback(false), 1800);
  };

  const handleAddPairing = () => {
    if (!pairedProduct) return;
    const pairedSize =
      pairedProduct.sizes.find((s) => s.label === selectedSize && s.inStock)?.label ??
      pairedProduct.sizes.find((s) => s.inStock)?.label ??
      pairedProduct.sizes[0].label;

    addItem({
      productId: pairedProduct.id,
      slug: pairedProduct.slug,
      name: pairedProduct.name,
      image: pairedProduct.image,
      color: pairedProduct.colors[0].name,
      size: pairedSize,
      editionId: `${pairedProduct.editions[0].id}-pair10`,
      editionLabel: `${pairedProduct.editions[0].label} (10% pairing savings)`,
      unitPrice: pairedDiscountPrice,
      qty: 1,
    });
    setPairedAdded(true);
    announce(`Added ${pairedProduct.name} with 10% pairing savings.`);
    window.setTimeout(() => setPairedAdded(false), 1800);
  };

  const handleOpenMeasurements = () => {
    setOpenAccordion("measurements");
    measurementsRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
  };

  const handleSubmitNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (noteAuthor.trim().length < 2 || noteQuote.trim().length < 12) {
      setNoteError("Add your name and a short note about how this piece fits.");
      return;
    }
    const created: SalonFitNote = {
      id: `user-${Date.now()}`,
      author: noteAuthor.trim(),
      city: noteCity.trim() || "Milan, IT",
      productSlug: product.slug,
      productName: product.name,
      sizeBought: `Size ${noteSize}`,
      fitScale: noteFit,
      quote: noteQuote.trim(),
    };
    setWearerNotes((prev) => [created, ...prev]);
    setNoteAuthor("");
    setNoteCity("");
    setNoteQuote("");
    setNoteError("");
    setComposerOpen(false);
    announce("Added your fit note to this piece.");
  };

  const formatMeasurement = (cm: number) => {
    if (sizeUnit === "cm") return `${cm} cm`;
    return `${(cm / 2.54).toFixed(1)} in`;
  };

  const fullStars = Math.round(product.rating);

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-24 pt-6 sm:px-8 sm:pt-8">
      <nav aria-label="Breadcrumb" className="mb-6 flex flex-wrap items-center gap-2 text-xs text-[var(--muted)]">
        <Link href="/" className="transition-colors hover:text-[var(--ink)]">
          Home
        </Link>
        <span aria-hidden="true">/</span>
        <Link
          href={`/collections/${product.category}`}
          className="transition-colors hover:text-[var(--ink)]"
        >
          {product.categoryLabel}
        </Link>
        <span aria-hidden="true">/</span>
        <span aria-current="page" className="font-medium text-[var(--ink)]">
          {product.name}
        </span>
      </nav>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Gallery Column: Unique Garment Plate + Pure Typographic Craft Card (ZERO repeated images) */}
        <div className="space-y-4 lg:col-span-7">
          <div className="relative overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)]">
            <div className="aspect-[4/5] w-full">
              <img
                src={product.image}
                alt={product.imageAlt}
                width={1000}
                height={1250}
                className={`h-full w-full object-cover ${product.imagePos ?? "object-top"}`}
              />
            </div>

            <button
              type="button"
              onClick={() => setIsZoomOpen(true)}
              aria-label="Inspect full resolution photograph"
              className="btn-press absolute bottom-4 right-4 inline-flex min-h-[44px] items-center gap-2 border border-[var(--border-strong)] bg-[var(--surface)]/95 px-4 text-xs font-medium text-[var(--ink)] backdrop-blur-sm hover:border-[var(--ink)]"
            >
              <Expand className="h-3.5 w-3.5" aria-hidden="true" />
              View larger
            </button>
          </div>

          {/* Pure Typographic Garment Craft Sheet (Replaces broken hardcoded second hero photo) */}
          <div className="grid grid-cols-1 gap-4 border border-[var(--border)] bg-[var(--surface)] p-6 sm:grid-cols-2 sm:p-8">
            <div>
              <p className="text-xs font-medium text-[var(--accent)]">Fabric and feel</p>
              <p className="font-display mt-2 text-2xl font-medium leading-snug text-[var(--ink)]">
                {product.fabricWeight}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {product.composition}
              </p>
            </div>
            <div className="border-t border-[var(--border)] pt-4 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
              <p className="text-xs font-medium text-[var(--accent)]">Origin and fit</p>
              <p className="mt-2 text-sm font-medium text-[var(--ink)]">{product.origin}</p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                {product.fitNotes}
              </p>
            </div>
          </div>
        </div>

        {/* Right Sticky Buy Column */}
        <div className="lg:col-span-5">
          <div className="lg:sticky lg:top-[112px]">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <Link
                href={`/collections/${product.category}`}
                className="text-xs font-medium text-[var(--muted)] hover:text-[var(--ink)]"
              >
                {product.categoryLabel}
              </Link>
              {product.badge && (
                <span className="border border-[var(--border-strong)] bg-[var(--surface)] px-2.5 py-0.5 text-xs font-medium text-[var(--ink)]">
                  {product.badge}
                </span>
              )}
            </div>

            <h1 className="font-display mt-3 text-4xl font-semibold leading-[1.02] tracking-[-0.02em] text-[var(--ink)] sm:text-5xl">
              {product.name}
            </h1>

            <div className="mt-3 flex items-center gap-2.5">
              <div
                className="flex items-center gap-0.5 text-[var(--accent)]"
                aria-label={`Rated ${product.rating} out of 5 stars from ${product.reviewCount} client notes`}
              >
                {Array.from({ length: 5 }).map((_, idx) => (
                  <Star
                    key={idx}
                    className={`h-3.5 w-3.5 ${
                      idx < fullStars ? "fill-current" : "text-[var(--border-strong)]"
                    }`}
                    aria-hidden="true"
                  />
                ))}
              </div>
              <span className="tabular text-xs font-medium text-[var(--ink)]">{product.rating.toFixed(1)}</span>
              <span className="text-xs text-[var(--muted)]">({product.reviewCount} wearer notes)</span>
            </div>

            <div className="mt-5 flex items-baseline gap-3 border-b border-[var(--border)] pb-5">
              <span className="tabular text-2xl font-semibold text-[var(--ink)]">
                {formatMoney(liveUnitPrice)}
              </span>
              {product.compareAtPrice && (
                <span className="tabular text-sm text-[var(--muted)] line-through">
                  {formatMoney(product.compareAtPrice)}
                </span>
              )}
              <span className="text-xs text-[var(--muted)]">Duties and cotton garment cover included</span>
            </div>

            <p className="mt-5 text-sm leading-relaxed text-[var(--muted)]">
              {product.description}
            </p>

            {/* Color selector */}
            <div className="mt-6">
              <span className="block text-xs font-medium text-[var(--ink)]">
                Shade: <span className="font-normal text-[var(--muted)]">{selectedColor.name}</span>
              </span>
              <div className="mt-2.5 flex flex-wrap gap-2.5">
                {product.colors.map((color) => {
                  const isActive = color.name === selectedColor.name;
                  return (
                    <button
                      key={color.name}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-label={`Select shade ${color.name}`}
                      aria-pressed={isActive}
                      className={`btn-press flex h-12 w-12 items-center justify-center border transition-colors ${
                        isActive
                          ? "border-[var(--ink)] bg-[var(--surface)]"
                          : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <span
                        className="h-6 w-6 border border-black/20"
                        style={{ backgroundColor: color.hex }}
                      />
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Finish Option */}
            <div className="mt-6">
              <span className="block text-xs font-medium text-[var(--ink)]">
                Finishing option
              </span>
              <div className="mt-2.5 grid grid-cols-1 gap-2 sm:grid-cols-2">
                {product.editions.map((edition) => {
                  const isSelected = edition.id === selectedEdition.id;
                  return (
                    <button
                      key={edition.id}
                      type="button"
                      onClick={() => setSelectedEdition(edition)}
                      aria-pressed={isSelected}
                      className={`btn-press flex min-h-[56px] flex-col items-start justify-center border px-3.5 py-2.5 text-left transition-colors ${
                        isSelected
                          ? "border-[var(--ink)] bg-[var(--surface)]"
                          : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)]"
                      }`}
                    >
                      <div className="flex w-full items-center justify-between gap-2">
                        <span className="text-xs font-semibold text-[var(--ink)]">
                          {edition.label}
                        </span>
                        <span className="tabular text-xs font-medium text-[var(--accent)]">
                          {edition.upcharge > 0 ? `+${formatMoney(edition.upcharge)}` : "Included"}
                        </span>
                      </div>
                      <span className="mt-0.5 text-[11px] text-[var(--muted)]">{edition.note}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Size selector + Inline Measurements Trigger */}
            <div className="mt-6">
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium text-[var(--ink)]">
                  Size: <span className="font-normal text-[var(--muted)]">{selectedSize}</span>
                </span>
                <button
                  type="button"
                  onClick={handleOpenMeasurements}
                  className="inline-flex min-h-[44px] items-center gap-1.5 text-xs font-medium text-[var(--ink)] underline underline-offset-4 transition-colors hover:text-[var(--accent)]"
                >
                  <Ruler className="h-3.5 w-3.5" aria-hidden="true" />
                  Measurements
                </button>
              </div>

              <div className="mt-1.5 grid grid-cols-4 gap-2">
                {product.sizes.map((size) => {
                  const isSelected = size.label === selectedSize;
                  const isOos = !size.inStock;
                  return (
                    <button
                      key={size.label}
                      type="button"
                      aria-disabled={isOos}
                      aria-pressed={isSelected}
                      title={isOos ? `${size.label} is sold out` : `Select size ${size.label}`}
                      onClick={() => {
                        if (isOos) {
                          announce(`${size.label} is currently unavailable.`);
                          return;
                        }
                        setSelectedSize(size.label);
                      }}
                      className={`btn-press relative flex min-h-[48px] items-center justify-center overflow-hidden border text-xs font-medium transition-colors ${
                        isOos
                          ? "cursor-not-allowed border-dashed border-[var(--border)] bg-[var(--bg)] text-[var(--muted)]/70"
                          : isSelected
                          ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                          : "border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] hover:border-[var(--ink)]"
                      }`}
                    >
                      <span>{size.label}</span>
                      {isOos && (
                        <span
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_top_left,transparent_48%,var(--border-strong)_49%,var(--border-strong)_51%,transparent_52%)]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
              <p className="mt-2 text-xs text-[var(--muted)]">{product.fitNotes}</p>
            </div>

            {/* Stepper + Primary CTA */}
            <div ref={primaryCtaRef} className="mt-6 flex items-stretch gap-3">
              <div className="flex items-center border border-[var(--border-strong)] bg-[var(--surface)]">
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-[52px] w-[42px] items-center justify-center text-base text-[var(--ink)] transition-colors hover:bg-[var(--surface-alt)]"
                >
                  -
                </button>
                <span className="tabular flex w-8 items-center justify-center text-sm font-medium text-[var(--ink)]">
                  {qty}
                </span>
                <button
                  type="button"
                  onClick={() => setQty((q) => Math.min(10, q + 1))}
                  aria-label="Increase quantity"
                  className="flex h-[52px] w-[42px] items-center justify-center text-base text-[var(--ink)] transition-colors hover:bg-[var(--surface-alt)]"
                >
                  +
                </button>
              </div>

              <button
                type="button"
                onClick={handleAdd}
                className="btn-press inline-flex h-[52px] flex-1 items-center justify-center gap-2 bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-ink)] transition-colors hover:bg-[var(--accent-hover)]"
              >
                {addedFeedback ? (
                  <>
                    <Check className="h-4 w-4" aria-hidden="true" />
                    Added ({formatMoney(liveUnitPrice * qty)})
                  </>
                ) : (
                  <>
                    Add to bag, <span className="tabular">{formatMoney(liveUnitPrice * qty)}</span>
                  </>
                )}
              </button>
            </div>

            {/* Inline 1-Click Evening Pairing Upsell (Pure Typographic + Shade Swatch, Save 10%, ZERO image duplication) */}
            {pairedProduct ? (
              <div className="mt-4 border border-[var(--border-strong)] bg-[var(--surface)] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="min-w-0">
                    <p className="text-xs font-medium text-[var(--accent)]">
                      Complete the pairing, save 10%
                    </p>
                    <Link
                      href={`/product/${pairedProduct.slug}`}
                      className="font-display mt-1 block text-xl font-semibold text-[var(--ink)] hover:text-[var(--accent)]"
                    >
                      {pairedProduct.name}
                    </Link>
                    <div className="mt-1 flex items-center gap-2 text-xs text-[var(--muted)]">
                      <span
                        className="inline-block h-2.5 w-2.5 border border-[var(--border-strong)]"
                        style={{ backgroundColor: pairedProduct.colors[0].hex }}
                        aria-hidden="true"
                      />
                      <span>
                        {pairedProduct.colors[0].name}, {pairedProduct.fabricWeight}
                      </span>
                    </div>
                  </div>
                  <div className="shrink-0 text-right">
                    <span className="tabular block text-sm font-semibold text-[var(--ink)]">
                      {formatMoney(pairedDiscountPrice)}
                    </span>
                    <span className="tabular block text-xs text-[var(--muted)] line-through">
                      {formatMoney(pairedProduct.price)}
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={handleAddPairing}
                  className="btn-press mt-3 inline-flex min-h-[44px] w-full items-center justify-center gap-2 border border-[var(--ink)] bg-[var(--bg)] px-4 text-xs font-medium text-[var(--ink)] transition-colors hover:bg-[var(--ink)] hover:text-[var(--bg)]"
                >
                  {pairedAdded ? (
                    <>
                      <Check className="h-3.5 w-3.5" aria-hidden="true" />
                      Pairing added to bag
                    </>
                  ) : (
                    <>
                      <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                      Add pairing and save {formatMoney(pairedSavings)}
                    </>
                  )}
                </button>
              </div>
            ) : null}

            {/* Shipping & Care Trust Box */}
            <div className="mt-4 space-y-2.5 border border-[var(--border)] bg-[var(--surface-alt)] p-4 text-xs text-[var(--ink)]">
              <div className="flex items-start gap-2.5">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>{product.shippingNote}</span>
              </div>
              <div className="flex items-start gap-2.5">
                <RotateCcw className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
                <span>30-day unworn returns with prepaid courier pickup.</span>
              </div>
              <div className="flex items-start gap-2.5">
                <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--muted)]" aria-hidden="true" />
                <span>Complimentary seam and brass clasp repair for five years.</span>
              </div>
            </div>

            {/* Inline Expandable Drawers: Measurements, Craft & Care, Delivery */}
            <div ref={measurementsRef} className="mt-6 divide-y divide-[var(--border)] border-y border-[var(--border)]">
              <div
                className="accordion-item"
                data-open={openAccordion === "measurements" ? "true" : "false"}
              >
                <button
                  type="button"
                  aria-expanded={openAccordion === "measurements"}
                  onClick={() =>
                    setOpenAccordion((prev) => (prev === "measurements" ? null : "measurements"))
                  }
                  className="flex min-h-[52px] w-full items-center justify-between gap-4 py-3 text-left text-sm font-medium text-[var(--ink)]"
                >
                  <span>Garment measurements</span>
                  <Plus className="accordion-icon h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
                <div className="accordion-panel">
                  <div className="accordion-inner">
                    <div className="pb-4">
                      <div className="mb-3 flex items-center justify-between gap-3">
                        <span className="text-xs text-[var(--muted)]">Measured flat across finished piece</span>
                        <div className="inline-flex border border-[var(--border)] bg-[var(--bg)] p-0.5">
                          <button
                            type="button"
                            onClick={() => setSizeUnit("cm")}
                            aria-pressed={sizeUnit === "cm"}
                            className={`min-h-[34px] px-3 text-xs font-medium ${
                              sizeUnit === "cm"
                                ? "bg-[var(--ink)] text-[var(--bg)]"
                                : "text-[var(--muted)] hover:text-[var(--ink)]"
                            }`}
                          >
                            cm
                          </button>
                          <button
                            type="button"
                            onClick={() => setSizeUnit("in")}
                            aria-pressed={sizeUnit === "in"}
                            className={`min-h-[34px] px-3 text-xs font-medium ${
                              sizeUnit === "in"
                                ? "bg-[var(--ink)] text-[var(--bg)]"
                                : "text-[var(--muted)] hover:text-[var(--ink)]"
                            }`}
                          >
                            in
                          </button>
                        </div>
                      </div>

                      <div className="overflow-x-auto border border-[var(--border)]">
                        <table className="w-full text-left text-xs">
                          <thead className="border-b border-[var(--border)] bg-[var(--surface-alt)] text-[var(--muted)]">
                            <tr>
                              <th className="px-3 py-2.5 font-medium">Size</th>
                              <th className="px-3 py-2.5 font-medium">Width</th>
                              <th className="px-3 py-2.5 font-medium">Length</th>
                              <th className="px-3 py-2.5 font-medium">Shoulder / Depth</th>
                            </tr>
                          </thead>
                          <tbody className="divide-y divide-[var(--border)]">
                            {product.measurements.map((row) => (
                              <tr key={row.size} className="text-[var(--ink)]">
                                <td className="px-3 py-2.5 font-semibold">{row.size}</td>
                                <td className="tabular px-3 py-2.5">{formatMeasurement(row.chestCm)}</td>
                                <td className="tabular px-3 py-2.5">{formatMeasurement(row.lengthCm)}</td>
                                <td className="tabular px-3 py-2.5">{formatMeasurement(row.shoulderCm)}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="accordion-item" data-open={openAccordion === "craft" ? "true" : "false"}>
                <button
                  type="button"
                  aria-expanded={openAccordion === "craft"}
                  onClick={() => setOpenAccordion((prev) => (prev === "craft" ? null : "craft"))}
                  className="flex min-h-[52px] w-full items-center justify-between gap-4 py-3 text-left text-sm font-medium text-[var(--ink)]"
                >
                  <span>Fabric and care</span>
                  <Plus className="accordion-icon h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
                <div className="accordion-panel">
                  <div className="accordion-inner">
                    <div className="space-y-2 pb-4 text-xs leading-relaxed text-[var(--muted)]">
                      <p>
                        <strong className="font-medium text-[var(--ink)]">Material:</strong>{" "}
                        {product.composition}
                      </p>
                      <p>
                        <strong className="font-medium text-[var(--ink)]">Care:</strong>{" "}
                        {product.careInstructions}
                      </p>
                      <p>
                        Interior seams are neatly enclosed so the inside feels as smooth against skin as the outer face.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="accordion-item" data-open={openAccordion === "care" ? "true" : "false"}>
                <button
                  type="button"
                  aria-expanded={openAccordion === "care"}
                  onClick={() => setOpenAccordion((prev) => (prev === "care" ? null : "care"))}
                  className="flex min-h-[52px] w-full items-center justify-between gap-4 py-3 text-left text-sm font-medium text-[var(--ink)]"
                >
                  <span>Delivery and returns</span>
                  <Plus className="accordion-icon h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
                <div className="accordion-panel">
                  <div className="accordion-inner">
                    <p className="pb-4 text-xs leading-relaxed text-[var(--muted)]">
                      Orders over $450 ship free via insured air courier inside reusable cotton garment covers. Pre-printed return labels are placed inside the front linen pocket.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Verified Wearer Fit Notes + Collapsible Review Composer */}
      <section className="below-fold-section mt-16 border-t border-[var(--border)] pt-12">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[var(--muted)]">Wearer feedback</p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
              Fit notes from clients
            </h2>
          </div>

          <button
            type="button"
            onClick={() => setComposerOpen((v) => !v)}
            aria-expanded={composerOpen}
            className="btn-press inline-flex min-h-[44px] items-center justify-center border border-[var(--border-strong)] bg-[var(--surface)] px-5 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)]"
          >
            {composerOpen ? "Close form" : "Write a note"}
          </button>
        </div>

        {composerOpen ? (
          <form
            onSubmit={handleSubmitNote}
            noValidate
            className="mb-8 border border-[var(--border-strong)] bg-[var(--surface)] p-5 sm:p-6"
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div>
                <label htmlFor="pdp-note-name" className="block text-xs font-medium text-[var(--ink)]">
                  Your name
                </label>
                <input
                  id="pdp-note-name"
                  type="text"
                  value={noteAuthor}
                  onChange={(e) => setNoteAuthor(e.target.value)}
                  placeholder="Sofia M."
                  className="mt-1.5 h-11 w-full border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-sm text-[var(--ink)]"
                />
              </div>
              <div>
                <label htmlFor="pdp-note-city" className="block text-xs font-medium text-[var(--ink)]">
                  City
                </label>
                <input
                  id="pdp-note-city"
                  type="text"
                  value={noteCity}
                  onChange={(e) => setNoteCity(e.target.value)}
                  placeholder="London, UK"
                  className="mt-1.5 h-11 w-full border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-sm text-[var(--ink)]"
                />
              </div>
              <div>
                <label htmlFor="pdp-note-size" className="block text-xs font-medium text-[var(--ink)]">
                  Size worn
                </label>
                <input
                  id="pdp-note-size"
                  type="text"
                  value={noteSize}
                  onChange={(e) => setNoteSize(e.target.value)}
                  className="mt-1.5 h-11 w-full border border-[var(--border-strong)] bg-[var(--bg)] px-3 text-sm text-[var(--ink)]"
                />
              </div>
            </div>

            <div className="mt-4">
              <span className="block text-xs font-medium text-[var(--ink)]">How did it fit?</span>
              <div className="mt-2 flex flex-wrap gap-2">
                {FIT_SCALE.map((scale) => (
                  <button
                    key={scale}
                    type="button"
                    onClick={() => setNoteFit(scale)}
                    aria-pressed={noteFit === scale}
                    className={`min-h-[40px] border px-3.5 text-xs font-medium transition-colors ${
                      noteFit === scale
                        ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                        : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink)]"
                    }`}
                  >
                    {scale}
                  </button>
                ))}
              </div>
            </div>

            <div className="mt-4">
              <label htmlFor="pdp-note-quote" className="block text-xs font-medium text-[var(--ink)]">
                Your note
              </label>
              <textarea
                id="pdp-note-quote"
                rows={3}
                value={noteQuote}
                onChange={(e) => setNoteQuote(e.target.value)}
                placeholder="Share how the fabric feels, how it drapes, and whether you stayed with your usual size."
                className="mt-1.5 w-full border border-[var(--border-strong)] bg-[var(--bg)] p-3 text-sm text-[var(--ink)]"
              />
            </div>

            {noteError ? (
              <p role="alert" className="mt-2 text-xs text-[var(--error)]">
                {noteError}
              </p>
            ) : null}

            <button
              type="submit"
              className="btn-press mt-4 inline-flex min-h-[46px] items-center justify-center bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
            >
              Publish fit note
            </button>
          </form>
        ) : null}

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {wearerNotes.map((note) => (
            <div
              key={note.id}
              className="flex flex-col justify-between border border-[var(--border)] bg-[var(--surface)] p-6"
            >
              <div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-[var(--ink)]">{note.author}</span>
                  <span className="text-[var(--muted)]">{note.city}</span>
                </div>
                <p className="mt-3 font-display text-xl italic leading-snug text-[var(--ink)]">
                  &ldquo;{note.quote}&rdquo;
                </p>

                <div className="mt-5">
                  <div className="flex justify-between text-[11px] text-[var(--muted)]">
                    {FIT_SCALE.map((step) => (
                      <span
                        key={step}
                        className={step === note.fitScale ? "font-semibold text-[var(--ink)]" : ""}
                      >
                        {step}
                      </span>
                    ))}
                  </div>
                  <div className="mt-1.5 grid grid-cols-3 gap-1">
                    {FIT_SCALE.map((step) => (
                      <span
                        key={step}
                        className={`h-1 ${
                          step === note.fitScale ? "bg-[var(--accent)]" : "bg-[var(--border)]"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="mt-5 border-t border-[var(--border)] pt-3 text-xs text-[var(--muted)]">
                {note.sizeBought}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Complete the Look (3 Distinct Pieces) */}
      <section className="below-fold-section mt-16 border-t border-[var(--border)] pt-12">
        <div className="mb-8 flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-medium text-[var(--muted)]">
              More from the season
            </p>
            <h2 className="font-display mt-1 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
              Complete the look
            </h2>
          </div>
          <Link
            href="/shop"
            className="inline-flex min-h-[44px] items-center text-sm font-medium text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
          >
            All 12 pieces
          </Link>
        </div>

        <div className="grid grid-cols-2 items-stretch gap-x-3.5 gap-y-8 md:grid-cols-3 lg:gap-x-6">
          {related.map((item) => (
            <ProductCard key={item.id} product={item} />
          ))}
        </div>
      </section>

      {/* Mobile Sticky Quick Add Bar */}
      <div
        className={`fixed inset-x-0 bottom-0 z-30 border-t border-[var(--border)] bg-[var(--surface)]/95 px-4 py-3 backdrop-blur-md transition-all duration-200 md:hidden ${
          showStickyMobileBar
            ? "translate-y-0 opacity-100"
            : "pointer-events-none translate-y-full opacity-0"
        }`}
        style={{ paddingBottom: "max(0.75rem, env(safe-area-inset-bottom))" }}
      >
        <div className="flex items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="truncate font-display text-base font-semibold text-[var(--ink)]">
              {product.name}
            </p>
            <p className="tabular text-xs text-[var(--muted)]">
              Size {selectedSize}, {formatMoney(liveUnitPrice)}
            </p>
          </div>
          <button
            type="button"
            onClick={handleAdd}
            className="btn-press inline-flex min-h-[44px] shrink-0 items-center justify-center bg-[var(--accent)] px-5 text-sm font-medium text-[var(--accent-ink)]"
          >
            Add to bag
          </button>
        </div>
      </div>

      {/* Zoom Modal */}
      {isZoomOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-[var(--overlay)] p-4"
          onClick={() => setIsZoomOpen(false)}
        >
          <div
            ref={zoomDialogRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby={zoomTitleId}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-hidden border border-[var(--border)] bg-[var(--surface)]"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-3">
              <h2 id={zoomTitleId} className="font-display text-xl font-medium text-[var(--ink)]">
                {product.name} ({selectedColor.name})
              </h2>
              <button
                ref={zoomCloseRef}
                type="button"
                onClick={() => setIsZoomOpen(false)}
                aria-label="Close enlarged photograph"
                className="flex h-11 w-11 items-center justify-center border border-[var(--border)] text-[var(--ink)] hover:border-[var(--ink)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
            <div className="flex max-h-[calc(90vh-60px)] items-center justify-center bg-[var(--surface-alt)] p-4">
              <img
                src={product.image}
                alt={product.imageAlt}
                className="max-h-[75vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
