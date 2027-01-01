"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { MareFooterWordmark } from "@/components/BrandMark";

export function SiteFooter() {
  const [email, setEmail] = useState("");
  const [joined, setJoined] = useState(false);
  const [emailError, setEmailError] = useState("");

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = email.trim();
    if (!cleaned || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(cleaned)) {
      setEmailError("Enter a valid email address.");
      return;
    }
    setEmailError("");
    setJoined(true);
  };

  return (
    <footer className="overflow-hidden border-t border-white/10 bg-[#120D0B] text-[#F7F1E8]">
      <div className="mx-auto max-w-[1400px] px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-8 border-b border-white/15 pb-12 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-xs font-medium text-[#C9A461]">
              Milan, Como and Florence
            </p>
            <h2 className="font-display mt-3 max-w-2xl text-4xl font-light italic leading-[1.05] sm:text-5xl">
              Cut cleanly in Milan. Finished by hand.
            </h2>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Link
              href="/shop"
              className="btn-press inline-flex min-h-[50px] items-center justify-center gap-2 border border-[#C9A461] bg-[#C9A461] px-7 text-sm font-medium text-[#120D0B] hover:border-[#F7F1E8] hover:bg-[#F7F1E8]"
            >
              Browse all pieces
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-10 py-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-display text-2xl font-medium">Private salon notes</p>
            <p className="mt-2 max-w-sm text-sm text-[#B5A69A]">
              Receive seasonal release dates from Via Brera and private fitting invitations twice a year.
            </p>

            {joined ? (
              <div className="mt-4 flex items-center gap-2 border border-[#4ADE80]/40 bg-[#4ADE80]/10 p-3.5 text-sm text-[#4ADE80]">
                <Check className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Invitation recorded for {email}.</span>
              </div>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="mt-4 max-w-md">
                <div className="flex flex-col gap-2.5 sm:flex-row">
                  <label htmlFor="mare-footer-email" className="sr-only">
                    Email address for salon notes
                  </label>
                  <input
                    id="mare-footer-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="name@domain.com"
                    className="h-12 w-full shrink-0 border border-white/25 bg-white/5 px-4 text-sm text-[#F7F1E8] placeholder:text-[#B5A69A]/70 sm:flex-1"
                  />
                  <button
                    type="submit"
                    className="btn-press h-12 shrink-0 bg-[#F7F1E8] px-6 text-sm font-medium text-[#120D0B] hover:bg-[#C9A461]"
                  >
                    Join list
                  </button>
                </div>
                {emailError ? (
                  <p className="mt-1.5 text-xs text-red-400" role="alert">
                    {emailError}
                  </p>
                ) : null}
              </form>
            )}
          </div>

          <div className="grid grid-cols-2 gap-8 sm:grid-cols-3 lg:col-span-7">
            <div>
              <h3 className="text-xs font-medium text-[#B5A69A]">
                Collections
              </h3>
              <ul className="mt-3 space-y-1 text-sm">
                <li>
                  <Link href="/collections/dresses" className="inline-flex min-h-[44px] items-center hover:text-[#C9A461]">
                    Silk and dresses
                  </Link>
                </li>
                <li>
                  <Link href="/collections/tailoring" className="inline-flex min-h-[44px] items-center hover:text-[#C9A461]">
                    Evening tailoring
                  </Link>
                </li>
                <li>
                  <Link href="/collections/knitwear" className="inline-flex min-h-[44px] items-center hover:text-[#C9A461]">
                    Cashmere knitwear
                  </Link>
                </li>
                <li>
                  <Link href="/collections/leather" className="inline-flex min-h-[44px] items-center hover:text-[#C9A461]">
                    Florentine leather
                  </Link>
                </li>
              </ul>
            </div>

            <div>
              <h3 className="text-xs font-medium text-[#B5A69A]">
                The house
              </h3>
              <ul className="mt-3 space-y-1 text-sm">
                <li>
                  <Link href="/capsule" className="inline-flex min-h-[44px] items-center hover:text-[#C9A461]">
                    Evening capsule
                  </Link>
                </li>
                <li>
                  <Link href="/runway" className="inline-flex min-h-[44px] items-center hover:text-[#C9A461]">
                    Runway looks
                  </Link>
                </li>
                <li>
                  <Link href="/about" className="inline-flex min-h-[44px] items-center hover:text-[#C9A461]">
                    About Maison Maré
                  </Link>
                </li>
                <li>
                  <Link href="/contact" className="inline-flex min-h-[44px] items-center hover:text-[#C9A461]">
                    Private fittings
                  </Link>
                </li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1">
              <h3 className="text-xs font-medium text-[#B5A69A]">
                Milan showroom
              </h3>
              <address className="mt-4 space-y-1.5 not-italic text-sm text-[#F7F1E8]/90">
                <p className="font-medium text-white">Via Brera 24</p>
                <p className="text-[#B5A69A]">20121 Milano MI, Italy</p>
                <p className="text-[#B5A69A]">Monday to Saturday, 10:30 to 19:30</p>
                <p className="pt-2">
                  <a
                    href="mailto:concierge@maisonmare.it"
                    className="inline-flex min-h-[44px] items-center underline decoration-[#B5A69A] underline-offset-4 hover:text-[#C9A461]"
                  >
                    concierge@maisonmare.it
                  </a>
                </p>
              </address>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-between gap-4 border-t border-white/15 pt-6 text-xs text-[#B5A69A] sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} Maison Maré Milano.</p>
          <div className="flex flex-wrap items-center gap-5">
            <Link href="/contact#visit-faq" className="inline-flex min-h-[44px] items-center hover:text-white">
              Returns policy
            </Link>
            <Link href="/checkout" className="inline-flex min-h-[44px] items-center hover:text-white">
              Guest checkout
            </Link>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[1400px] overflow-hidden px-4 pt-2 sm:px-6 lg:px-8">
        <MareFooterWordmark />
      </div>
    </footer>
  );
}
