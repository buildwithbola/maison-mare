"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Check, ShoppingBag } from "lucide-react";
import { PRODUCTS, formatMoney, type Product } from "@/data/products";
import { useStore } from "@/context/StoreContext";

const CAPSULE_BASES = PRODUCTS.filter((p) =>
  ["como-bias-silk-slip-dress", "venetian-draped-satin-midi", "fine-silk-cashmere-turtleneck"].includes(p.slug)
);
const CAPSULE_OUTERS = PRODUCTS.filter((p) =>
  ["brera-double-breasted-wool-coat", "espresso-silk-lapel-smoking-blazer", "sculpted-merino-rib-cardigan"].includes(p.slug)
);
const CAPSULE_BAGS = PRODUCTS.filter((p) =>
  ["firenze-structured-saddle-bag", "east-west-calfskin-evening-clutch", "architectural-woven-atelier-tote"].includes(p.slug)
);

export function EveningCapsuleBuilder() {
  const { addItem, openBag, announce } = useStore();

  const [baseIdx, setBaseIdx] = useState(0);
  const [outerIdx, setOuterIdx] = useState(0);
  const [bagIdx, setBagIdx] = useState(0);

  const [baseSize, setBaseSize] = useState("S");
  const [outerSize, setOuterSize] = useState("S");
  const [addedDone, setAddedDone] = useState(false);

  const basePiece = CAPSULE_BASES[baseIdx] ?? PRODUCTS[0];
  const outerPiece = CAPSULE_OUTERS[outerIdx] ?? PRODUCTS[3];
  const bagPiece = CAPSULE_BAGS[bagIdx] ?? PRODUCTS[9];

  const { rawTotal, discountAmount, capsuleTotal } = useMemo(() => {
    const raw = basePiece.price + outerPiece.price + bagPiece.price;
    const discount = Math.round(raw * 0.12);
    return { rawTotal: raw, discountAmount: discount, capsuleTotal: raw - discount };
  }, [basePiece.price, outerPiece.price, bagPiece.price]);

  const handleAddCapsule = () => {
    const slots: { product: Product; size: string }[] = [
      {
        product: basePiece,
        size: basePiece.sizes.some((s) => s.label === baseSize && s.inStock)
          ? baseSize
          : basePiece.sizes.find((s) => s.inStock)?.label ?? "S",
      },
      {
        product: outerPiece,
        size: outerPiece.sizes.some((s) => s.label === outerSize && s.inStock)
          ? outerSize
          : outerPiece.sizes.find((s) => s.inStock)?.label ?? "S",
      },
      { product: bagPiece, size: bagPiece.sizes[0].label },
    ];

    for (const slot of slots) {
      const discountedUnit = Math.round(slot.product.price * 0.88);
      addItem(
        {
          productId: slot.product.id,
          slug: slot.product.slug,
          name: slot.product.name,
          image: slot.product.image,
          color: slot.product.colors[0].name,
          size: slot.size,
          editionId: `${slot.product.editions[0].id}-capsule12`,
          editionLabel: `${slot.product.editions[0].label} (Capsule 12% off)`,
          unitPrice: discountedUnit,
          qty: 1,
        },
        { silentOpen: true }
      );
    }

    setAddedDone(true);
    announce("Added 3-piece evening capsule with 12% savings to your shopping bag.");
    openBag();
    window.setTimeout(() => setAddedDone(false), 1800);
  };

  return (
    <section
      id="capsule-builder"
      aria-labelledby="capsule-heading"
      className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="mb-8 flex flex-col justify-between gap-4 border-b border-[var(--border)] pb-6 md:flex-row md:items-end">
        <div>
          <p className="text-xs font-medium text-[var(--accent)]">
            Complete look pairing, save 12% automatically
          </p>
          <h1
            id="capsule-heading"
            className="font-display mt-2 text-4xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-5xl"
          >
            Build your evening <span className="italic font-normal">capsule.</span>
          </h1>
        </div>

        <p className="max-w-md text-sm leading-relaxed text-[var(--muted)]">
          Pair one silk base, one tailored outer layer, and one Florentine leather bag. All three pieces receive an automatic 12% reduction inside your bag.
        </p>
      </div>

      {/* 3-Column Live Pairing Stage */}
      <div className="grid grid-cols-1 gap-5 lg:grid-cols-3">
        <CapsuleColumn
          stepLabel="First, silk base"
          options={CAPSULE_BASES}
          activeIndex={baseIdx}
          onSelect={setBaseIdx}
          selectedSize={baseSize}
          onSelectSize={setBaseSize}
        />

        <CapsuleColumn
          stepLabel="Second, tailored layer"
          options={CAPSULE_OUTERS}
          activeIndex={outerIdx}
          onSelect={setOuterIdx}
          selectedSize={outerSize}
          onSelectSize={setOuterSize}
        />

        <CapsuleColumn
          stepLabel="Third, leather bag"
          options={CAPSULE_BAGS}
          activeIndex={bagIdx}
          onSelect={setBagIdx}
          selectedSize="One Size"
        />
      </div>

      {/* Summary Bar */}
      <div className="mt-6 flex flex-col justify-between gap-4 border border-[var(--border-strong)] bg-[var(--surface)] p-5 sm:p-6 lg:flex-row lg:items-center">
        <div className="flex flex-wrap items-baseline gap-x-6 gap-y-2">
          <div>
            <span className="block text-xs font-medium text-[var(--muted)]">
              3-piece capsule total
            </span>
            <div className="mt-1 flex items-baseline gap-3">
              <span className="tabular font-display text-3xl font-semibold text-[var(--ink)]">
                {formatMoney(capsuleTotal)}
              </span>
              <span className="tabular text-sm text-[var(--muted)] line-through">
                {formatMoney(rawTotal)}
              </span>
              <span className="text-xs font-medium text-[var(--accent)]">
                Save {formatMoney(discountAmount)} (12%)
              </span>
            </div>
          </div>
          <p className="text-xs text-[var(--muted)]">
            Includes {basePiece.name}, {outerPiece.name}, and {bagPiece.name}.
          </p>
        </div>

        <button
          type="button"
          onClick={handleAddCapsule}
          className="btn-press inline-flex min-h-[52px] shrink-0 items-center justify-center gap-2.5 bg-[var(--accent)] px-8 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
        >
          {addedDone ? (
            <>
              <Check className="h-4 w-4" aria-hidden="true" />
              Capsule added to bag
            </>
          ) : (
            <>
              <ShoppingBag className="h-4 w-4" aria-hidden="true" />
              Add 3-piece capsule, {formatMoney(capsuleTotal)}
            </>
          )}
        </button>
      </div>
    </section>
  );
}

function CapsuleColumn({
  stepLabel,
  options,
  activeIndex,
  onSelect,
  selectedSize,
  onSelectSize,
}: {
  stepLabel: string;
  options: Product[];
  activeIndex: number;
  onSelect: (idx: number) => void;
  selectedSize: string;
  onSelectSize?: (sz: string) => void;
}) {
  const current = options[activeIndex] ?? options[0];

  return (
    <div className="flex flex-col justify-between border border-[var(--border)] bg-[var(--surface)] p-4">
      <div>
        <div className="mb-3 flex items-center justify-between">
          <span className="text-xs font-medium text-[var(--muted)]">
            {stepLabel}
          </span>
          <Link
            href={`/product/${current.slug}`}
            className="inline-flex items-center gap-1 text-xs font-medium text-[var(--ink)] hover:text-[var(--accent)]"
          >
            Details <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>

        <div className="aspect-[4/5] w-full overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)]">
          <img
            src={current.image}
            alt={current.imageAlt}
            width={600}
            height={750}
            className="h-full w-full object-cover object-top"
          />
        </div>

        <div className="mt-3 flex items-baseline justify-between gap-2">
          <h2 className="font-display truncate text-xl font-semibold text-[var(--ink)]">
            {current.name}
          </h2>
          <span className="tabular text-sm font-semibold text-[var(--ink)]">
            {formatMoney(current.price)}
          </span>
        </div>
        <p className="mt-0.5 text-xs text-[var(--muted)]">
          {current.fabricWeight}
        </p>
      </div>

      {/* Swapping Controls */}
      <div className="mt-4 space-y-3 border-t border-[var(--border)] pt-3">
        <div className="grid grid-cols-3 gap-1.5">
          {options.map((opt, idx) => {
            const picked = idx === activeIndex;
            return (
              <button
                key={opt.id}
                type="button"
                onClick={() => onSelect(idx)}
                aria-pressed={picked}
                className={`min-h-[44px] border px-2 text-left transition-colors ${
                  picked
                    ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                    : "border-[var(--border)] bg-[var(--surface-alt)] text-[var(--ink)] hover:border-[var(--ink)]"
                }`}
              >
                <span className="block text-[10px] opacity-75">
                  Option {idx + 1}
                </span>
                <span className="block truncate text-xs font-medium">
                  {opt.name.split(" ")[0]}
                </span>
              </button>
            );
          })}
        </div>

        {onSelectSize && (
          <div className="flex flex-wrap gap-1">
            {current.sizes.map((s) => {
              const isPicked = selectedSize === s.label;
              return (
                <button
                  key={s.label}
                  type="button"
                  disabled={!s.inStock}
                  onClick={() => onSelectSize(s.label)}
                  className={`min-h-[40px] flex-1 border px-2 text-xs font-medium transition-colors ${
                    !s.inStock
                      ? "cursor-not-allowed border-dashed border-[var(--border)] text-[var(--muted)]/50 line-through"
                      : isPicked
                      ? "border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-ink)]"
                      : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--ink)]"
                  }`}
                >
                  {s.label}
                </button>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
