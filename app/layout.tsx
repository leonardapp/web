
import "./globals.css";

import SiteFooter from "@/components/SiteFooter";
import Background from "@/components/Background";
import HoxxesAIWidget from "@/components/HoxxesAIWidget";
import CookieConsent from "@/components/CookieConsent";
import OfferBadge from "@/components/offers/OfferBadge";

import type { Metadata } from "next";
import hoxxesSchema from "@/lib/schema";

import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";

const siteTitle =
  "HOXXES | The Operating System for Gastronomy";

const siteDescription =
  "HOXXES is an integrated software and hardware ecosystem built exclusively for gastronomy. Connect POS, ordering, payments, kitchen operations, self-service kiosks and business management through one complete platform.";

export const metadata: Metadata = {
  metadataBase: new URL("https://hoxxes.com"),

  title: {
    default: siteTitle,
    template: "%s | HOXXES",
  },

  description: siteDescription,

  applicationName: "HOXXES",

  keywords: [
    "HOXXES",
    "Gastronomy Management Software",
    "Food and Beverage Management Software",
    "Restaurant POS System",
    "Restaurant Management Software",
    "Android POS",
    "Cafe POS System",
    "Coffee Shop Management System",
    "Fast Food POS",
    "Pizzeria Management Software",
    "Bakery POS System",
    "Pastry Shop Management Software",
    "Kitchen Display System",
    "Self-Service Kiosk",
    "QR Ordering System",
    "Online Ordering System",
    "Order Display System",
    "Digital Fiscalization",
    "Restaurant Technology",
    "Restaurant Software Kosovo",
    "Restaurant Software Albania",
    "Restaurant Software North Macedonia",
  ],

  icons: {
    icon: "/favicon.ico",
    shortcut: "/favicon.ico",
    apple: "/favicon.ico",
  },

  authors: [
    {
      name: "HOXXES",
      url: "https://hoxxes.com",
    },
  ],

  creator: "HOXXES",
  publisher: "HOXXES",

  openGraph: {
    title: siteTitle,
    description: siteDescription,
    url: "https://hoxxes.com",
    siteName: "HOXXES",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title: siteTitle,
    description: siteDescription,
  },

  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className="min-h-screen overflow-x-hidden bg-white text-slate-900 antialiased selection:bg-emerald-200/50">

        {/* Global Structured Data */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(hoxxesSchema).replace(/</g, "\\u003c"),
          }}
        />

        {/* Background */}
        <div className="fixed inset-0 -z-10 pointer-events-none">
          <Background />
        </div>

        {/* Main Page */}
        <div className="flex min-h-screen flex-col">
          <main className="relative z-10 w-full flex-1">
            {children}
          </main>

          <SiteFooter />
        </div>

        {/* Floating UI */}
        <div className="relative z-50">
          <HoxxesAIWidget />
        </div>

        {/* Consent and Offers */}
        <CookieConsent />
        <OfferBadge />

        {/* Analytics */}
        <Analytics />
        <SpeedInsights />

      </body>
    </html>
  );
}
