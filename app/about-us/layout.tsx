import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About HOXXES | The Operating System for Gastronomy",
  description:
    "Discover HOXXES, the operating system for gastronomy. Explore how HOXXES connects restaurant technology, ordering, payments and business management in one integrated ecosystem.",
  alternates: {
    canonical: "/about-us",
  },
  openGraph: {
    title: "About HOXXES | The Operating System for Gastronomy",
    description:
      "HOXXES brings restaurant technology, ordering, payments and business management together in one connected ecosystem.",
    url: "/about-us",
    type: "website",
    siteName: "HOXXES",
  },
};

export default function PageLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return children;
}