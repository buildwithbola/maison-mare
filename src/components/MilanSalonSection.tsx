"use client";

import React, { useState } from "react";
import { AlertCircle, Calendar, Check, Clock, Copy, MapPin } from "lucide-react";

const APPOINTMENT_TYPES = [
  "Evening dress fitting",
  "Coat and sleeve tailoring",
  "Private styling visit",
] as const;

const TIME_SLOTS = ["11:00 am", "2:30 pm", "5:00 pm"] as const;

export function MilanSalonSection({ headingAs = "h2" }: { headingAs?: "h1" | "h2" }) {
  const [apptType, setApptType] = useState<(typeof APPOINTMENT_TYPES)[number]>(
    "Evening dress fitting"
  );
  const [timeSlot, setTimeSlot] = useState<(typeof TIME_SLOTS)[number]>("2:30 pm");
  const [date, setDate] = useState("2026-12-23");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [emailTouched, setEmailTouched] = useState(false);
  const [bookingCode, setBookingCode] = useState<string | null>(null);
  const [copiedEmail, setCopiedEmail] = useState(false);

  const emailError =
    emailTouched && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())
      ? "Enter a valid email like name@domain.com for your fitting confirmation."
      : "";

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    setEmailTouched(true);
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) return;
    setBookingCode(`BRERA-${Math.floor(100 + Math.random() * 899)}`);
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText("concierge@maisonmare.it");
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2000);
    } catch {
      setCopiedEmail(false);
    }
  };

  const HeadingTag = headingAs;

  return (
    <section
      id="milan-salon"
      aria-labelledby="salon-heading"
      className="mx-auto max-w-[1400px] px-4 py-12 sm:px-6 lg:px-8"
    >
      <div className="grid grid-cols-1 gap-8 border border-[var(--border)] bg-[var(--surface-alt)] p-5 sm:p-8 lg:grid-cols-12 lg:p-10">
        <div className="flex flex-col justify-between gap-6 lg:col-span-6">
          <div>
            <span className="inline-flex items-center gap-2 text-xs font-medium text-[var(--accent)]">
              <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
              Via Brera 24, Milan showroom
            </span>
            <HeadingTag
              id="salon-heading"
              className="font-display mt-3 text-4xl font-semibold tracking-[-0.02em] text-[var(--ink)] sm:text-5xl"
            >
              Private courtyard fittings.
            </HeadingTag>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-[var(--muted)]">
              Book our quiet fitting suite off Via Brera to try silk dresses, adjust coat sleeve lengths, and view current leather shades in daylight.
            </p>
          </div>

          <div className="overflow-hidden border border-[var(--border)]">
            <img
              src="/images/mare-salon-brera.jpg"
              alt="Sunlit Maison Maré showroom interior off Via Brera in Milan"
              width={1000}
              height={660}
              className="aspect-[16/10] h-full w-full object-cover"
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3 border-t border-[var(--border)] pt-4 text-xs text-[var(--muted)]">
            <div className="space-y-1">
              <p className="font-medium text-[var(--ink)]">Via Brera 24, 20121 Milano MI</p>
              <p>Monday to Saturday, 10:30 to 19:30</p>
            </div>

            <div className="flex items-center gap-2">
              <a
                href="mailto:concierge@maisonmare.it"
                className="inline-flex min-h-[40px] items-center text-[var(--ink)] underline underline-offset-4 hover:text-[var(--accent)]"
              >
                concierge@maisonmare.it
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                aria-label="Copy concierge email address"
                className="btn-press inline-flex min-h-[40px] items-center gap-1.5 border border-[var(--border-strong)] bg-[var(--surface)] px-3 text-xs font-medium text-[var(--ink)] hover:border-[var(--ink)]"
              >
                {copiedEmail ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-[var(--success)]" aria-hidden="true" />
                    Copied
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                    Copy
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

        <div className="flex flex-col justify-center border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-7 lg:col-span-6">
          {bookingCode ? (
            <div className="space-y-4 py-6">
              <div className="inline-flex h-12 w-12 items-center justify-center border border-[var(--success)]/40 bg-[var(--success)]/10 text-[var(--success)]">
                <Check className="h-6 w-6" aria-hidden="true" />
              </div>
              <div>
                <p className="text-xs font-medium text-[var(--success)]">
                  Fitting suite reserved, reference {bookingCode}
                </p>
                <h2 className="font-display mt-1 text-3xl font-semibold text-[var(--ink)]">
                  We look forward to welcoming you.
                </h2>
                <p className="mt-2 text-sm text-[var(--muted)]">
                  {apptType} scheduled for {date} at {timeSlot}. Confirmation recorded for {email}.
                </p>
              </div>
              <button
                type="button"
                onClick={() => setBookingCode(null)}
                className="btn-press inline-flex min-h-[44px] items-center justify-center border border-[var(--border-strong)] px-5 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)]"
              >
                Change appointment
              </button>
            </div>
          ) : (
            <form onSubmit={handleBook} noValidate className="space-y-5">
              <div>
                <h2 className="font-display text-2xl font-semibold text-[var(--ink)]">
                  Request a salon appointment
                </h2>
                <p className="mt-1 text-xs text-[var(--muted)]">
                  Let us know which pieces or sizes to set aside before your visit.
                </p>
              </div>

              <div>
                <span className="block text-xs font-medium text-[var(--ink)]">
                  Appointment focus
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {APPOINTMENT_TYPES.map((type) => {
                    const active = apptType === type;
                    return (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setApptType(type)}
                        aria-pressed={active}
                        className={`min-h-[44px] border px-3.5 text-xs font-medium transition-colors ${
                          active
                            ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                            : "border-[var(--border-strong)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--ink)]"
                        }`}
                      >
                        {type}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="mare-salon-date"
                    className="flex items-center gap-1.5 text-xs font-medium text-[var(--ink)]"
                  >
                    <Calendar className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
                    Preferred date
                  </label>
                  <input
                    id="mare-salon-date"
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="mt-2 h-12 w-full border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 text-sm text-[var(--ink)]"
                  />
                </div>

                <div>
                  <span className="flex items-center gap-1.5 text-xs font-medium text-[var(--ink)]">
                    <Clock className="h-3.5 w-3.5 text-[var(--muted)]" aria-hidden="true" />
                    Preferred time
                  </span>
                  <div className="mt-2 grid grid-cols-3 gap-1.5">
                    {TIME_SLOTS.map((slot) => {
                      const picked = timeSlot === slot;
                      return (
                        <button
                          key={slot}
                          type="button"
                          onClick={() => setTimeSlot(slot)}
                          aria-pressed={picked}
                          className={`min-h-[48px] border px-1.5 text-xs font-medium transition-colors ${
                            picked
                              ? "border-[var(--ink)] bg-[var(--ink)] text-[var(--bg)]"
                              : "border-[var(--border)] bg-[var(--bg)] text-[var(--ink)] hover:border-[var(--ink)]"
                          }`}
                        >
                          {slot}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              <div>
                <label
                  htmlFor="mare-salon-email"
                  className="block text-xs font-medium text-[var(--ink)]"
                >
                  Your email
                </label>
                <input
                  id="mare-salon-email"
                  type="email"
                  placeholder="name@domain.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  onBlur={() => setEmailTouched(true)}
                  aria-invalid={Boolean(emailError)}
                  className={`mt-1.5 h-12 w-full border bg-[var(--bg)] px-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]/70 ${
                    emailError ? "border-[var(--error)]" : "border-[var(--border-strong)]"
                  }`}
                />
                {emailError && (
                  <p role="alert" className="mt-1.5 flex items-center gap-1.5 text-xs text-[var(--error)]">
                    <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    <span>{emailError}</span>
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="mare-salon-notes"
                  className="block text-xs font-medium text-[var(--ink)]"
                >
                  Sizes or pieces to hold (optional)
                </label>
                <textarea
                  id="mare-salon-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="For example, Como Silk Slip Dress in size S and Brera Wool Coat."
                  className="mt-1.5 w-full border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 py-2.5 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]/70"
                />
              </div>

              <button
                type="submit"
                className="btn-press inline-flex h-[50px] w-full items-center justify-center bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
              >
                Reserve private fitting
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
