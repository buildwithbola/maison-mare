import React from "react";

export function MareLogo({ compactOnMobile = false }: { compactOnMobile?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1.5 sm:gap-2.5 select-none">
      {/* Diamond Venetian monogram crest for architectural symmetry */}
      <svg
        width="20"
        height="20"
        viewBox="0 0 28 28"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className="shrink-0 sm:h-[26px] sm:w-[26px]"
      >
        <path
          d="M14 1.5L26.5 14L14 26.5L1.5 14L14 1.5Z"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M9.5 18.5V9.5L14 15L18.5 9.5V18.5"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="square"
          strokeLinejoin="miter"
        />
      </svg>

      <span
        className={`font-display text-[17px] sm:text-[22px] font-semibold tracking-[0.12em] sm:tracking-[0.16em] leading-none ${
          compactOnMobile ? "hidden md:inline-block" : "inline-block"
        }`}
      >
        MARÉ
      </span>
    </span>
  );
}

export function MareFooterWordmark() {
  return (
    <svg
      viewBox="0 0 1200 150"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      role="img"
      aria-label="MAISON MARÉ"
      className="w-full h-auto block select-none translate-y-[10%]"
    >
      <text
        x="600"
        y="124"
        textAnchor="middle"
        fill="currentColor"
        style={{
          fontFamily: "var(--font-display)",
          fontWeight: 600,
          fontSize: "126px",
          letterSpacing: "0.08em",
        }}
      >
        MAISON MARÉ
      </text>
    </svg>
  );
}
