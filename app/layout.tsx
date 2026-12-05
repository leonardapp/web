
import "./globals.css";

import Footer from "@/components/Footer";
import Background from "@/components/Background";
import HoxxesAIWidget from "@/components/HoxxesAIWidget";
import CookieConsent from "@/components/CookieConsent";
import OfferBadge from "@/components/offers/OfferBadge";

import type { Metadata } from "next";
import hoxxesSchema from "@/lib/schema";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { Analytics } from "@vercel/analytics/react";

const siteTitle =
  "HOXXES | Food & Beverage Business Operating System";

const siteDescription =
  "HOXXES is an all-in-one food and beverage business management platform. Manage restaurants, cafés, coffee shops, fast food, pizzerias, bakeries and pastry shops with POS, QR ordering, KDS, self-service kiosks, online ordering and integrated business management tools.";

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
    "Food and Beverage Management System",
    "Restaurant Management Software",
    "Restaurant POS Software",
    "Cafe POS System",
    "Coffee Shop POS",
    "Fast Food POS System",
    "Pizzeria Management Software",
    "Bakery POS System",
    "Pastry Shop POS",
    "Restaurant KDS",
    "Kitchen Display System",
    "Self Service Kiosk",
    "QR Ordering System",
    "Online Ordering System",
    "Restaurant Technology",
    "Hospitality Management Software",
    "Restaurant Software Kosovo",
    "Restaurant Software Albania",
    "Restaurant Software North Macedonia",
  ],

  alternates: {
    canonical: "/",
  },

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
    card: "summary",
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

        {/* Page */}
        <div className="flex min-h-screen flex-col">
          <main className="flex-1 w-full relative z-10">
            {children}
          </main>

          <Footer />
        </div>

        {/* Floating UI */}
        <div className="relative z-50">
          <HoxxesAIWidget />
        </div>

        <CookieConsent />
        <OfferBadge />

        {/* Analytics */}
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
