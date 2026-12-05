
import type { Metadata } from "next";

const title = "Restaurant POS Hardware, Kiosks & KDS | HOXXES";

const description =
  "Explore HOXXES hardware for food and beverage businesses, including Android POS terminals, self-service ordering kiosks and Kitchen Display System displays. Integrated technology for restaurants, cafés, fast food, pizzerias and bakeries.";

export const metadata: Metadata = {
  title,
  description,

  keywords: [
    "Restaurant POS Hardware",
    "Android POS Terminal",
    "Restaurant POS System",
    "Self-Service Ordering Kiosk",
    "Restaurant Kiosk",
    "Kitchen Display System",
    "KDS Display",
    "Cafe POS Terminal",
    "Fast Food POS Hardware",
    "Pizzeria POS System",
    "Bakery POS Hardware",
    "HOXXES Hardware",
  ],

  alternates: {
    canonical: "/hardware",
  },

  openGraph: {
    title,
    description,
    url: "/hardware",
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
