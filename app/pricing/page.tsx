
import { headers } from "next/headers";
import type { Metadata } from "next";
import PricingKosovo from "./PricingKosovo";
import PricingScandinavia from "./PricingScandinavia";
import InternationalPricing from "./InternationalPricing";

export const metadata: Metadata = {
  title: "HOXXES Pricing | Restaurant & Retail Software",
  description:
    "Explore HOXXES pricing for its restaurant and retail operating platform. Regional pricing is available for selected markets.",
  alternates: { canonical: "/pricing" },
  openGraph: {
    title: "HOXXES Pricing | Restaurant & Retail Software",
    description:
      "Explore HOXXES regional pricing for restaurant and retail businesses.",
    url: "/pricing",
    type: "website",
  },
};

export const dynamic = "force-dynamic";

const KOSOVO_MARKETS = new Set(["XK", "AL", "MK"]);

const SCANDINAVIA_MARKETS = new Set([
  "SE", // Sweden
  "NO", // Norway
  "DK", // Denmark
  "FI", // Finland
  "IS", // Iceland
]);

export default async function PricingPage() {
  const requestHeaders = await headers();
  const country = requestHeaders
    .get("x-vercel-ip-country")
    ?.toUpperCase();

  if (country && KOSOVO_MARKETS.has(country)) {
    return <PricingKosovo />;
  }

  if (country && SCANDINAVIA_MARKETS.has(country)) {
    return <PricingScandinavia />;
  }

  return <InternationalPricing />;
}
