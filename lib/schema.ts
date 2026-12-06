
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
        "HOXXES is a food and beverage technology company providing an integrated business operating platform exclusively for gastronomy. It connects point of sale, ordering, payments, kitchen operations, self-service kiosks, fiscal solutions and business management for restaurants, cafés, coffee shops, fast food businesses, pizzerias, bakeries, pastry shops and takeaway businesses.",
      email: "info@hoxxes.com",
      telephone: "+38348106060",

      areaServed: [
        { "@type": "Country", name: "Kosovo" },
        { "@type": "Country", name: "Albania" },
        { "@type": "Country", name: "North Macedonia" }
      ],

      knowsAbout: [
        "Food and Beverage Technology",
        "Restaurant Management Software",
        "Restaurant Point of Sale Systems",
        "Android POS Systems",
        "Cafe and Coffee Shop Management",
        "Fast Food Management Systems",
        "Pizzeria Management Software",
        "Bakery and Pastry Shop Management",
        "Digital Ordering Systems",
        "Kitchen Display Systems",
        "Self-Service Kiosks",
        "Fiscal Printing and Digital Fiscalization",
        "Restaurant Inventory Management",
        "Multi-Location Business Management"
      ],

      sameAs: [
        "https://www.facebook.com/profile.php?id=61569182421739",
        "https://www.instagram.com/hoxxes_innovation/"
      ],

      contactPoint: [
        {
          "@type": "ContactPoint",
          telephone: "+38348106060",
          contactType: "sales",
          email: "info@hoxxes.com",
          availableLanguage: ["sq", "tr", "sr", "en"]
        },
        {
          "@type": "ContactPoint",
          telephone: "+38348106060",
          contactType: "customer support",
          email: "info@hoxxes.com",
          availableLanguage: ["sq", "tr", "sr", "en"]
        }
      ]
    },

    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "HOXXES",
      alternateName: "HOXXES Food & Beverage Business Operating System",
      description:
        "The complete operating platform for gastronomy businesses, connecting front-of-house operations, ordering, payments, kitchen workflows and business management.",
      inLanguage: "en",
      publisher: {
        "@id": `${siteUrl}/#organization`
      },
      about: {
        "@id": `${siteUrl}/#software`
      }
    },

    {
      "@type": "SoftwareApplication",
      "@id": `${siteUrl}/#software`,
      name: "HOXXES",
      alternateName: "HOXXES Gastronomy Business Operating System",
      applicationCategory: "BusinessApplication",
      applicationSubCategory:
        "Food & Beverage Business Management Software",
      operatingSystem: ["Web", "Android", "Windows"],
      url: siteUrl,

      description:
        "HOXXES is an integrated business operating platform designed exclusively for gastronomy. It brings point of sale, Android POS, mobile ordering, QR and online ordering, Kitchen Display Systems, self-service kiosks, Order Display Systems, fiscal solutions, inventory and business management together in one connected ecosystem.",

      creator: {
        "@id": `${siteUrl}/#organization`
      },
      publisher: {
        "@id": `${siteUrl}/#organization`
      },

      audience: {
        "@type": "BusinessAudience",
        audienceType: "Food and beverage businesses"
      },

      featureList: [
        "Point of Sale (POS)",
        "Android POS",
        "Mobile Ordering",
        "QR and Online Ordering",
        "Kitchen Display System (KDS)",
        "Self-Service Kiosk",
        "Order Display System (ODS)",
        "Fiscal Printing",
        "Digital Fiscalization",
        "Inventory Management",
        "Back Office Management",
        "Workforce Management",
        "Business Analytics",
        "Multi-Location Management"
      ],

      keywords: [
        "Food and Beverage Management Software",
        "Restaurant POS System",
        "Android POS Software",
        "Cafe Management System",
        "Fast Food POS",
        "Pizzeria Management Software",
        "Bakery POS System",
        "Kitchen Display System",
        "Restaurant Self-Service Kiosk",
        "QR Ordering Software",
        "Gastronomy Technology"
      ]
    }
  ]
};

export default hoxxesSchema;
