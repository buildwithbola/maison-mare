"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "motion/react";
import {
  ArrowRight,
  ChevronDown,
  ChevronRight,
  Menu,
  Moon,
  Search,
  ShoppingBag,
  Sun,
  X,
} from "lucide-react";
import { MareLogo } from "@/components/BrandMark";
import { CATEGORIES, PRODUCTS, formatMoney, type CategorySlug } from "@/data/products";
import { useStore } from "@/context/StoreContext";
import { useDialogFocusTrap } from "@/lib/useDialogFocusTrap";

export function SiteHeader() {
  const pathname = usePathname();
  const { theme, toggleTheme, totalCount, openBag, openSearch } = useStore();
  const [megaOpen, setMegaOpen] = useState(false);
  const [activeCatSlug, setActiveCatSlug] = useState<CategorySlug>("dresses");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const openedByHoverRef = useRef(false);

  const mobileDrawerRef = useRef<HTMLDivElement>(null);
  const mobileCloseRef = useRef<HTMLButtonElement>(null);
  useDialogFocusTrap(mobileOpen, () => setMobileOpen(false), mobileDrawerRef, mobileCloseRef);

  useEffect(() => {
    const onScroll = () => {
      const threshold = Math.min(440, Math.round(window.innerHeight * 0.52));
      setScrolled(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  useEffect(() => {
    if (!megaOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMegaOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [megaOpen]);

  const overDarkHero = pathname === "/" && !scrolled && !megaOpen;
  const activeCategory =
    CATEGORIES.find((c) => c.slug === activeCatSlug) ?? CATEGORIES[0];
  const activeCategoryProducts = PRODUCTS.filter((p) => p.category === activeCategory.slug);
  const previewProduct = activeCategoryProducts[0] ?? PRODUCTS[0];

  return (
    <>
      <header
        className={`sticky top-0 z-40 w-full border-b transition-colors duration-250 ${
          overDarkHero
            ? "border-white/15 bg-[#120D0B]/48 text-[#FBF8F3] backdrop-blur-md"
            : "border-[var(--border)] bg-[var(--header-glass)] text-[var(--ink)] backdrop-blur-md"
        }`}
        onMouseLeave={() => {
          openedByHoverRef.current = false;
          setMegaOpen(false);
        }}
      >
        {/* Row 1: Quiet Editorial Masthead (Unboxed borderless utilities, centered MARÉ) */}
        <div className="mx-auto grid h-16 md:h-14 max-w-[1400px] grid-cols-[1fr_auto_1fr] items-center gap-2 px-3 sm:px-6 lg:px-8">
          {/* Left: Mobile Menu+Search / Desktop House Service Whisper */}
          <div className="flex items-center justify-start gap-1">
            <button
              type="button"
              onClick={() => setMobileOpen(true)}
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              className="btn-press inline-flex h-11 w-11 shrink-0 items-center justify-center transition-opacity hover:opacity-70 md:hidden"
            >
              <Menu className="h-5 w-5" strokeWidth={1.4} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={openSearch}
              aria-label="Search collection"
              className="btn-press inline-flex h-11 w-11 shrink-0 items-center justify-center transition-opacity hover:opacity-70 md:hidden"
            >
              <Search className="h-[18px] w-[18px]" strokeWidth={1.4} aria-hidden="true" />
            </button>

            <p className="hidden md:block text-xs opacity-75">
              Complimentary Milan courier and 30-day returns
            </p>
          </div>

          {/* Center: Signature Diamond Crest + MARÉ Wordmark */}
          <div className="flex items-center justify-center">
            <Link
              href="/"
              aria-label="Maison Maré home"
              className="inline-flex min-h-[44px] items-center justify-center px-2 transition-opacity hover:opacity-80"
            >
              <MareLogo />
            </Link>
          </div>

          {/* Right: Borderless Text & Icon Utilities */}
          <div className="flex items-center justify-end gap-1 sm:gap-5">
            <button
              type="button"
              onClick={openSearch}
              aria-label="Search collection"
              className="hidden md:inline-flex min-h-[44px] items-center gap-2 text-xs font-medium transition-opacity hover:opacity-65"
            >
              <Search className="h-4 w-4 shrink-0" strokeWidth={1.4} aria-hidden="true" />
              <span>Search</span>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              aria-label={`Switch to ${theme === "light" ? "evening dark" : "daylight"} mode`}
              className="inline-flex h-11 w-11 md:w-auto md:px-1 shrink-0 items-center justify-center transition-opacity hover:opacity-65"
            >
              {theme === "light" ? (
                <Moon className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
              ) : (
                <Sun className="h-4 w-4" strokeWidth={1.4} aria-hidden="true" />
              )}
            </button>

            <button
              type="button"
              onClick={openBag}
              aria-label={`Open shopping bag (${totalCount} items)`}
              className="inline-flex min-h-[44px] shrink-0 items-center gap-2 px-1.5 text-xs font-medium transition-opacity hover:opacity-65"
            >
              <span className="relative inline-flex items-center">
                <ShoppingBag className="h-4 w-4 shrink-0" strokeWidth={1.4} aria-hidden="true" />
                {totalCount > 0 ? (
                  <span
                    aria-hidden="true"
                    className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-[var(--gold)]"
                  />
                ) : null}
              </span>
              <span className="tabular">
                <span className="hidden sm:inline">Bag </span>({totalCount})
              </span>
            </button>
          </div>
        </div>

        {/* Row 2 (Desktop): Centered Milanese Runway Navigation Strip */}
        <nav
          aria-label="Primary navigation"
          className={`hidden md:flex h-11 items-center justify-center border-t ${
            overDarkHero ? "border-white/12" : "border-[var(--border)]"
          }`}
        >
          <div className="flex items-center gap-8 lg:gap-11">
            <button
              type="button"
              aria-expanded={megaOpen}
              onClick={(e) => {
                if (e.detail > 0 && openedByHoverRef.current) {
                  openedByHoverRef.current = false;
                  return;
                }
                setMegaOpen((o) => !o);
              }}
              onMouseEnter={() => {
                if (!megaOpen) openedByHoverRef.current = true;
                setMegaOpen(true);
              }}
              className={`group relative inline-flex h-11 items-center gap-1.5 text-[13px] font-medium transition-opacity hover:opacity-75 ${
                megaOpen ? "opacity-100" : ""
              }`}
            >
              <span>Collections</span>
              <ChevronDown
                className={`h-3.5 w-3.5 transition-transform duration-200 ${megaOpen ? "rotate-180" : ""}`}
                aria-hidden="true"
              />
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-current transition-transform duration-250 origin-center ${
                  megaOpen ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                }`}
              />
            </button>

            {[
              { href: "/capsule", label: "Evening capsule" },
              { href: "/runway", label: "Runway" },
              { href: "/about", label: "The house" },
              { href: "/contact", label: "Milan showroom" },
            ].map((item) => {
              const active = pathname === item.href;
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={() => setMegaOpen(false)}
                  className="group relative inline-flex h-11 items-center text-[13px] font-medium transition-opacity hover:opacity-75"
                >
                  <span>{item.label}</span>
                  <span
                    aria-hidden="true"
                    className={`absolute inset-x-0 bottom-0 h-[1.5px] bg-current transition-transform duration-250 origin-center ${
                      active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </div>
        </nav>

        {/* Bespoke Gallery Index Dropdown (Interactive Hover Editorial Preview, ZERO boxed cards) */}
        <AnimatePresence>
          {megaOpen ? (
            <motion.div
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -4 }}
              transition={{ duration: 0.2, ease: [0.22, 1, 0.36, 1] }}
              className="hidden md:block absolute left-0 right-0 top-full border-b border-[var(--border)] bg-[var(--surface)] text-[var(--ink)] shadow-[0_24px_60px_rgba(18,13,11,0.14)]"
            >
              <div className="mx-auto grid max-w-[1400px] grid-cols-12 gap-10 px-6 py-9 lg:px-8">
                {/* Column 1: Oversized Editorial Collection Index */}
                <div className="col-span-5 flex flex-col justify-between border-r border-[var(--border)] pr-8">
                  <div>
                    <p className="text-xs font-medium text-[var(--muted)]">
                      Browse by collection
                    </p>
                    <ul className="mt-4 divide-y divide-[var(--border)]">
                      {CATEGORIES.map((cat) => {
                        const isFocused = cat.slug === activeCategory.slug;
                        const count = PRODUCTS.filter((p) => p.category === cat.slug).length;
                        return (
                          <li key={cat.slug}>
                            <Link
                              href={`/collections/${cat.slug}`}
                              onMouseEnter={() => setActiveCatSlug(cat.slug)}
                              onFocus={() => setActiveCatSlug(cat.slug)}
                              onClick={() => setMegaOpen(false)}
                              className="group flex items-baseline justify-between py-3.5 transition-colors"
                            >
                              <span
                                className={`font-display text-3xl transition-colors ${
                                  isFocused
                                    ? "italic font-medium text-[var(--accent)]"
                                    : "font-normal text-[var(--ink)] group-hover:text-[var(--accent)]"
                                }`}
                              >
                                {cat.label}
                              </span>
                              <span className="inline-flex items-center gap-2 text-xs text-[var(--muted)]">
                                <span>{count} pieces</span>
                                <ArrowRight
                                  className={`h-3.5 w-3.5 transition-transform duration-200 ${
                                    isFocused ? "translate-x-1 text-[var(--accent)]" : ""
                                  }`}
                                  aria-hidden="true"
                                />
                              </span>
                            </Link>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  <div className="mt-6 flex items-center justify-between pt-4 text-xs">
                    <Link
                      href="/shop"
                      onClick={() => setMegaOpen(false)}
                      className="inline-flex items-center gap-1.5 font-medium text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-4 hover:text-[var(--accent)]"
                    >
                      View all {PRODUCTS.length} pieces
                    </Link>
                    <Link
                      href="/capsule"
                      onClick={() => setMegaOpen(false)}
                      className="text-[var(--muted)] hover:text-[var(--ink)]"
                    >
                      Evening capsule (save 12%)
                    </Link>
                  </div>
                </div>

                {/* Column 2: Dynamic Pieces Inside the Hovered Collection */}
                <div className="col-span-4 flex flex-col justify-between">
                  <div>
                    <p className="text-xs font-medium text-[var(--accent)]">
                      In {activeCategory.label.toLowerCase()}
                    </p>
                    <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
                      {activeCategory.heroSummary}
                    </p>

                    <ul className="mt-6 space-y-3">
                      {activeCategoryProducts.map((piece) => (
                        <li key={piece.id}>
                          <Link
                            href={`/product/${piece.slug}`}
                            onClick={() => setMegaOpen(false)}
                            className="group flex items-baseline justify-between gap-4 border-b border-transparent py-1.5 text-sm transition-colors hover:border-[var(--border)]"
                          >
                            <span className="font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                              {piece.name}
                            </span>
                            <span className="tabular shrink-0 text-xs text-[var(--muted)]">
                              {formatMoney(piece.price)}
                            </span>
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Link
                    href={`/collections/${activeCategory.slug}`}
                    onClick={() => setMegaOpen(false)}
                    className="mt-6 inline-flex min-h-[44px] items-center gap-2 self-start text-sm font-medium text-[var(--ink)] hover:text-[var(--accent)]"
                  >
                    Enter {activeCategory.label.toLowerCase()}
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>

                {/* Column 3: Tall Editorial Portrait Preview (Swaps Live on Hover) */}
                <div className="col-span-3">
                  <Link
                    href={`/product/${previewProduct.slug}`}
                    onClick={() => setMegaOpen(false)}
                    className="group block"
                  >
                    <div className="relative aspect-[4/5] w-full overflow-hidden bg-[var(--surface-alt)]">
                      <img
                        key={previewProduct.slug}
                        src={previewProduct.image}
                        alt={previewProduct.imageAlt}
                        width={420}
                        height={525}
                        className={`h-full w-full object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] ${
                          previewProduct.imagePos ?? "object-top"
                        }`}
                      />
                    </div>
                    <div className="mt-3 flex items-baseline justify-between gap-2">
                      <span className="font-display text-lg font-medium text-[var(--ink)] group-hover:text-[var(--accent)]">
                        {previewProduct.name}
                      </span>
                      <span className="tabular text-xs text-[var(--muted)]">
                        {formatMoney(previewProduct.price)}
                      </span>
                    </div>
                  </Link>
                </div>
              </div>
            </motion.div>
          ) : null}
        </AnimatePresence>
      </header>

      {/* Full-Screen Mobile Drawer rendered OUTSIDE header/backdrop-blur */}
      <AnimatePresence>
        {mobileOpen ? (
          <div className="fixed inset-0 z-50 md:hidden">
            <motion.div
              aria-hidden="true"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={() => setMobileOpen(false)}
              className="fixed inset-0 bg-[var(--overlay)]"
            />
            <motion.div
              ref={mobileDrawerRef}
              role="dialog"
              aria-modal="true"
              aria-label="Mobile navigation menu"
              initial={{ x: "-100%" }}
              animate={{ x: 0 }}
              exit={{ x: "-100%" }}
              transition={{ type: "spring", stiffness: 320, damping: 32, mass: 0.9 }}
              className="fixed inset-y-0 left-0 flex w-full max-w-[340px] flex-col bg-[var(--surface)] text-[var(--ink)] shadow-2xl"
            >
              <div className="flex h-16 items-center justify-between border-b border-[var(--border)] px-4">
                <MareLogo compactOnMobile={false} />
                <button
                  ref={mobileCloseRef}
                  type="button"
                  onClick={() => setMobileOpen(false)}
                  aria-label="Close navigation menu"
                  className="inline-flex h-11 w-11 items-center justify-center"
                >
                  <X className="h-5 w-5" strokeWidth={1.5} aria-hidden="true" />
                </button>
              </div>

              <div className="border-b border-[var(--border)] p-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openSearch();
                  }}
                  className="flex h-12 w-full items-center gap-3 border border-[var(--border-strong)] bg-[var(--surface-alt)] px-4 text-left text-sm text-[var(--muted)]"
                >
                  <Search className="h-4 w-4 shrink-0 text-[var(--ink)]" aria-hidden="true" />
                  <span>Search silk, cashmere, leather...</span>
                </button>
              </div>

              <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-4 py-3">
                <ul className="divide-y divide-[var(--border)]">
                  <li>
                    <Link
                      href="/shop"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[52px] items-center justify-between font-display text-xl font-semibold"
                    >
                      <span>All pieces ({PRODUCTS.length})</span>
                      <ChevronRight className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                    </Link>
                  </li>
                  {CATEGORIES.map((cat) => (
                    <li key={cat.slug}>
                      <Link
                        href={`/collections/${cat.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-[50px] items-center justify-between text-sm font-medium"
                      >
                        <span>{cat.label}</span>
                        <ChevronRight className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href="/capsule"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[50px] items-center justify-between text-sm"
                    >
                      <span>Evening capsule (save 12%)</span>
                      <ChevronRight className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/runway"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[50px] items-center justify-between text-sm"
                    >
                      <span>Runway looks</span>
                      <ChevronRight className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/about"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[50px] items-center justify-between text-sm"
                    >
                      <span>The house in Milan</span>
                      <ChevronRight className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/contact"
                      onClick={() => setMobileOpen(false)}
                      className="flex min-h-[50px] items-center justify-between text-sm"
                    >
                      <span>Milan showroom</span>
                      <ChevronRight className="h-4 w-4 text-[var(--muted)]" aria-hidden="true" />
                    </Link>
                  </li>
                </ul>
              </nav>

              <div className="space-y-3 border-t border-[var(--border)] bg-[var(--surface-alt)] p-4">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    openBag();
                  }}
                  className="flex min-h-[48px] w-full items-center justify-between bg-[var(--ink)] px-5 text-sm font-medium text-[var(--bg)]"
                >
                  <span>Open shopping bag</span>
                  <span className="tabular">{totalCount} items</span>
                </button>

                <button
                  type="button"
                  onClick={toggleTheme}
                  className="flex min-h-[44px] w-full items-center justify-between border border-[var(--border-strong)] bg-[var(--surface)] px-4 text-sm font-medium"
                >
                  <span>Appearance</span>
                  <span className="capitalize">{theme}</span>
                </button>
              </div>
            </motion.div>
          </div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
