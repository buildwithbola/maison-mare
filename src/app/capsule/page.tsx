import type { Metadata } from "next";
import Link from "next/link";
import { EveningCapsuleBuilder } from "@/components/EveningCapsuleBuilder";

export const metadata: Metadata = {
  title: "Evening Capsule Builder, Maison Maré",
  description:
    "Pair one silk base, one tailored outer layer, and one Florentine leather bag for an automatic 12% savings in your shopping bag.",
};

export default function CapsulePage() {
  return (
    <div className="w-full pb-12">
      <div className="mx-auto max-w-[1400px] px-4 pt-8 sm:px-6 lg:px-8">
        <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs text-[var(--muted)]">
          <Link href="/" className="transition-colors hover:text-[var(--ink)]">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span aria-current="page" className="font-medium text-[var(--ink)]">
            Evening capsule
          </span>
        </nav>
      </div>

      <EveningCapsuleBuilder />
    </div>
  );
}
