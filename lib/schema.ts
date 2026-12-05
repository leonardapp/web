
const siteUrl = "https://hoxxes.com";

/**
 * HOXXES
 * Global SEO, GEO and AI Structured Data
 * Industry: Food & Beverage Technology
 */

export const hoxxesSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "HOXXES",
      legalName: "HOXXES L.L.C.",
      url: siteUrl,
      description:
        "HOXXES is a food and beverage technology company providing a complete operating system for restaurants, cafés, coffee shops, fast food businesses, pizzerias, bakeries, pastry shops, bars and takeaway businesses. Its integrated platform connects POS, Android POS, QR ordering, online ordering, Kitchen Display Systems, self-service kiosks, fiscal solutions and business management tools.",
      email: "info@hoxxes.com",
      telephone: "+38348106060",

      areaServed: [
        {
          "@type": "Country",
          name: "Kosovo",
        },
        {
          "@type": "Country",
          name: "Albania",
        },
        {
          "@type": "Country",
          name: "North Macedonia",
        },
      ],

      knowsAbout: [
        "Food and Beverage Technology",
        "Restaurant Management Systems",
        "Restaurant Point of Sale Software",
        "Cafe Management Systems",
        "Fast Food Management",
        "Pizzeria Management",
        "Bakery Management Systems",
        "Pastry Shop Management",
        "Bar and Coffee Shop Management",
        "Restaurant Automation",
        "Digital Ordering Systems",
        "Kitchen Display Systems",
        "Self-Service Kiosks",
        "Digital Fiscalization",
        "Restaurant Business Management",
      ],

      sameAs: [
        "https://www.facebook.com/profile.php?id=61569182421739",
        "https://www.instagram.com/hoxxes_innovation/",
      ],

      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+38348106060",
          contactType: "sales",
          email: "info@hoxxes.com",
          availableLanguage: [
            "Albanian",
            "Turkish",
            "Serbian",
          ],
        },
        {
          "@type": "ContactPoint",
          telephone: "+38348106060",
          contactType: "customer support",
          email: "info@hoxxes.com",
          availableLanguage: [
            "Albanian",
            "Turkish",
            "Serbian",
          ],
        },
      ],
    },

    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "HOXXES",
      alternateName:
        "HOXXES Food & Beverage Business Operating System",
      description:
        "The complete operating system for food and beverage businesses, connecting restaurant operations, ordering, payments, kitchen management and digital business tools.",
      inLanguage: "en",
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      about: {
        "@id": `${siteUrl}/#software`,
      },
    },

    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "HOXXES",
      alternateName:
        "HOXXES Food & Beverage Business Operating System",
      applicationCategory: "BusinessApplication",
      applicationSubCategory:
        "Food & Beverage Business Management Software",
      operatingSystem: [
        "Web",
        "Android",
      ],
      url: siteUrl,
      description:
        "HOXXES is an integrated food and beverage business management platform designed for restaurants, cafés, coffee shops, fast food, pizzerias, bakeries, pastry shops, bars and takeaway businesses. The platform connects point of sale, Android POS, QR ordering, online ordering, Kitchen Display Systems, self-service kiosks, fiscal solutions and business management in one ecosystem.",
      creator: {
        "@id": `${siteUrl}/#organization`,
      },
      publisher: {
        "@id": `${siteUrl}/#organization`,
      },
      audience: {
        "@type": "BusinessAudience",
        audienceType:
          "Food and beverage businesses",
      },
      availableLanguage: [
        "Albanian",
        "Turkish",
        "Serbian",
      ],
      areaServed: [
        {
          "@type": "Country",
          name: "Kosovo",
        },
        {
          "@type": "Country",
          name: "Albania",
        },
        {
          "@type": "Country",
          name: "North Macedonia",
        },
      ],
      featureList: [
        "Restaurant Point of Sale (POS)",
        "Android POS",
        "QR Code Ordering",
        "Online Ordering",
        "Kitchen Display System (KDS)",
        "Self-Service Ordering Kiosks",
        "Order Display System (ODS)",
        "Fiscal Printing",
        "Digital Fiscalization",
        "Inventory Management",
        "Business Analytics",
        "Multi-Location Management",
      ],
      keywords: [
        "Food and Beverage Management Software",
        "Restaurant POS System",
        "Cafe POS Software",
        "Fast Food POS",
        "Pizzeria Management Software",
        "Bakery POS System",
        "Pastry Shop Management Software",
        "Kitchen Display System",
        "Restaurant Kiosk System",
        "QR Ordering Software",
        "Restaurant Technology",
      ],
    },
  ],
};

export default hoxxesSchema;
