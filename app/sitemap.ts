
import type { MetadataRoute } from "next";
import { products } from "@/lib/products";

const siteUrl = "https://hoxxes.com";

export default function sitemap(): MetadataRoute.Sitemap {
  const staticPages: MetadataRoute.Sitemap = [
    { url: siteUrl, changeFrequency: "weekly", priority: 1 },
    { url: `${siteUrl}/software`, changeFrequency: "weekly", priority: 0.95 },
    { url: `${siteUrl}/hardware`, changeFrequency: "weekly", priority: 0.9 },
    { url: `${siteUrl}/pricing`, changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/about-us`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${siteUrl}/request-demo`, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/contact-sales`, changeFrequency: "monthly", priority: 0.75 },
    { url: `${siteUrl}/offers`, changeFrequency: "weekly", priority: 0.65 },
    { url: `${siteUrl}/support`, changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/download`, changeFrequency: "monthly", priority: 0.4 },
    { url: `${siteUrl}/legal/privacy-policy`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/legal/terms-of-service`, changeFrequency: "yearly", priority: 0.2 },
    { url: `${siteUrl}/legal/cookie-policy`, changeFrequency: "yearly", priority: 0.2 },
  ];

  const productPages: MetadataRoute.Sitemap = products.map((product) => ({
    url: `${siteUrl}/hardware/${product.slug}`,
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  return [...staticPages, ...productPages];
}
