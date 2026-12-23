import type { Metadata, Viewport } from "next";
import { Cinzel, Cormorant_Garamond, Inter, Manrope, Playfair_Display } from "next/font/google";
import { Suspense } from "react";
import { AdaptiveThemeProvider } from "@/components/adaptive/adaptive-theme-provider";
import { CacheVersionClear } from "@/components/providers/cache-version-clear";
import { CinematicProvider } from "@/components/providers/cinematic-provider";
import { ToastProvider } from "@/components/providers/toast-provider";
import { BrandHeader } from "@/brand/shell/brand-header";
import { BrandFooter } from "@/brand/shell/brand-footer";
import { BrandFab } from "@/brand/shell/brand-fab";
import { AssistantWidget } from "@/components/assistant/assistant-widget";
import { GoldCursor } from "@/components/effects/gold-cursor";
import { ErrorBoundary } from "@/components/shared/error-boundary";
import { SentryInit } from "@/components/monitoring/sentry-init";
import { CookieConsent } from "@/components/shared/cookie-consent";
import { AnalyticsProvider } from "@/components/analytics/analytics-provider";
import { generateSEO, globalGraphSchema } from "@/lib/seo";
import { SITE_CONFIG } from "@/lib/constants";
import { PortalTransition } from "@/lib/motion/portal-transition";
import "./globals.css";

const inter = Inter({ variable: "--font-inter", subsets: ["latin"], display: "swap", preload: false });
const manrope = Manrope({ variable: "--font-manrope", subsets: ["latin"], display: "swap", preload: true });
const playfair = Playfair_Display({ variable: "--font-playfair", subsets: ["latin"], display: "swap", preload: true });
const cinzel = Cinzel({ variable: "--font-cinzel", subsets: ["latin"], display: "swap" });
// Montserrat + Poppins removed — Poppins had zero usages; Montserrat only backs the
// legacy stitch theme, which declares a system-ui fallback.
const cormorant = Cormorant_Garamond({ variable: "--font-cormorant", weight: ["400", "500", "600", "700"], subsets: ["latin"], display: "swap" });

export const metadata: Metadata = {
  ...generateSEO(),
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/favicon.svg", type: "image/svg+xml" },
      { url: "/favicon-32x32.png", sizes: "32x32", type: "image/png" },
      { url: "/favicon-16x16.png", sizes: "16x16", type: "image/png" },
      { url: "/brand/android-chrome-192.png", sizes: "192x192", type: "image/png" },
    ],
    apple: "/brand/apple-touch-icon.png",
    other: [{ rel: "mask-icon", url: "/safari-pinned-tab.svg", color: "#C9A227" }],
  },
  manifest: "/manifest.json",
  category: "Event Management",
};

/**
 * Without JavaScript, framer-motion reveal wrappers keep their server-rendered
 * hidden state (inline `opacity:0` plus a transform, blur or clip) and whole
 * sections would stay invisible. This rule only applies when scripting is off;
 * React serialises inline styles without spaces (`opacity:0;transform:…`).
 */
const NOSCRIPT_REVEAL_CSS = [
  '[style*="opacity:0;"],[style$="opacity:0"]{opacity:1!important}',
  '[style*="opacity:0;"][style*="transform:"],[style$="opacity:0"][style*="transform:"]{transform:none!important}',
  '[style*="opacity:0;"][style*="filter:"],[style$="opacity:0"][style*="filter:"]{filter:none!important}',
  '[style*="opacity:0;"][style*="clip-path:"],[style$="opacity:0"][style*="clip-path:"]{clip-path:none!important}',
  ".reveal{opacity:1!important;transform:none!important}",
].join("");

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#050816" },
    { media: "(prefers-color-scheme: dark)", color: "#050816" },
  ],
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  const globalSchema = globalGraphSchema();
  // JSON-LD via HTML string — avoids React 19 client <script> render warning.
  const jsonLdHtml = `<script type="application/ld+json">${JSON.stringify(globalSchema).replace(/</g, "\\u003c")}</script>`;

  return (
    <html lang="en-IN" className="dark" suppressHydrationWarning data-scroll-behavior="smooth">
      <head>
        <link rel="author" href={`${SITE_CONFIG.url}/llms.txt`} />
        <link rel="author" href={`${SITE_CONFIG.url}/llms-full.txt`} />
        <link rel="author" href={`${SITE_CONFIG.url}/humans.txt`} />
        <link rel="preload" href="/brand/nexyyra-logo-dark.svg" as="image" type="image/svg+xml" fetchPriority="high" />
        <noscript dangerouslySetInnerHTML={{ __html: `<style>${NOSCRIPT_REVEAL_CSS}</style>` }} />
      </head>
      <body className={`${inter.variable} ${manrope.variable} ${playfair.variable} ${cinzel.variable} ${cormorant.variable} brand-root brand-body min-h-screen flex flex-col antialiased overflow-guard`}>
        <a href="#main-content" className="skip-link">Skip to content</a>
        <CacheVersionClear />
        <SentryInit />
        <AnalyticsProvider />
        <AdaptiveThemeProvider>
          <CinematicProvider>
            <Suspense fallback={null}>
              <PortalTransition />
            </Suspense>
            <BrandHeader />
            <ErrorBoundary>
              <main id="main-content" className="app-main flex flex-1 flex-col pb-20 md:pb-0" tabIndex={-1}>
                {children}
              </main>
            </ErrorBoundary>
            <BrandFooter />
            <BrandFab />
            <AssistantWidget />
            <GoldCursor />
            <CookieConsent />
            <ToastProvider />
          </CinematicProvider>
        </AdaptiveThemeProvider>
        <div hidden suppressHydrationWarning dangerouslySetInnerHTML={{ __html: jsonLdHtml }} />
      </body>
    </html>
  );
}
