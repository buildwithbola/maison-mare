"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import {
  AlertCircle,
  ArrowLeft,
  Check,
  Lock,
  Printer,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { formatMoney } from "@/data/products";
import { useStore } from "@/context/StoreContext";

type FieldKey =
  | "email"
  | "firstName"
  | "lastName"
  | "address"
  | "zip"
  | "city"
  | "state"
  | "cardNumber"
  | "expiry"
  | "cvc";

const SAMPLE_ZIP_DIRECTORY: Record<string, { city: string; state: string }> = {
  "10001": { city: "New York", state: "NY" },
  "10012": { city: "New York", state: "NY" },
  "11201": { city: "Brooklyn", state: "NY" },
  "94107": { city: "San Francisco", state: "CA" },
  "90028": { city: "Los Angeles", state: "CA" },
  "60611": { city: "Chicago", state: "IL" },
  "98101": { city: "Seattle", state: "WA" },
  "02116": { city: "Boston", state: "MA" },
};

interface CheckoutValues {
  email: string;
  firstName: string;
  lastName: string;
  address: string;
  apt: string;
  zip: string;
  city: string;
  state: string;
  cardNumber: string;
  expiry: string;
  cvc: string;
}

interface OrderReceipt {
  orderNumber: string;
  email: string;
  fullName: string;
  shippingAddress: string;
  shippingLabel: string;
  subtotal: number;
  shippingCost: number;
  total: number;
  items: {
    key: string;
    name: string;
    color: string;
    size: string;
    editionLabel: string;
    qty: number;
    unitPrice: number;
  }[];
}

function validateField(key: FieldKey, value: string): string {
  const trimmed = value.trim();
  switch (key) {
    case "email":
      if (!trimmed) return "Enter your email so we can display your order receipt.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return "Use a valid email format like name@domain.com.";
      }
      return "";
    case "firstName":
      return trimmed.length >= 2 ? "" : "Enter your first name (at least 2 characters).";
    case "lastName":
      return trimmed.length >= 2 ? "" : "Enter your last name (at least 2 characters).";
    case "address":
      return trimmed.length >= 5 ? "" : "Enter a street number and street name for delivery.";
    case "zip":
      return /^\d{5}(-\d{4})?$/.test(trimmed)
        ? ""
        : "Enter a 5-digit US postal code (for example 10001).";
    case "city":
      return trimmed.length >= 2 ? "" : "Enter your delivery city.";
    case "state":
      return /^[A-Za-z]{2}$/.test(trimmed) ? "" : "Use a 2-letter state code like NY or CA.";
    case "cardNumber": {
      const digits = trimmed.replace(/\D/g, "");
      return digits.length >= 12 ? "" : "Enter a 16-digit sample test card number.";
    }
    case "expiry":
      return /^(0[1-9]|1[0-2])\/\d{2}$/.test(trimmed)
        ? ""
        : "Use MM/YY format, such as 08/29.";
    case "cvc":
      return /^\d{3,4}$/.test(trimmed) ? "" : "Enter 3 or 4 security digits.";
    default:
      return "";
  }
}

function formatCardInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 16);
  return digits.replace(/(\d{4})(?=\d)/g, "$1 ");
}

function formatExpiryInput(raw: string): string {
  const digits = raw.replace(/\D/g, "").slice(0, 4);
  if (digits.length <= 2) return digits;
  return `${digits.slice(0, 2)}/${digits.slice(2)}`;
}

export default function CheckoutPage() {
  const { items, subtotal, freeShippingThreshold, clearCart, announce } = useStore();

  const [values, setValues] = useState<CheckoutValues>({
    email: "",
    firstName: "",
    lastName: "",
    address: "",
    apt: "",
    zip: "",
    city: "",
    state: "",
    cardNumber: "",
    expiry: "",
    cvc: "",
  });

  const [touched, setTouched] = useState<Partial<Record<FieldKey, boolean>>>({});
  const [showApt, setShowApt] = useState(false);
  const [shippingMethod, setShippingMethod] = useState<"ground" | "express">("ground");
  const [sameAsShipping, setSameAsShipping] = useState(true);
  const [zipAutoNote, setZipAutoNote] = useState("");
  const [formBannerError, setFormBannerError] = useState("");
  const [receipt, setReceipt] = useState<OrderReceipt | null>(null);

  const shippingCost = useMemo(() => {
    if (items.length === 0) return 0;
    if (shippingMethod === "express") return 35;
    return subtotal >= freeShippingThreshold ? 0 : 25;
  }, [items.length, shippingMethod, subtotal, freeShippingThreshold]);

  const total = subtotal + shippingCost;

  const getFieldState = (key: FieldKey) => {
    const isTouched = Boolean(touched[key]);
    const error = isTouched ? validateField(key, values[key]) : "";
    const isValid = isTouched && !error && values[key].trim().length > 0;
    return { isTouched, error, isValid };
  };

  const handleBlur = (key: FieldKey) => {
    setTouched((prev) => ({ ...prev, [key]: true }));
  };

  const handleZipChange = (raw: string) => {
    const cleanZip = raw.replace(/[^\d-]/g, "").slice(0, 10);
    const five = cleanZip.slice(0, 5);
    const match = SAMPLE_ZIP_DIRECTORY[five];

    setValues((prev) => ({
      ...prev,
      zip: cleanZip,
      city: match ? match.city : prev.city,
      state: match ? match.state : prev.state,
    }));

    if (match) {
      setZipAutoNote(`Autofilled ${match.city}, ${match.state} from ZIP ${five}.`);
      setTouched((prev) => ({ ...prev, city: true, state: true }));
    } else {
      setZipAutoNote("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (items.length === 0) {
      setFormBannerError("Your shopping bag is empty. Add a piece before placing a demo order.");
      return;
    }

    const requiredKeys: FieldKey[] = [
      "email",
      "firstName",
      "lastName",
      "address",
      "zip",
      "city",
      "state",
      "cardNumber",
      "expiry",
      "cvc",
    ];

    const nextTouched: Partial<Record<FieldKey, boolean>> = {};
    let firstInvalidKey: FieldKey | null = null;
    for (const k of requiredKeys) {
      nextTouched[k] = true;
      if (!firstInvalidKey && validateField(k, values[k])) {
        firstInvalidKey = k;
      }
    }
    setTouched(nextTouched);

    if (firstInvalidKey) {
      setFormBannerError("Please fix the highlighted fields before confirming your demo order.");
      document.getElementById(`checkout-${firstInvalidKey}`)?.focus();
      announce("Checkout form has validation errors.");
      return;
    }

    setFormBannerError("");
    const code = `MARE-${Math.floor(1000 + Math.random() * 9000)}`;
    const snapshot: OrderReceipt = {
      orderNumber: code,
      email: values.email.trim(),
      fullName: `${values.firstName.trim()} ${values.lastName.trim()}`,
      shippingAddress: `${values.address.trim()}${values.apt.trim() ? `, ${values.apt.trim()}` : ""}, ${values.city.trim()}, ${values.state.trim().toUpperCase()} ${values.zip.trim()}`,
      shippingLabel:
        shippingMethod === "express" ? "Priority Air Courier" : "Insured Milan Courier",
      subtotal,
      shippingCost,
      total,
      items: items.map((item) => ({
        key: item.key,
        name: item.name,
        color: item.color,
        size: item.size,
        editionLabel: item.editionLabel,
        qty: item.qty,
        unitPrice: item.unitPrice,
      })),
    };

    clearCart();
    setReceipt(snapshot);
    announce(`Demo order ${code} confirmed.`);
  };

  if (receipt) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-8 sm:py-16">
        <div className="border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
          <div className="flex items-center gap-3 text-[var(--success)]">
            <div className="flex h-10 w-10 items-center justify-center border border-[var(--success)]/40 bg-[var(--success)]/10">
              <Check className="h-5 w-5" aria-hidden="true" />
            </div>
            <div>
              <p className="text-xs font-medium">
                Order confirmed
              </p>
              <h1 className="font-display text-3xl font-semibold text-[var(--ink)] sm:text-4xl">
                Thank you, {receipt.fullName}
              </h1>
            </div>
          </div>

          <div className="mt-6 border border-[var(--border)] bg-[var(--surface-alt)] p-4 text-xs text-[var(--muted)]">
            This receipt belongs to the Maison Maré storefront demonstration. No card charge or dispatch occurred.
          </div>

          <dl className="mt-6 grid grid-cols-1 gap-4 border-y border-[var(--border)] py-5 text-xs sm:grid-cols-2">
            <div>
              <dt className="text-[var(--muted)]">Reference</dt>
              <dd className="mt-1 text-sm font-semibold text-[var(--ink)]">
                {receipt.orderNumber}
              </dd>
            </div>
            <div>
              <dt className="text-[var(--muted)]">Client email</dt>
              <dd className="mt-1 text-sm text-[var(--ink)]">{receipt.email}</dd>
            </div>
            <div>
              <dt className="text-[var(--muted)]">Destination</dt>
              <dd className="mt-1 text-sm text-[var(--ink)]">{receipt.shippingAddress}</dd>
            </div>
            <div>
              <dt className="text-[var(--muted)]">Courier</dt>
              <dd className="mt-1 text-sm text-[var(--ink)]">{receipt.shippingLabel}</dd>
            </div>
          </dl>

          <ul className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
            {receipt.items.map((item) => (
              <li key={item.key} className="flex items-center justify-between gap-4 py-4 text-xs">
                <div>
                  <p className="font-medium text-[var(--ink)]">
                    {item.name} × {item.qty}
                  </p>
                  <p className="mt-0.5 text-[var(--muted)]">
                    {item.color}, size {item.size}, {item.editionLabel}
                  </p>
                </div>
                <span className="tabular font-medium text-[var(--ink)]">
                  {formatMoney(item.unitPrice * item.qty)}
                </span>
              </li>
            ))}
          </ul>

          <div className="mt-5 space-y-2 text-xs">
            <div className="flex justify-between text-[var(--muted)]">
              <span>Subtotal</span>
              <span className="tabular text-[var(--ink)]">{formatMoney(receipt.subtotal)}</span>
            </div>
            <div className="flex justify-between text-[var(--muted)]">
              <span>Shipping</span>
              <span className="tabular text-[var(--ink)]">
                {receipt.shippingCost === 0 ? "Complimentary" : formatMoney(receipt.shippingCost)}
              </span>
            </div>
            <div className="flex justify-between border-t border-[var(--border)] pt-3 text-sm font-semibold text-[var(--ink)]">
              <span>Total</span>
              <span className="tabular">{formatMoney(receipt.total)}</span>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link
              href="/shop"
              className="btn-press inline-flex min-h-[48px] items-center justify-center bg-[var(--ink)] px-6 text-sm font-medium text-[var(--bg)] hover:bg-[var(--accent)] hover:text-[var(--accent-ink)]"
            >
              Return to collection
            </Link>
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-press inline-flex min-h-[48px] items-center gap-2 border border-[var(--border-strong)] bg-[var(--bg)] px-5 text-sm font-medium text-[var(--ink)] hover:border-[var(--ink)]"
            >
              <Printer className="h-4 w-4" aria-hidden="true" />
              Print receipt
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-[1400px] px-4 pb-20 pt-6 sm:px-8 sm:pt-10">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-5">
        <div>
          <Link
            href="/shop"
            className="inline-flex min-h-[44px] items-center gap-2 text-xs font-medium text-[var(--muted)] hover:text-[var(--ink)]"
          >
            <ArrowLeft className="h-3.5 w-3.5" aria-hidden="true" />
            Return to collection
          </Link>
          <h1 className="font-display mt-1 text-3xl font-semibold text-[var(--ink)] sm:text-5xl">
            Guest checkout
          </h1>
        </div>

        <div className="flex items-center gap-2 border border-[var(--border)] bg-[var(--surface)] px-4 py-2 text-xs text-[var(--muted)]">
          <ShieldCheck className="h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
          <span>Interactive demo only: no real card charge occurs</span>
        </div>
      </div>

      {items.length === 0 ? (
        <div className="border border-[var(--border)] bg-[var(--surface)] p-8 text-center sm:p-14">
          <h2 className="font-display text-3xl font-semibold text-[var(--ink)]">Your shopping bag is empty</h2>
          <p className="mx-auto mt-2 max-w-md text-sm leading-relaxed text-[var(--muted)]">
            Add a silk dress, wool coat, or leather bag from the collection to test guest checkout, ZIP autofill, and order receipts.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href="/shop"
              className="btn-press inline-flex min-h-[48px] items-center justify-center bg-[var(--ink)] px-6 text-sm font-medium text-[var(--bg)]"
            >
              Browse collection
            </Link>
            <Link
              href="/product/como-bias-silk-slip-dress"
              className="btn-press inline-flex min-h-[48px] items-center justify-center border border-[var(--border-strong)] px-6 text-sm font-medium text-[var(--ink)]"
            >
              View Como Silk Slip Dress
            </Link>
          </div>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
          <form onSubmit={handleSubmit} noValidate className="space-y-8 lg:col-span-7">
            {formBannerError && (
              <div
                role="alert"
                className="flex items-center gap-2.5 border border-[var(--error)] bg-[var(--error)]/10 p-4 text-xs font-medium text-[var(--error)]"
              >
                <AlertCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>{formBannerError}</span>
              </div>
            )}

            <section className="border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-[var(--ink)]">
                  1. Contact details
                </h2>
                <span className="text-xs text-[var(--muted)]">
                  No account required
                </span>
              </div>
              <div className="mt-4">
                <CheckoutInput
                  id="checkout-email"
                  label="Email address"
                  type="email"
                  autoComplete="email"
                  placeholder="name@domain.com"
                  value={values.email}
                  onChange={(v) => setValues((p) => ({ ...p, email: v }))}
                  onBlur={() => handleBlur("email")}
                  state={getFieldState("email")}
                />
              </div>
            </section>

            <section className="border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="text-sm font-semibold text-[var(--ink)]">
                2. Delivery destination
              </h2>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
                <CheckoutInput
                  id="checkout-firstName"
                  label="First name"
                  autoComplete="given-name"
                  value={values.firstName}
                  onChange={(v) => setValues((p) => ({ ...p, firstName: v }))}
                  onBlur={() => handleBlur("firstName")}
                  state={getFieldState("firstName")}
                />
                <CheckoutInput
                  id="checkout-lastName"
                  label="Last name"
                  autoComplete="family-name"
                  value={values.lastName}
                  onChange={(v) => setValues((p) => ({ ...p, lastName: v }))}
                  onBlur={() => handleBlur("lastName")}
                  state={getFieldState("lastName")}
                />
              </div>

              <div className="mt-4">
                <CheckoutInput
                  id="checkout-address"
                  label="Street address"
                  autoComplete="street-address"
                  placeholder="142 Mercer Street"
                  value={values.address}
                  onChange={(v) => setValues((p) => ({ ...p, address: v }))}
                  onBlur={() => handleBlur("address")}
                  state={getFieldState("address")}
                />

                {!showApt ? (
                  <button
                    type="button"
                    onClick={() => setShowApt(true)}
                    className="mt-2 min-h-[36px] text-xs font-medium text-[var(--muted)] underline underline-offset-4 hover:text-[var(--ink)]"
                  >
                    + Add apartment, suite, or unit
                  </button>
                ) : (
                  <div className="mt-3">
                    <label htmlFor="checkout-apt" className="block text-xs font-medium text-[var(--ink)]">
                      Apartment or suite (optional)
                    </label>
                    <input
                      id="checkout-apt"
                      type="text"
                      autoComplete="address-line2"
                      value={values.apt}
                      onChange={(e) => setValues((p) => ({ ...p, apt: e.target.value }))}
                      className="mt-1.5 h-12 w-full border border-[var(--border-strong)] bg-[var(--bg)] px-3.5 text-sm text-[var(--ink)]"
                    />
                  </div>
                )}
              </div>

              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-3">
                <CheckoutInput
                  id="checkout-zip"
                  label="ZIP code"
                  autoComplete="postal-code"
                  inputMode="numeric"
                  placeholder="10001"
                  value={values.zip}
                  onChange={handleZipChange}
                  onBlur={() => handleBlur("zip")}
                  state={getFieldState("zip")}
                  helperNote={zipAutoNote || "Try 10001 or 94107 for city autofill."}
                />
                <CheckoutInput
                  id="checkout-city"
                  label="City"
                  autoComplete="address-level2"
                  value={values.city}
                  onChange={(v) => setValues((p) => ({ ...p, city: v }))}
                  onBlur={() => handleBlur("city")}
                  state={getFieldState("city")}
                />
                <CheckoutInput
                  id="checkout-state"
                  label="State"
                  autoComplete="address-level1"
                  placeholder="NY"
                  value={values.state}
                  onChange={(v) => setValues((p) => ({ ...p, state: v.toUpperCase().slice(0, 2) }))}
                  onBlur={() => handleBlur("state")}
                  state={getFieldState("state")}
                />
              </div>
            </section>

            <section className="border border-[var(--border)] bg-[var(--surface)] p-6">
              <h2 className="text-sm font-semibold text-[var(--ink)]">
                3. Courier service
              </h2>

              <div className="mt-4 space-y-2.5">
                <label
                  className={`flex min-h-[60px] cursor-pointer items-center justify-between gap-4 border p-4 transition-colors ${
                    shippingMethod === "ground"
                      ? "border-[var(--ink)] bg-[var(--surface-alt)]"
                      : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="ground"
                      checked={shippingMethod === "ground"}
                      onChange={() => setShippingMethod("ground")}
                      className="h-4 w-4 accent-[var(--accent)]"
                    />
                    <div>
                      <span className="block text-xs font-semibold text-[var(--ink)]">
                        Insured Milan courier
                      </span>
                      <span className="block text-[11px] text-[var(--muted)]">
                        2 to 4 business days inside cotton garment cover
                      </span>
                    </div>
                  </div>
                  <span className="tabular text-xs font-semibold text-[var(--ink)]">
                    {subtotal >= freeShippingThreshold ? "Complimentary" : formatMoney(25)}
                  </span>
                </label>

                <label
                  className={`flex min-h-[60px] cursor-pointer items-center justify-between gap-4 border p-4 transition-colors ${
                    shippingMethod === "express"
                      ? "border-[var(--ink)] bg-[var(--surface-alt)]"
                      : "border-[var(--border)] bg-[var(--bg)] hover:border-[var(--border-strong)]"
                  }`}
                >
                  <div className="flex items-center gap-3">
                    <input
                      type="radio"
                      name="shippingMethod"
                      value="express"
                      checked={shippingMethod === "express"}
                      onChange={() => setShippingMethod("express")}
                      className="h-4 w-4 accent-[var(--accent)]"
                    />
                    <div>
                      <span className="block text-xs font-semibold text-[var(--ink)]">
                        Priority air courier
                      </span>
                      <span className="block text-[11px] text-[var(--muted)]">
                        Next-business-day Milan air dispatch
                      </span>
                    </div>
                  </div>
                  <span className="tabular text-xs font-semibold text-[var(--ink)]">
                    {formatMoney(35)}
                  </span>
                </label>
              </div>
            </section>

            <section className="border border-[var(--border)] bg-[var(--surface)] p-6">
              <div className="flex items-center justify-between gap-2">
                <h2 className="text-sm font-semibold text-[var(--ink)]">
                  4. Payment details (demo)
                </h2>
                <span className="inline-flex items-center gap-1 text-xs text-[var(--muted)]">
                  <Lock className="h-3 w-3" aria-hidden="true" />
                  Sandbox
                </span>
              </div>

              <div className="mt-4 space-y-4">
                <CheckoutInput
                  id="checkout-cardNumber"
                  label="Card number"
                  inputMode="numeric"
                  placeholder="4242 4242 4242 4242"
                  value={values.cardNumber}
                  onChange={(v) => setValues((p) => ({ ...p, cardNumber: formatCardInput(v) }))}
                  onBlur={() => handleBlur("cardNumber")}
                  state={getFieldState("cardNumber")}
                  helperNote="Demo only: zero card processing occurs."
                />

                <div className="grid grid-cols-2 gap-4">
                  <CheckoutInput
                    id="checkout-expiry"
                    label="Expiration (MM/YY)"
                    inputMode="numeric"
                    placeholder="08/29"
                    value={values.expiry}
                    onChange={(v) => setValues((p) => ({ ...p, expiry: formatExpiryInput(v) }))}
                    onBlur={() => handleBlur("expiry")}
                    state={getFieldState("expiry")}
                  />
                  <CheckoutInput
                    id="checkout-cvc"
                    label="Security code"
                    inputMode="numeric"
                    placeholder="424"
                    value={values.cvc}
                    onChange={(v) =>
                      setValues((p) => ({ ...p, cvc: v.replace(/\D/g, "").slice(0, 4) }))
                    }
                    onBlur={() => handleBlur("cvc")}
                    state={getFieldState("cvc")}
                  />
                </div>

                <label className="flex min-h-[44px] cursor-pointer items-center gap-3 pt-1 text-xs text-[var(--ink)]">
                  <input
                    type="checkbox"
                    checked={sameAsShipping}
                    onChange={(e) => setSameAsShipping(e.target.checked)}
                    className="h-4 w-4 accent-[var(--accent)]"
                  />
                  <span>Billing address matches my shipping address</span>
                </label>
              </div>
            </section>

            <button
              type="submit"
              className="btn-press inline-flex h-[54px] w-full items-center justify-center gap-2 bg-[var(--accent)] px-6 text-sm font-medium text-[var(--accent-ink)] hover:bg-[var(--accent-hover)]"
            >
              Confirm demo order, <span className="tabular">{formatMoney(total)}</span>
            </button>
          </form>

          <aside className="lg:col-span-5">
            <div className="border border-[var(--border)] bg-[var(--surface)] p-6 lg:sticky lg:top-[112px]">
              <h2 className="text-sm font-semibold text-[var(--ink)]">
                Order summary
              </h2>

              <ul className="mt-4 divide-y divide-[var(--border)] border-y border-[var(--border)]">
                {items.map((item) => (
                  <li key={item.key} className="flex gap-4 py-4">
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-20 w-16 shrink-0 border border-[var(--border)] object-cover object-top"
                    />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-xs font-semibold text-[var(--ink)]">{item.name}</p>
                      <p className="mt-1 text-[11px] text-[var(--muted)]">
                        {item.color}, size {item.size}, {item.editionLabel}
                      </p>
                      <p className="mt-1 text-[11px] text-[var(--muted)]">
                        Qty {item.qty}
                      </p>
                    </div>
                    <span className="tabular text-xs font-semibold text-[var(--ink)]">
                      {formatMoney(item.unitPrice * item.qty)}
                    </span>
                  </li>
                ))}
              </ul>

              <div className="mt-4 space-y-2.5 text-xs">
                <div className="flex justify-between text-[var(--muted)]">
                  <span>Subtotal</span>
                  <span className="tabular font-medium text-[var(--ink)]">{formatMoney(subtotal)}</span>
                </div>
                <div className="flex justify-between text-[var(--muted)]">
                  <span>Shipping</span>
                  <span className="tabular font-medium text-[var(--ink)]">
                    {shippingCost === 0 ? "Complimentary" : formatMoney(shippingCost)}
                  </span>
                </div>
                <div className="flex justify-between border-t border-[var(--border)] pt-3 text-base font-semibold text-[var(--ink)]">
                  <span>Estimated total</span>
                  <span className="tabular">{formatMoney(total)}</span>
                </div>
              </div>

              <div className="mt-5 flex items-start gap-2.5 border border-[var(--border)] bg-[var(--surface-alt)] p-3.5 text-xs text-[var(--muted)]">
                <Truck className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent)]" aria-hidden="true" />
                <span>Zero surprise duties or hidden fees.</span>
              </div>
            </div>
          </aside>
        </div>
      )}
    </div>
  );
}

interface CheckoutInputProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  onBlur: () => void;
  state: { isTouched: boolean; error: string; isValid: boolean };
  type?: string;
  autoComplete?: string;
  inputMode?: React.HTMLAttributes<HTMLInputElement>["inputMode"];
  placeholder?: string;
  helperNote?: string;
}

function CheckoutInput({
  id,
  label,
  value,
  onChange,
  onBlur,
  state,
  type = "text",
  autoComplete,
  inputMode,
  placeholder,
  helperNote,
}: CheckoutInputProps) {
  const errorId = `${id}-error`;
  return (
    <div>
      <div className="flex items-center justify-between gap-2">
        <label htmlFor={id} className="block text-xs font-medium text-[var(--ink)]">
          {label}
        </label>
        {state.isValid && (
          <span className="inline-flex items-center gap-1 text-[11px] font-medium text-[var(--success)]">
            <Check className="h-3 w-3" aria-hidden="true" />
            Verified
          </span>
        )}
      </div>

      <input
        id={id}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={Boolean(state.error)}
        aria-describedby={state.error ? errorId : undefined}
        className={`mt-1.5 h-12 w-full border bg-[var(--bg)] px-3.5 text-sm text-[var(--ink)] placeholder:text-[var(--muted)]/70 transition-colors ${
          state.error
            ? "border-[var(--error)]"
            : state.isValid
            ? "border-[var(--success)]/70"
            : "border-[var(--border-strong)]"
        }`}
      />

      {state.error ? (
        <p id={errorId} role="alert" className="mt-1.5 flex items-start gap-1.5 text-xs text-[var(--error)]">
          <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span>{state.error}</span>
        </p>
      ) : helperNote ? (
        <p className="mt-1.5 text-[11px] text-[var(--muted)]">{helperNote}</p>
      ) : null}
    </div>
  );
}
