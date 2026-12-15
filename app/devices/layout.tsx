
import type { Metadata } from "next";

const title = "Restaurant POS Devices, Kiosks & KDS | HOXXES";

const description =
  "Explore HOXXES devices for food and beverage businesses, including Android POS terminals, self-service ordering kiosks and Kitchen Display System displays. Integrated technology for restaurants, cafés, fast food, pizzerias and bakeries.";

export const metadata: Metadata = {
  title,
  description,

  keywords: [
    "Restaurant POS Devices",
    "Android POS Terminal",
    "Restaurant POS System",
    "Self-Service Ordering Kiosk",
    "Restaurant Kiosk",
    "Kitchen Display System",
    "KDS Display",
    "Cafe POS Terminal",
    "Fast Food POS Devices",
    "Pizzeria POS System",
    "Bakery POS Devices",
    "HOXXES Devices",
  ],

  alternates: {
    canonical: "/devices",
  },

  openGraph: {
    title,
    description,
    url: "/devices",
    siteName: "HOXXES",
    locale: "en_US",
    type: "website",
  },

  twitter: {
    card: "summary_large_image",
    title,
    description,
  },

  robots: {
    index: true,
    follow: true,
  },
};

export default function PageLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return children;
}
