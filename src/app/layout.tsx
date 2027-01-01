import type { Metadata } from "next";
import React from "react";
import "./globals.css";
import { StoreProvider } from "@/context/StoreContext";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { BagDrawer } from "@/components/BagDrawer";
import { SearchModal } from "@/components/SearchModal";
import { UndoToast } from "@/components/UndoToast";
import { LiveRegion } from "@/components/LiveRegion";
import { MaisonPreloader } from "@/components/MaisonPreloader";

export const metadata: Metadata = {
  title: "Maison Maré, Milan Silk, Tailoring and Leather",
  description:
    "Fluid Italian silk dresses, tailored wool coats and blazers, soft cashmere knitwear, and structured Florentine leather bags made in small Milan runs.",
};

const themeInitScript = `
(function(){
  try {
    var t = localStorage.getItem('mare_theme_v1');
    if (t === 'dark' || t === 'light') {
      document.documentElement.setAttribute('data-theme', t);
    }
    if (sessionStorage.getItem('mare_intro_seen_v1') === '1') {
      document.documentElement.setAttribute('data-intro', 'done');
    }
  } catch (e) {}
})();
`;

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" data-theme="light" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
        <link rel="preload" as="image" href="/images/mare-hero-01.jpg" fetchPriority="high" />
      </head>
      <body className="min-h-screen flex flex-col">
        <StoreProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50 focus:bg-[var(--ink)] focus:text-[var(--bg)] focus:px-4 focus:py-2"
          >
            Skip to main content
          </a>
          <SiteHeader />
          <MaisonPreloader />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <SiteFooter />
          <BagDrawer />
          <SearchModal />
          <UndoToast />
          <LiveRegion />
        </StoreProvider>
      </body>
    </html>
  );
}
