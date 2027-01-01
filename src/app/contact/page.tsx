import type { Metadata } from "next";
import Link from "next/link";
import { MilanSalonSection } from "@/components/MilanSalonSection";

export const metadata: Metadata = {
  title: "Milan Showroom and Contact, Maison Maré",
  description:
    "Book a private fitting at Via Brera 24 in Milan or reach our concierge team for sizing, tailoring, and delivery help.",
};

const QUICK_ANSWERS = [
  {
    q: "Do I need an appointment to visit Via Brera 24?",
    a: "Walk-in guests are welcome Monday to Saturday from 10:30 to 19:30. Booking ahead lets us steam and hold specific sizes before you arrive.",
  },
  {
    q: "Can you adjust coat sleeves or silk dress lengths?",
    a: "Yes. Complimentary sleeve and hem tailoring is included for every full-price garment fitted in Milan, usually ready within three business days.",
  },
  {
    q: "How fast does the concierge reply to sizing emails?",
    a: "We reply to concierge@maisonmare.it within one business day with exact flat garment measurements or shade comparisons.",
  },
];

export default function ContactPage() {
  return (
    <div className="w-full pb-16">
      <div className="mx-auto max-w-[1400px] px-4 pt-8 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--muted)]">
          <Link href="/" className="transition-colors hover:text-[var(--ink)]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-medium text-[var(--ink)]">
            Contact and showroom
          </span>
        </nav>
      </div>

      <MilanSalonSection headingAs="h1" />

      <section id="visit-faq" className="mx-auto max-w-[1400px] px-4 pt-8 sm:px-6 lg:px-8">
        <div className="border-t border-[var(--border)] pt-12">
          <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">
            Before your visit
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {QUICK_ANSWERS.map((item) => (
              <div
                key={item.q}
                className="border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <h3 className="font-display text-xl font-semibold text-[var(--ink)]">
                  {item.q}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[var(--muted)]">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
