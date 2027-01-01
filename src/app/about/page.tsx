import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";

export const metadata: Metadata = {
  title: "The House in Milan, Maison Maré",
  description:
    "How Maison Maré works with small family-run silk, wool, cashmere, and leather workshops across Milan, Como, Bologna, Umbria, and Florence.",
};

const WORKSHOPS = [
  {
    region: "Como, Lombardy",
    title: "Fluid mulberry silk",
    summary:
      "Woven in small seasonal batches and cut gently so dresses skim cleanly without clinging or stiffening.",
  },
  {
    region: "Bologna, Emilia-Romagna",
    title: "Structured Italian tailoring",
    summary:
      "Warm camel wool coats and crisp evening jackets built with soft internal canvas that molds to your shoulders over time.",
  },
  {
    region: "Solomeo, Umbria",
    title: "Weightless cashmere knitwear",
    summary:
      "Fine Italian cashmere and merino yarn knitted smoothly for effortless layering beneath tailored outerwear.",
  },
  {
    region: "Florence, Tuscany",
    title: "Hand-finished calfskin bags",
    summary:
      "Full-grain leather shaped cleanly by hand, sealed with beeswax edges, and fitted with brushed brass clasps.",
  },
];

export default function AboutPage() {
  return (
    <div className="w-full pb-16">
      <section className="mx-auto max-w-[1400px] px-4 py-10 sm:px-6 lg:px-8 lg:py-14">
        <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs text-[var(--muted)]">
          <Link href="/" className="transition-colors hover:text-[var(--ink)]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-medium text-[var(--ink)]">
            The house
          </span>
        </nav>

        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-6">
            <p className="text-xs font-medium text-[var(--accent)]">
              Founded in Milan
            </p>
            <h1 className="font-display mt-2 text-4xl font-semibold leading-[1.04] tracking-[-0.02em] text-[var(--ink)] sm:text-6xl">
              Made slowly across northern Italy.
            </h1>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Maison Maré began on Via Brera with a simple goal: build a small, cohesive wardrobe of silk dresses, warm coats, soft knitwear, and structured leather bags that stay relevant ten winters from now.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
              Rather than releasing dozens of fleeting styles every month, we cut numbered runs of 40 pieces with four long-term family workshops between Lake Como and Florence.
            </p>
          </div>

          <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)] lg:col-span-6">
            <img
              src="/images/mare-craft-table.jpg"
              alt="Silk shears, linen pattern notes, and natural Italian fabric swatches on a sunlit cutting table in Milan"
              width={1000}
              height={750}
              className="aspect-[4/3] h-full w-full object-cover"
            />
          </div>
        </div>
      </section>

      {/* Cypress Emerald 4-Stat Craft Strip */}
      <section className="bg-[var(--emerald)] py-12 text-[#F7F1E8]">
        <div className="mx-auto grid max-w-[1400px] grid-cols-2 gap-6 px-4 sm:px-6 lg:grid-cols-4 lg:px-8">
          <div className="border-l border-white/20 pl-4">
            <p className="font-display text-4xl font-medium">40</p>
            <p className="mt-1 text-xs text-[#E6C78A]">Pieces per numbered run</p>
          </div>
          <div className="border-l border-white/20 pl-4">
            <p className="font-display text-4xl font-medium">4</p>
            <p className="mt-1 text-xs text-[#E6C78A]">Italian family workshops</p>
          </div>
          <div className="border-l border-white/20 pl-4">
            <p className="font-display text-4xl font-medium">100%</p>
            <p className="mt-1 text-xs text-[#E6C78A]">Natural silk, wool, leather</p>
          </div>
          <div className="border-l border-white/20 pl-4">
            <p className="font-display text-4xl font-medium">5 years</p>
            <p className="mt-1 text-xs text-[#E6C78A]">Free seam and clasp care</p>
          </div>
        </div>
      </section>

      {/* Four Partner Workshops */}
      <section className="mx-auto max-w-[1400px] px-4 py-16 sm:px-6 lg:px-8">
        <div className="mb-8 border-b border-[var(--border)] pb-5">
          <p className="text-xs font-medium text-[var(--muted)]">Our makers</p>
          <h2 className="font-display mt-1 text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
            Four workshops, one quiet standard.
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {WORKSHOPS.map((shop) => (
            <div
              key={shop.region}
              className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8"
            >
              <p className="text-xs font-medium text-[var(--accent)]">{shop.region}</p>
              <h3 className="font-display mt-2 text-2xl font-semibold text-[var(--ink)]">
                {shop.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                {shop.summary}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* Via Brera Showroom Callout */}
      <section className="mx-auto max-w-[1400px] px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 border border-[var(--border)] bg-[var(--surface-alt)] lg:grid-cols-12">
          <div className="overflow-hidden lg:col-span-7">
            <img
              src="/images/mare-salon-brera.jpg"
              alt="Sunlit stone showroom off Via Brera in Milan"
              width={1000}
              height={660}
              className="aspect-[16/10] h-full w-full object-cover"
            />
          </div>
          <div className="flex flex-col justify-between p-6 sm:p-10 lg:col-span-5">
            <div>
              <p className="text-xs font-medium text-[var(--accent)]">Via Brera 24, Milan</p>
              <h2 className="font-display mt-2 text-3xl font-semibold text-[var(--ink)]">
                Come feel the fabrics in daylight.
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-[var(--muted)]">
                Our fitting suite is open Monday through Saturday for private appointments, complimentary sleeve or hem adjustments, and five-year leather clasp polishing.
              </p>
            </div>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link
                href="/contact"
                className="btn-press inline-flex min-h-[48px] items-center justify-center gap-2 bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
              >
                Book a fitting
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href="/shop"
                className="btn-press inline-flex min-h-[48px] items-center justify-center border border-[var(--border-strong)] bg-[var(--surface)] px-6 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)]"
              >
                Shop all pieces
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
