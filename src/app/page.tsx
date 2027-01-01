"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight } from "lucide-react";
import { PRODUCTS } from "@/data/products";
import { ProductCard } from "@/components/ProductCard";
import { RunwayLookStrip } from "@/components/RunwayLookStrip";
import { HandwrittenManifesto } from "@/components/HandwrittenManifesto";
import { ClientFitNotes } from "@/components/ClientFitNotes";

const SILK_DRESSES = PRODUCTS.filter((p) => p.category === "dresses");

const SEASON_SIGNATURES = [
  "brera-double-breasted-wool-coat",
  "espresso-silk-lapel-smoking-blazer",
  "fine-silk-cashmere-turtleneck",
  "firenze-structured-saddle-bag",
]
  .map((slug) => PRODUCTS.find((p) => p.slug === slug))
  .filter((p): p is (typeof PRODUCTS)[number] => Boolean(p));

export default function HomePage() {
  const heroRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const heroMediaY = useTransform(scrollYProgress, [0, 1], ["0%", "8%"]);

  return (
    <div className="w-full">
      {/* CHAPTER 1: Full-Bleed Milanese Palazzo Hero */}
      <section
        ref={heroRef}
        className="relative -mt-16 md:-mt-[100px] flex min-h-[540px] h-[78svh] md:min-h-[640px] md:h-[100svh] max-h-[880px] w-full flex-col justify-end overflow-hidden bg-[#120D0B] text-[#FBF8F3]"
      >
        <motion.div style={{ y: heroMediaY }} className="absolute inset-0">
          <img
            src="/images/mare-hero-01.jpg"
            alt="Woman in an ivory Lake Como silk dress walking through a sunlit stone colonnade in Milan"
            width={1920}
            height={1080}
            fetchPriority="high"
            loading="eager"
            className="h-full w-full object-cover object-top md:object-[center_22%]"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0"
            style={{
              background:
                "linear-gradient(90deg, rgba(18,13,11,0.52) 0%, rgba(18,13,11,0.18) 44%, rgba(18,13,11,0) 70%), linear-gradient(180deg, rgba(18,13,11,0.42) 0%, rgba(18,13,11,0.06) 28%, rgba(18,13,11,0.22) 56%, rgba(18,13,11,0.88) 100%)",
            }}
          />
        </motion.div>

        <div className="relative z-10 mx-auto w-full max-w-[1400px] px-4 pb-10 pt-28 text-left sm:px-6 sm:pb-12 lg:px-8 lg:pb-16">
          <div className="max-w-3xl">
            <p className="text-sm font-medium text-[#E6C78A]">
              Milan Autumn and Winter
            </p>

            <h1 className="font-display mt-2.5 text-[clamp(2.55rem,5.8vw,5.5rem)] font-light leading-[0.95] tracking-[-0.02em] text-[#FBF8F3]">
              Silk that moves{" "}
              <span className="block italic font-normal sm:inline">
                like water.
              </span>
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-relaxed text-[#F7F1E8]/90 sm:text-base">
              Lake Como silk, Italian wool tailoring, soft cashmere knitwear, and Florentine leather made in small Milan runs.
            </p>
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3 sm:mt-9">
            <Link
              href="/shop"
              className="btn-press inline-flex min-h-[48px] items-center justify-center gap-2 bg-[#FBF8F3] px-7 text-sm font-medium text-[#1B1411] hover:bg-[#C9A461]"
            >
              Shop the collection
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>

            <Link
              href="/runway"
              className="btn-press inline-flex min-h-[48px] items-center justify-center border border-white/40 bg-[#120D0B]/45 px-6 text-sm font-medium text-[#FBF8F3] backdrop-blur-sm hover:border-[#C9A461] hover:text-[#C9A461]"
            >
              View runway
            </Link>
          </div>
        </div>
      </section>

      {/* CHAPTER 2: Full-Bleed Venetian Oxblood Handwritten Manifesto */}
      <HandwrittenManifesto />

      {/* CHAPTER 3: Flagship Silk Collection */}
      <section
        aria-labelledby="silk-heading"
        className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      >
        <div className="mb-10 flex flex-col justify-between gap-4 sm:mb-12 sm:flex-row sm:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[var(--accent)]">
              Lake Como mulberry silk
            </p>
            <h2
              id="silk-heading"
              className="font-display mt-2 text-4xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-5xl"
            >
              Silk and dresses
            </h2>
          </div>

          <Link
            href="/collections/dresses"
            className="inline-flex min-h-[44px] shrink-0 items-center gap-2 text-sm font-medium text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-8 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
          >
            Explore silk and dresses
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <div className="grid grid-cols-2 items-stretch gap-x-4 gap-y-10 md:grid-cols-3 sm:gap-x-7 lg:gap-x-10">
          {SILK_DRESSES.map((product) => (
            <ProductCard key={product.id} product={product} priority />
          ))}
        </div>
      </section>

      {/* CHAPTER 4: Full-Bleed Cypress Emerald Runway Strip */}
      <RunwayLookStrip />

      {/* CHAPTER 5: Curated Season Signatures across Tailoring, Cashmere, and Leather */}
      <section
        aria-labelledby="signatures-heading"
        className="mx-auto max-w-[1400px] px-4 py-20 sm:px-6 sm:py-28 lg:px-8"
      >
        <div className="mb-10 flex flex-col justify-between gap-6 sm:mb-12 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-xs font-medium text-[var(--accent)]">
              Tailoring, knitwear, and leather
            </p>
            <h2
              id="signatures-heading"
              className="font-display mt-2 text-4xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-5xl"
            >
              Season signatures
            </h2>
          </div>

          <nav
            aria-label="Browse remaining collections"
            className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm font-medium text-[var(--muted)]"
          >
            <Link
              href="/collections/tailoring"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[var(--ink)]"
            >
              Evening tailoring
            </Link>
            <Link
              href="/collections/knitwear"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[var(--ink)]"
            >
              Cashmere knitwear
            </Link>
            <Link
              href="/collections/leather"
              className="inline-flex min-h-[44px] items-center transition-colors hover:text-[var(--ink)]"
            >
              Florentine leather
            </Link>
            <Link
              href="/shop"
              className="inline-flex min-h-[44px] items-center gap-1.5 text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-8 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
            >
              All 12 pieces
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </nav>
        </div>

        <div className="grid grid-cols-2 items-stretch gap-x-4 gap-y-10 sm:gap-x-6 lg:grid-cols-4 lg:gap-x-8">
          {SEASON_SIGNATURES.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* CHAPTER 6: Open Asymmetric Evening Capsule Feature on Limestone */}
      <section className="bg-[var(--surface-alt)] py-20 sm:py-28">
        <div className="mx-auto grid max-w-[1400px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-16 lg:px-8">
          <div className="overflow-hidden lg:col-span-7">
            <img
              src="/images/mare-detail-fabrics.jpg"
              alt="Ivory Lake Como silk, warm camel wool, and dark Florentine leather arranged side by side in warm Milan sunlight"
              width={1000}
              height={750}
              className="aspect-[16/10] h-full w-full object-cover"
            />
          </div>

          <div className="lg:col-span-5">
            <p className="text-xs font-medium text-[var(--accent)]">
              Evening capsule, save 12%
            </p>
            <h2 className="font-display mt-3 text-4xl font-semibold leading-[1.06] tracking-[-0.02em] text-[var(--ink)] sm:text-5xl">
              Pair silk, tailoring, and leather in one look.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Choose one silk base, one tailored outer layer, and one structured leather bag. All three pieces automatically receive 12% off in your bag.
            </p>

            <div className="mt-9">
              <Link
                href="/capsule"
                className="btn-press inline-flex min-h-[50px] items-center justify-center gap-2 bg-[var(--ink)] px-7 text-sm font-medium text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
              >
                Build your capsule
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CHAPTER 7: Rebuilt Interactive Client Fitting Dossier */}
      <ClientFitNotes />

      {/* CHAPTER 8: Serene Borderless Via Brera Showroom Feature */}
      <section className="mx-auto max-w-[1400px] px-4 pb-24 pt-4 sm:px-6 sm:pb-32 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="order-2 lg:order-1 lg:col-span-5">
            <p className="text-xs font-medium text-[var(--accent)]">
              Via Brera 24, Milan
            </p>
            <h2 className="font-display mt-3 text-4xl font-semibold leading-[1.06] tracking-[-0.02em] text-[var(--ink)] sm:text-5xl">
              Visit our sunlit Milan showroom.
            </h2>
            <p className="mt-5 max-w-md text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Try silk dresses in natural daylight, tailor coat sleeves to your arm length, or learn how our four partner workshops across northern Italy craft each run.
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-4">
              <Link
                href="/contact"
                className="btn-press inline-flex min-h-[50px] items-center justify-center gap-2 bg-[var(--accent)] px-7 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
              >
                Book a fitting
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/about"
                className="inline-flex min-h-[50px] items-center px-2 text-sm font-medium text-[var(--ink)] underline decoration-[var(--border-strong)] underline-offset-8 transition-colors hover:text-[var(--accent)] hover:decoration-[var(--accent)]"
              >
                About the house
              </Link>
            </div>
          </div>

          <div className="order-1 overflow-hidden lg:order-2 lg:col-span-7">
            <img
              src="/images/mare-salon-brera.jpg"
              alt="Sunlit stone showroom of Maison Maré off Via Brera in Milan"
              width={1000}
              height={660}
              className="aspect-[16/10] h-full w-full object-cover"
            />
          </div>
        </div>
      </section>
    </div>
  );
}
