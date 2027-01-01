import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { RunwayLookStrip } from "@/components/RunwayLookStrip";
import { formatMoney } from "@/data/products";

export const metadata: Metadata = {
  title: "Autumn and Winter Runway, Maison Maré",
  description:
    "Milan presentation showcasing Lake Como silk dresses, tailored wool coats, soft cashmere knitwear, and Florentine leather.",
};

const RUNWAY_CHAPTERS = [
  {
    chapter: "First chapter",
    title: "Fluid silk in courtyard light",
    copy: "Smooth Lake Como silk slips and draped midis cut cleanly so they glide with every step through open limestone arcades.",
    imageA: "/images/mare-hero-01.jpg",
    imageB: "/images/mare-dress-ivory.jpg",
    href: "/product/como-bias-silk-slip-dress",
    cta: `View Como Silk Slip, ${formatMoney(540)}`,
  },
  {
    chapter: "Second chapter",
    title: "Evening oxblood and soft tailoring",
    copy: "Rich wine-toned evening dresses balanced with clean-shouldered jackets and flowing high-waist trousers.",
    imageA: "/images/mare-detail-fabrics.jpg",
    imageB: "/images/mare-dress-oxblood.jpg",
    href: "/product/venetian-draped-satin-midi",
    cta: `View Venetian Satin Midi, ${formatMoney(620)}`,
  },
  {
    chapter: "Third chapter",
    title: "Warm wool, cashmere, and leather",
    copy: "Weightless Italian cashmere knitwear layered under double-breasted camel wool and finished with hand-stitched Tuscan bags.",
    imageA: "/images/mare-craft-table.jpg",
    imageB: "/images/mare-coat-camel.jpg",
    href: "/product/brera-double-breasted-wool-coat",
    cta: `View Brera Wool Coat, ${formatMoney(920)}`,
  },
];

export default function RunwayPage() {
  return (
    <div className="w-full pb-14">
      <section className="mx-auto max-w-[1400px] px-4 pb-8 pt-10 sm:px-6 lg:px-8">
        <p className="text-xs font-medium text-[var(--accent)]">
          Palazzo Brera, Autumn and Winter
        </p>
        <h1 className="font-display mt-2 text-4xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-6xl">
          Runway <span className="italic font-normal">presentation.</span>
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          Four coordinated Milan looks presented in warm stone light. Select any look below to choose sizes and add pieces straight to your bag.
        </p>
      </section>

      <RunwayLookStrip />

      <section className="mx-auto max-w-[1400px] space-y-16 px-4 py-14 sm:px-6 lg:px-8">
        {RUNWAY_CHAPTERS.map((item) => (
          <div
            key={item.chapter}
            className="grid grid-cols-1 gap-8 border-t border-[var(--border)] pt-10 lg:grid-cols-12 lg:items-center"
          >
            <div className="space-y-4 lg:col-span-4">
              <span className="inline-block border border-[var(--border-strong)] px-3 py-1 text-xs font-medium text-[var(--ink)]">
                {item.chapter}
              </span>
              <h2 className="font-display text-3xl font-semibold leading-tight text-[var(--ink)]">
                {item.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--muted)]">{item.copy}</p>
              <Link
                href={item.href}
                className="btn-press inline-flex min-h-[48px] items-center gap-2 bg-[var(--ink)] px-6 text-sm font-medium text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
              >
                {item.cta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:col-span-8">
              <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)]">
                <img
                  src={item.imageA}
                  alt={`${item.title} editorial frame`}
                  width={900}
                  height={1100}
                  className="aspect-[4/5] h-full w-full object-cover object-top"
                />
              </div>
              <div className="overflow-hidden border border-[var(--border)] bg-[var(--surface-alt)]">
                <img
                  src={item.imageB}
                  alt={`${item.title} garment detail`}
                  width={900}
                  height={1100}
                  className="aspect-[4/5] h-full w-full object-cover object-top"
                />
              </div>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}
