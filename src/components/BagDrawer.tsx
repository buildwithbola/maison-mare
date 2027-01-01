"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useStore } from "@/context/StoreContext";
import { formatMoney } from "@/data/products";
import { useDialogFocusTrap } from "@/lib/useDialogFocusTrap";

export function BagDrawer() {
  const {
    items,
    totalCount,
    subtotal,
    freeShippingThreshold,
    isBagOpen,
    closeBag,
    updateQty,
    removeItem,
  } = useStore();

  const panelRef = useRef<HTMLDivElement>(null);
  const closeBtnRef = useRef<HTMLButtonElement>(null);
  useDialogFocusTrap(isBagOpen, closeBag, panelRef, closeBtnRef);

  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - subtotal);
  const shippingProgress = Math.min(100, Math.round((subtotal / freeShippingThreshold) * 100));

  return (
    <AnimatePresence>
      {isBagOpen ? (
        <div className="fixed inset-0 z-50 flex justify-end">
          <motion.div
            aria-hidden="true"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            onClick={closeBag}
            className="fixed inset-0 bg-[var(--overlay)] backdrop-blur-[2px]"
          />

          <motion.aside
            ref={panelRef}
            role="dialog"
            aria-modal="true"
            aria-labelledby="bag-drawer-title"
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", stiffness: 320, damping: 32, mass: 0.9 }}
            className="relative z-10 flex h-full w-full max-w-[440px] flex-col border-l border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-[var(--border)] px-5 py-4">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                <h2 id="bag-drawer-title" className="font-display text-2xl font-semibold tracking-tight">
                  Shopping bag <span className="tabular text-base text-[var(--muted)]">({totalCount})</span>
                </h2>
              </div>
              <button
                ref={closeBtnRef}
                type="button"
                onClick={closeBag}
                aria-label="Close bag drawer"
                className="btn-press inline-flex h-11 w-11 items-center justify-center border border-[var(--border)] hover:border-[var(--ink)]"
              >
                <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
              </button>
            </div>

            <div className="border-b border-[var(--border)] bg-[var(--surface-alt)] px-5 py-3">
              <p className="text-xs font-medium text-[var(--ink)]">
                {remainingForFreeShipping === 0
                  ? "Complimentary insured Milan courier unlocked."
                  : `Add ${formatMoney(remainingForFreeShipping)} more for complimentary courier delivery.`}
              </p>
              <div className="mt-2 h-1 w-full overflow-hidden bg-[var(--border)]">
                <div
                  className="h-full bg-[var(--accent)] transition-all duration-300"
                  style={{ width: `${shippingProgress}%` }}
                />
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-4">
              {items.length === 0 ? (
                <div className="flex h-full flex-col items-center justify-center py-12 text-center">
                  <div className="mb-4 flex h-14 w-14 items-center justify-center border border-[var(--border)] bg-[var(--surface-alt)]">
                    <ShoppingBag className="h-6 w-6 text-[var(--muted)]" strokeWidth={1.5} aria-hidden="true" />
                  </div>
                  <h3 className="font-display text-2xl font-medium">Your shopping bag is empty</h3>
                  <p className="mt-1.5 max-w-[28ch] text-sm text-[var(--muted)]">
                    Explore Lake Como silk dresses, tailored Italian wool, soft cashmere, and Florentine leather.
                  </p>
                  <Link
                    href="/shop"
                    onClick={closeBag}
                    className="btn-press mt-6 inline-flex min-h-[48px] items-center justify-center bg-[var(--accent)] px-7 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                  >
                    Browse the collection
                  </Link>
                </div>
              ) : (
                <ul className="divide-y divide-[var(--border)]">
                  {items.map((item) => (
                    <li key={item.key} className="flex gap-4 py-4">
                      <Link
                        href={`/product/${item.slug}`}
                        onClick={closeBag}
                        className="h-24 w-20 shrink-0 overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)]"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          width={160}
                          height={200}
                          className="h-full w-full object-cover object-top"
                        />
                      </Link>

                      <div className="flex min-w-0 flex-1 flex-col justify-between">
                        <div className="flex items-start justify-between gap-2">
                          <div className="min-w-0">
                            <Link
                              href={`/product/${item.slug}`}
                              onClick={closeBag}
                              className="block truncate text-sm font-medium hover:text-[var(--accent)]"
                            >
                              {item.name}
                            </Link>
                            <p className="mt-0.5 text-xs text-[var(--muted)]">
                              {item.color}, size {item.size}
                            </p>
                            <p className="truncate text-[11px] text-[var(--muted)]">
                              {item.editionLabel}
                            </p>
                          </div>
                          <span className="tabular text-sm font-medium">
                            {formatMoney(item.unitPrice * item.qty)}
                          </span>
                        </div>

                        <div className="mt-3 flex items-center justify-between">
                          <div className="inline-flex items-center border border-[var(--border)]">
                            <button
                              type="button"
                              aria-label={`Decrease quantity of ${item.name}`}
                              onClick={() => updateQty(item.key, item.qty - 1)}
                              className="btn-press inline-flex h-11 w-11 items-center justify-center hover:bg-[var(--surface-alt)]"
                            >
                              <Minus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <span className="tabular px-2.5 text-sm font-medium">{item.qty}</span>
                            <button
                              type="button"
                              aria-label={`Increase quantity of ${item.name}`}
                              onClick={() => updateQty(item.key, item.qty + 1)}
                              className="btn-press inline-flex h-11 w-11 items-center justify-center hover:bg-[var(--surface-alt)]"
                            >
                              <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>

                          <button
                            type="button"
                            onClick={() => removeItem(item.key)}
                            aria-label={`Remove ${item.name} from bag`}
                            className="inline-flex min-h-[44px] items-center gap-1.5 px-2.5 text-xs font-medium text-[var(--muted)] hover:text-[var(--error)]"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            Remove
                          </button>
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              )}
            </div>

            {items.length > 0 ? (
              <div className="space-y-3 border-t border-[var(--border)] bg-[var(--surface)] px-5 py-4">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-[var(--muted)]">Courier delivery</span>
                  <span className="tabular font-medium">
                    {remainingForFreeShipping === 0 ? "Complimentary" : "$25"}
                  </span>
                </div>
                <div className="flex items-center justify-between text-base font-semibold">
                  <span>Subtotal</span>
                  <span className="tabular">{formatMoney(subtotal)}</span>
                </div>
                <p className="text-xs text-[var(--muted)]">
                  30-day complimentary returns with cotton garment cover included.
                </p>
                <Link
                  href="/checkout"
                  onClick={closeBag}
                  className="btn-press flex min-h-[52px] w-full items-center justify-center bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
                >
                  Proceed to guest checkout, {formatMoney(subtotal)}
                </Link>
              </div>
            ) : null}
          </motion.aside>
        </div>
      ) : null}
    </AnimatePresence>
  );
}
