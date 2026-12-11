"use client";

import Button from "@/components/Button";
import Header from "@/components/Header";
import IndustriesSection from "@/components/IndustriesSection";
import { useEffect, useMemo, useState } from "react";

type Feature = {
  title: string;
  description: string;
};

type SoftwareModule = {
  id: string;
  eyebrow: string;
  title: string;
  description: string;
  image: string;
  imageAlt: string;
  features: Feature[];
  link?: { label: string; href: string; style?: "primary" | "secondary" | "outline" };
};

const featureTargets: Record<string, string> = {
  pos: "pos",
  "operations-hub": "operations-hub",
  "mobile-applications": "mobile-applications",
  kds: "kds",
  "online-ordering": "online-ordering",
  "qr-ordering": "qr-ordering",
  kiosk: "kiosk",
  "delivery-integrations": "delivery-integrations",
  marketing: "promotions",
  "analytics-dashboard": "analytics-dashboard",
  "hq-control-center": "hq-control-center",
  ods: "ods",
  "kitchen-printer": "kitchen-printer",
  fiscalization: "fiscalization",
  "kiosk-payment-integration": "kiosk-payment-integration",
};

const modules: SoftwareModule[] = [

{
  id: "pos",
  eyebrow: "HOXXES POS",
  title: "Point of Sale",
  description:
    "Run dine-in, takeaway and delivery sales through one connected point-of-sale platform. Choose Web POS or an Android POS terminal, available in single-screen and dual-screen configurations, with offline operation on supported Android setups.",
  image: "https://hoxxes.app/images/pos-operations4.png",
  imageAlt: "HOXXES Point of Sale interface",
  features: [
    {
      title: "Manage every order",
      description:
        "Handle dine-in, takeaway and delivery orders through one POS workflow."
    },
    {
      title: "Flexible POS access",
      description:
        "Choose Web POS or Android POS, with offline capabilities on supported Android setups."
    },
    {
      title: "Control sales and payments",
      description:
        "Manage transactions, payment methods and sales activity from your POS."
    },
  ],  
  link: {
  label: "Shop POS Terminals",
  href: "/hardware/pos-terminal",
  style: "primary",
},
},

{
  id: "mobile-applications",
  eyebrow: "Mobile Apps for Staff",
  title: "Smarter Staff Operations.",
  description:
    "Empower your staff to take customer orders directly from their mobile devices. Orders are sent to HOXXES in real time, helping your team serve faster and keep kitchen operations connected.",
  image: "https://hoxxes.app/images/waiter-operations2.png",
  imageAlt: "Restaurant staff taking customer orders using Android and iOS mobile devices",
  features: [
    {
      title: "Android & iOS applications",
      description: "Equip your waiters with mobile applications available on Android and iOS devices."
    },
    {
      title: "Real-time order taking",
      description: "Let staff select products, customize orders and submit them directly from the table."
    },
    {
      title: "Connected kitchen workflow",
      description: "Orders are instantly transferred to the kitchen workflow, reducing manual communication and delays."
    },
  ],
},

{
  id: "kiosk",
  eyebrow: "Self-Service Kiosk",
  title: "Let customers order independently.",
  description:
    "Offer a branded self-service ordering experience on a dedicated Android kiosk, fully connected with HOXXES POS, KDS and ODS for seamless order processing, preparation and customer pickup.",
  image: "https://hoxxes.app/images/kiosk-ordering1.png",
  imageAlt: "HOXXES self-service kiosk",  
features: [
  {
    title: "Simplify ordering",
    description: "Guide customers through an intuitive self-ordering journey, allowing them to browse products, customize orders and complete checkout independently."
  },
  {
    title: "Promote relevant items",
    description: "Increase order value with upselling suggestions, combo offers and promotional content throughout the kiosk ordering experience."
  },
  {
    title: "Flexible Order Identification",
    description: "Configure automatic order numbers, customer-entered pickup numbers or customer names, linked to orders across POS, KDS and ODS."
  },
],

  link: {
    label: "Shop Kiosk",
    href: "/hardware/kiosk-slim",
    style: "primary",
  },
},

{
    id: "qr-ordering",
    eyebrow: "QR Ordering",
    title: "Every table becomes a digital ordering point.",
    description:
      "Customers scan a QR code to browse the menu, place orders, call a waiter and track their bill.",
    image: "https://hoxxes.com/images/qr-ordering2.png",
    imageAlt: "HOXXES QR ordering experience",
    features: [
      { title: "Order from the table", description: "Let guests browse menus and submit orders through QR." },
      { title: "Keep menus current", description: "Synchronize menu content and manage QR codes." },
      { title: "Improve table service", description: "Support waiter calls and bill tracking where enabled." },
    ],
    link: { label: "Live Menu", href: "https://qr.hoxxes.app/qr/SSI904ZSF640", style: "primary" },
  },

{
  id: "online-ordering",
  eyebrow: "Online Ordering",
  title: "Your own branded eShop & Mini App.",
  description:
    "Launch your own branded eShop for delivery and pickup orders. Customize promotional buttons with your preferred titles and destination links, showcase your brand with a hero slider featuring up to five images, and offer customers a seamless online ordering experience.",
  image: "https://hoxxes.app/images/online-ordering-new.png",
  imageAlt: "HOXXES branded eShop and customer Mini App",
  features: [
    {
      title: "Dedicated Branded eShop",
      description:
        "Get your own eShop for direct delivery and pickup orders. Customize promotional buttons with your preferred titles and destination links, and showcase up to five images in a visual hero slider.",
    },
    {
      title: "Customer Mini App",
      description:
        "Bring membership, vouchers, digital wallet and points history together in one convenient customer experience.",
    },
    {
      title: "Delivery & Pickup",
      description:
        "Define your delivery zones directly on the map and let customers choose between delivery and pickup when placing their orders.",
    },
  ],
  link: {
    label: "Discover eShop",
    href: "https://order.hoxxes.app/store/a119d2d9-1b87-4b8f-8a60-efb4b56e5522",
    style: "primary",
  },
},

{
  id: "delivery-integrations",
  eyebrow: "Delivery Order Management",
  title: "Manage integrated delivery and third-party orders in one platform.",
  description:
    "Receive orders directly from delivery platforms already integrated into HOXXES by simply activating the available integrations, or manually register orders from other third-party delivery channels. Manage all third-party orders through a dedicated workflow and track them separately from regular POS sales.",
  image: "https://hoxxes.app/images/delivery-Integration3.png",
  imageAlt: "HOXXES third-party order management",
  features: [
    {
      title: "Integrated Delivery Platforms",
      description:
        "Activate available delivery platform integrations and receive orders automatically and directly in HOXXES.",
    },
    {
      title: "Manual Third-Party Orders",
      description:
        "Add other delivery channels manually, specify the recipient and enter the products included in each order.",
    },
    {
      title: "Dedicated Order Workflow",
      description:
        "Process third-party orders without going through the standard POS checkout and cash register closing process.",
    },
    {
      title: "Separate Sales Reporting",
      description:
        "Track third-party orders in dedicated reports, separately from regular POS sales and daily shift reports.",
    },
  ],
},

{
  id: "kds",
  eyebrow: "Kitchen Display System",
  title: "Smarter kitchen operations.",
  description:
    "Keep kitchen teams aligned with the HOXXES Android Kitchen Display System. Manage incoming orders from connected POS terminals, self-service kiosks and digital ordering channels, with real-time preparation tracking and seamless integration with the Order Display System.",

  image: "https://hoxxes.app/images/kitchen-display-system2.png",
  imageAlt: "HOXXES Kitchen Display System",

  
features: [
  {
    title: "Flexible Order Layouts",
    description: "Choose Classic, Tiled or Split layouts to organize incoming orders and adapt kitchen screens to your preparation workflow."
  },
  {
    title: "Ticket Customization",
    description: "Customize ticket content, typography and colors, with a live preview to match your kitchen workflow."
  },
  {
    title: "Product & Modifier Highlights",
    description: "Highlight products, modifiers, toppings and preparation details to help kitchen staff identify exactly what each order requires."
  },
  {
    title: "Connected Kitchen Workflow",
    description: "Receive orders from POS, Kiosk and digital channels. Manage preparation in real time, display configured order numbers or customer names, and synchronize order statuses with ODS."
  },
],

  link: {
    label: "Shop KDS Displays",
    href: "/hardware/kds-display",
    style: "primary",
  },
},

{
  id: "kitchen-printer",
  eyebrow: "Kitchen Printer Integration",
  title: "Route every item to the right printer.",
  description:
    "Connect compatible kitchen printers to the HOXXES POS workflow and configure exactly which products are printed at each station. Route food, drinks or specific menu items to their designated printers automatically.",
  image: "https://hoxxes.app/images/kitchen-printer.png",
  imageAlt: "HOXXES kitchen printer integration",
  features: [
    {
      title: "Product-based printing",
      description:
        "Configure printers to receive only selected products, such as food items, drinks or specific menu products."
    },
    {
      title: "Separate preparation stations",
      description:
        "Route kitchen orders to food printers and beverage orders to dedicated bar printers."
    },
    {
      title: "Connected POS workflow",
      description:
        "Automatically send the relevant order details to the configured printers when orders are placed."
    },
  ],
},



{
  id: "ods",
  eyebrow: "Order Display System",
  title: "Keep customers informed at pickup.",
  description:
    "Run the HOXXES Android Order Display System on a dedicated customer-facing screen to display order progress and ready-to-collect orders in real time. Connected with HOXXES KDS, it allows customers to track their orders using a pickup number assigned during the kiosk ordering process.",

  image: "https://hoxxes.app/images/order-display.png",
  imageAlt: "HOXXES Order Display System",  
features: [
  {
    title: "Real-Time Order Status",
    description: "Display order progress and preparation statuses on a dedicated customer-facing screen."
  },
  {
    title: "Seamless KDS Integration",
    description: "Receive preparation status updates directly from the connected HOXXES Kitchen Display System."
  },
  {
    title: "Order Identification & Pickup",
    description: "Display automatic order numbers, customer-entered pickup numbers or customer names alongside order statuses, helping customers identify orders ready for collection."
  },
],


  link: {
    label: "Shop ODS Stick",
    href: "/hardware",
    style: "primary",
  },
},


{
  id: "payment-integration",
  eyebrow: "HOXXES Payment Integration",
  title: "Connect payment terminals to your HOXXES system.",
  description:
    "Integrate compatible bank POS terminals with HOXXES through HOXXES Payment Bridge, enabling seamless card payments across supported self-service kiosks and POS systems.",
  image: "https://hoxxes.app/images/payment-intg2.png",
  imageAlt: "HOXXES system connected to a bank payment terminal",
  features: [
    {
      title: "Multiple bank terminal integrations",
      description:
        "Connect compatible payment terminals from supported banks with your HOXXES system."
    },
    {
      title: "Integrated card payments",
      description:
        "Enable customers to complete transactions using bank cards through connected payment terminals."
    },
    {
      title: "Unified payment workflow",
      description:
        "Connect payment processing with supported HOXXES kiosk and POS workflows through HOXXES Payment Bridge."
    },
  ],
},

{
  id: "fiscalization",
  eyebrow: "Fiscalization & Digital Receipts",
  title: "Flexible fiscalization for modern businesses.",
  description:
    "HOXXES supports two fiscalization approaches: traditional certified fiscal cash registers and a dedicated SEF application that operates in full coordination with the HOXXES platform.",
  image: "https://hoxxes.app/images/fiscal-printer.png",
  imageAlt: "HOXXES fiscalization and digital receipt solutions",
  features: [
    {
      title: "Traditional fiscal cash registers",
      description:
        "Connect certified fiscal cash registers through authorized operators, with dedicated hardware and an annual subscription."
    },
    {
      title: "Dedicated SEF application",
      description:
        "A separately developed application works in coordination with HOXXES, supporting the required onboarding process and communication with the fiscal system."
    },
    {
      title: "Real-time fiscal operations",
      description:
        "Declare invoices in real time and process invoice returns and cancellations through the coordinated workflow."
    },
  ],
},

{
  id: "inventory-management",
  eyebrow: "Inventory & Recipe Management",
  title: "Stay in control of every ingredient.",
  description:
    "Connect inventory management with Cookbook recipes to automatically deduct ingredients as sales happen. Monitor stock levels, receive low-stock alerts and automatically mark unavailable products as out of stock across your digital menus.",
  image: "https://hoxxes.app/images/inventor.png",
  imageAlt: "HOXXES inventory and recipe management",
  features: [
    {
      title: "Recipe-based stock deduction",
      description:
        "Use Cookbook recipes to automatically deduct the required ingredients from inventory whenever a product is sold."
    },
    {
      title: "Stock limits & low-stock alerts",
      description:
        "Set minimum stock limits and receive notifications when ingredients or products reach their defined thresholds."
    },
    {
      title: "Automatic out-of-stock updates",
      description:
        "When available stock is depleted, products are automatically marked as out of stock in digital menus, preventing customers from placing unavailable orders."
    },
  ],
},

{
    id: "workforce-management",
    eyebrow: "Workforce Management",
    title: "Attendance with location verification.",
    description:
      "Manage employee attendance with desktop and mobile punch in/out and configurable working zones.",
    image: "https://hoxxes.app/images/punch2.png",
    imageAlt: "HOXXES workforce attendance interface",
    features: [
      { title: "Record attendance", description: "Let employees punch in and punch out." },
      { title: "Verify work zones", description: "Configure allowed locations and location radius." },
      { title: "Review attendance", description: "Check attendance history, employee records and status exceptions." },
    ],
  },

{
    id: "promotions",
    eyebrow: "Promotions Automation",
    title: "Promotions that run themselves.",
    description:
      "Schedule promotional rules and campaigns to reduce repetitive manual changes across supported channels.",
    image: "https://hoxxes.app/images/promotion2.png",
    imageAlt: "HOXXES business dashboard",
    features: [
      { title: "Schedule promotions", description: "Configure campaigns by date and time." },
      { title: "Manage discounts", description: "Apply configured offers to products, categories or menus." },
      { title: "Support loyalty campaigns", description: "Coordinate voucher, membership and loyalty initiatives where enabled." },
    ],
  },

{
    id: "hq-control-center",
    eyebrow: "HQ Control Center",
    title: "Control every location from a single HQ.",
    description:
      "Coordinate reporting, menus, pricing, campaigns and operational oversight across locations.",
    image: "https://hoxxes.app/images/hq.png",
    imageAlt: "HOXXES HQ Control Center",
    features: [
      { title: "Centralize management", description: "Manage menu administration and product synchronization." },
      { title: "Coordinate locations", description: "Support centralized oversight for multi-location operations." },
      { title: "Review business activity", description: "Access HQ reporting and KPI views." },
    ],
  },

{
  id: "analytics-dashboard",
  eyebrow: "Analytics Cloud",
  title: "Complete operational visibility.",
  description:
    "Get a complete view of your business through detailed reports and analytics on desktop, Android and iOS. Monitor performance wherever you are.",
  image: "https://hoxxes.app/images/analytics-dashboard2.png",
  imageAlt: "HOXXES analytics dashboard on desktop, Android and iOS",
  features: [
    {
      title: "Track business performance",
      description:
        "Review sales, revenue, orders and business trends through detailed reports."
    },
    {
      title: "Access reports anywhere",
      description:
        "Monitor your business from your desktop or mobile device using Android and iOS."
    },
    {
      title: "Make informed decisions",
      description:
        "Use daily, weekly and hourly analytics to understand performance and identify trends."
    },
  ],
},


];


function getExternalLinkClasses(
  variant: "primary" | "secondary" | "outline" = "secondary",
) {
  const base =
    "inline-flex min-h-11 w-full sm:w-auto items-center justify-center gap-2 rounded-full px-5 py-3 text-center text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2";

  const styles = {
    primary: "bg-[#88d21a] text-[#17210c] hover:bg-[#76b915] shadow-sm",
    secondary:
      "border border-[#e9f8d0] bg-[#f5fce9] text-[#34520f] hover:bg-[#e9f8d0]",
    outline:
      "border border-[#88d21a] text-[#26351a] hover:bg-[#88d21a] hover:text-[#17210c]",
  };

  return `${base} ${styles[variant]}`;
}

function ModuleCard({ module }: { module: SoftwareModule }) {
  const [showIntegrations, setShowIntegrations] = useState(false);

  return (
    <article
      id={module.id}
      className="group flex h-full scroll-mt-24 flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/80 bg-white shadow-[0_8px_30px_rgba(15,23,42,.045)] transition-all duration-300 hover:-translate-y-1 hover:border-[#88d21a]/60 hover:shadow-[0_22px_55px_rgba(15,23,42,.10)]"
    >
      <div className="relative aspect-[16/10] w-full shrink-0 overflow-hidden bg-[#f1f4ed]">
        <img
          src={module.image}
          alt={module.imageAlt}
          className="h-full w-full object-cover object-center transition-transform duration-700 group-hover:scale-[1.035]"
          loading="lazy"
          decoding="async"
          width={1200}
          height={750}
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#10180b]/20 via-transparent to-white/5" />
        <span className="absolute bottom-4 left-4 inline-flex items-center gap-2 rounded-full border border-white/70 bg-white/90 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.15em] text-[#456b13] shadow-sm backdrop-blur sm:text-[11px]">
          <span className="h-1.5 w-1.5 rounded-full bg-[#88d21a]" />
          {module.eyebrow}
        </span>
      </div>

      <div className="flex flex-1 flex-col p-5 sm:p-6 lg:p-7">
        <h2 className="text-xl font-semibold leading-snug tracking-tight text-slate-900 sm:text-[1.4rem]">
          {module.title}
        </h2>

        <p className="mt-3 text-sm leading-6 text-slate-600">
          {module.description}
        </p>

        <div className="mt-6 space-y-4 border-t border-slate-100 pt-5">
          {module.features.map((feature, index) => (
            <div key={feature.title} className="flex items-start gap-3">
              <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-[#f1f9e6] text-[11px] font-semibold text-[#568611]">
                {String(index + 1).padStart(2, "0")}
              </span>

              <div>
                <h3 className="text-sm font-semibold leading-5 text-slate-900">
                  {feature.title}
                </h3>
                <p className="mt-1 text-[13px] leading-5 text-slate-500 sm:text-sm sm:leading-6">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

        {module.link && (
          <div className="mt-auto flex flex-col items-stretch gap-2.5 border-t border-slate-100 pt-6 sm:flex-row sm:flex-wrap lg:items-center lg:justify-center">
            {module.link.href.startsWith("http") ? (
              <a
                href={module.link.href}
                target="_blank"
                rel="noopener noreferrer"
                className={getExternalLinkClasses(
                  module.link.style ?? "secondary",
                )}
              >
                {module.link.label}
              </a>
            ) : (
              <Button
                href={module.link.href}
                variant={module.link.style ?? "secondary"}
                className="min-h-11 px-5"
              >
                {module.link.label}
              </Button>
            )}

            {module.id === "online-ordering" && (
              <a
                href="https://miniprogram.hoxxes.app/app/18839/a119d2d9-1b87-4b8f-8a60-efb4b56e5522"
                target="_blank"
                rel="noopener noreferrer"
                className={getExternalLinkClasses("outline")}
              >
                Try Membership App
              </a>
            )}
          </div>
        )}

        
{module.id === "delivery-integrations" && (
  <div className="mt-auto flex flex-col items-center border-t border-slate-100 pt-6">
    <button
      type="button"
      onClick={() => setShowIntegrations((prev) => !prev)}
      aria-expanded={showIntegrations}
      className={getExternalLinkClasses("outline")}
    >
      {showIntegrations
        ? "Hide Integrated Platforms"
        : "Check Integrated Platforms"}
    </button>

    {showIntegrations && (
      <div className="mt-4 flex w-full flex-col items-center justify-center gap-3 rounded-2xl border border-slate-100 bg-white p-5">
        <img
          src="https://hoxxes.app/images/wolt-logo.png"
          alt="Wolt"
          className="h-10 w-auto object-contain"
        />

        <span className="inline-flex items-center gap-2 rounded-full bg-green-50 px-3 py-1.5 text-xs font-medium text-green-700">
          <span className="h-2 w-2 rounded-full bg-green-500" />
          Integration Available
        </span>
      </div>
    )}
  </div>
)}

           
      </div>
    </article>
  );
}

function QRStoryCard() {
  const steps = [
    { number: "01", title: "Scan & Discover", description: "One simple scan opens your digital menu instantly. No app installation. No waiting." },
    { number: "02", title: "Order & Enjoy", description: "Guests can browse the menu, order at the table, call a waiter and view their bill." },
    { number: "03", title: "Stay in Control", description: "Create and manage table QR codes directly from your HOXXES Back Office." },
  ];

  return (
    <article id="qr-ordering" className="scroll-mt-24 col-span-full w-full max-w-none min-w-0 overflow-hidden rounded-[1.5rem] border border-slate-200/80 bg-white p-4 shadow-[0_10px_36px_rgba(15,23,42,.05)] sm:rounded-[2rem] sm:p-7 lg:p-9">
      <div className="mx-auto mb-8 max-w-2xl text-center sm:mb-10">
        <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#5d9510] sm:text-xs">QR Ordering</p>
        <h2 className="mt-3 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl lg:text-4xl">One scan. Endless possibilities.</h2>
        <p className="mx-auto mt-3 max-w-xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">A smarter dining experience for your guests and complete control for your business — all connected through one QR system.</p>
      </div>

      <div className="grid w-full min-w-0 items-stretch gap-4 md:grid-cols-3 md:gap-5">
        <section className="flex min-w-0 flex-col overflow-hidden rounded-[1.5rem] border border-slate-200/80 bg-[#fbfcf9] p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf6d9] text-xs font-bold text-[#527f12]">01</span><div><p className="text-xs font-semibold uppercase tracking-wider text-[#5d9510]">Scan</p><h3 className="text-base font-semibold text-slate-900">Scan & Discover</h3></div></div>
          <div className="relative min-h-[320px] flex-1 overflow-hidden rounded-2xl bg-[#eef4e7] sm:min-h-[360px]">
            <img
              src="https://hoxxes.app/images/qr-ordering2.png"
              alt="HOXXES QR ordering experience"
              className="absolute inset-0 h-full w-full object-cover"
              loading="lazy"
              decoding="async"
              width={1200}
              height={800}
            />
          </div>
          <p className="mt-4 text-center text-xs font-medium text-[#527f12]">No app required</p>
          <p className="mt-2 text-sm leading-6 text-slate-600">One simple scan opens your digital menu instantly. No app installation. No waiting.</p>
        </section>

        <section className="flex min-w-0 flex-col rounded-[1.5rem] border border-slate-200/80 bg-[#fbfcf9] p-4 sm:p-5">
          <div className="mb-4 flex items-center gap-3"><span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf6d9] text-xs font-bold text-[#527f12]">02</span><div><p className="text-xs font-semibold uppercase tracking-wider text-[#5d9510]">Interact</p><h3 className="text-base font-semibold text-slate-900">Order & Enjoy</h3></div></div>
          <p className="mb-5 text-sm leading-6 text-slate-600">Everything guests need, right on their phone.</p>
          <div className="space-y-3">
            {[
              ["Browse the Menu", "Explore products, options and prices."],
              ["Order at the Table", "Send orders directly to your team."],
              ["Product & Order Notes", "Add special instructions to individual products or the entire order."],
              ["Call Your Waiter", "Request assistance when needed."],
              ["View Your Bill", "Keep track of the table bill."],
            ].map(([title, description]) => (
              <div key={title} className="flex items-start gap-3 rounded-xl border border-slate-100 bg-white p-3">
                <span className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#f0f8e5] text-[#5d9510]">✓</span>
                <div><h4 className="text-sm font-semibold text-slate-900">{title}</h4><p className="mt-1 text-xs leading-5 text-slate-500">{description}</p></div>
              </div>
            ))}
          </div>

          {/* REPEAT ORDERS & COUNTER ALERT */}
          <div className="mt-4 rounded-xl border border-[#88d21a]/25 bg-white p-3 shadow-sm">
            <div className="flex items-start gap-2.5">
              <span className="relative mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-[#f0f8e5] text-[#5d9510]">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className="h-4 w-4">
                  <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                  <path d="M10 21h4" />
                </svg>
                <span className="absolute -right-1 -top-1 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[9px] font-bold text-white">1</span>
              </span>
              <div className="min-w-0">
                <h4 className="text-sm font-semibold text-slate-900">Order Again, Anytime</h4>
                <p className="mt-1 text-xs leading-5 text-slate-500">
                  New orders ring at the counter and are added to the same table.
                </p>
              </div>
            </div>
            <div className="mt-3 flex items-center justify-between gap-2 rounded-lg bg-[#f7faf3] px-2.5 py-2">
              <div className="flex min-w-0 items-center gap-2">
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#88d21a]" />
                <span className="truncate text-[10px] font-medium text-slate-600">New order received</span>
              </div>
              <span className="flex shrink-0 items-center gap-1.5 text-[10px] text-slate-500">
                Table 04
                <span className="flex h-4 min-w-4 items-center justify-center rounded-full bg-red-500 px-1 text-[9px] font-bold text-white">1</span>
              </span>
            </div>
          </div>
        </section>

<section className="flex min-w-0 flex-col rounded-[1.5rem] border border-slate-200/80 bg-[#fbfcf9] p-4 sm:p-5">
  <div className="mb-4 flex items-center gap-3">
    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#eaf6d9] text-xs font-bold text-[#527f12]">03</span>
    <div>
      <p className="text-xs font-semibold uppercase tracking-wider text-[#5d9510]">Manage</p>
      <h3 className="text-base font-semibold text-slate-900">Stay in Control</h3>
    </div>
  </div>

  <div className="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm">
    <div className="flex items-center justify-between gap-2 border-b border-slate-100 pb-3">
      <div>
        <p className="text-[10px] font-semibold uppercase tracking-wider text-slate-400">Back Office</p>
        <p className="mt-1 text-sm font-semibold text-slate-900">QR Management</p>
      </div>
      <span className="rounded-full bg-[#eff8e4] px-2.5 py-1 text-[10px] font-semibold text-[#568611]">Active</span>
    </div>

    <div className="space-y-3 py-4">
      <div className="rounded-xl bg-[#f7faF3] p-3">
        <p className="text-xs font-semibold text-slate-800">Static QR Code</p>
        <p className="mt-1 text-[11px] leading-4 text-slate-500">Permanent code for each table</p>
      </div>
      <div className="rounded-xl bg-[#f7faF3] p-3">
        <p className="text-xs font-semibold text-slate-800">Temporary QR Code</p>
        <p className="mt-1 text-[11px] leading-4 text-slate-500">Create a code whenever you need it</p>
      </div>
    </div>

    <div className="grid grid-cols-2 gap-2 border-t border-slate-100 pt-3 text-[10px] font-medium text-slate-600">
      <span>✓ Instant activation</span>
      <span>✓ 4 download styles</span>
      <span>✓ One-click copy</span>
      <span>✓ Delete anytime</span>
    </div>
  </div>

  <p className="mt-4 text-sm leading-6 text-slate-600">
    No technical assistance. No waiting. Full control from your Back Office.
  </p>
  <div className="mt-auto flex flex-col items-center gap-3 pt-6">
  <p className="pt-2 text-center text-[10px] font-bold uppercase tracking-[0.16em] text-[#5d9510]">
    Scan to Explore the Menu
  </p>

  <a
    href="https://qr.hoxxes.app/qr/SSI904ZSF640"
    target="_blank"
    rel="noopener noreferrer"
    aria-label="Open HOXXES Digital Menu"
    className="rounded-xl border border-slate-200 bg-white p-2 shadow-sm transition hover:shadow-md"
  >
    <img
      src="https://api.qrserver.com/v1/create-qr-code/?size=200x200&data=https%3A%2F%2Fqr.hoxxes.app%2Fqr%2FSSI904ZSF640"
      alt="HOXXES Digital Menu QR Code"
      width={100}
      height={100}
      className="h-24 w-24"
    />
  </a>

  <a
    href="https://qr.hoxxes.app/qr/SSI904ZSF640"
    target="_blank"
    rel="noopener noreferrer"
    className={`${getExternalLinkClasses("primary")} lg:self-center`}
  >
    Explore Live Menu
  </a>
</div>
</section>
</div>
</article>
);
}

export default function SoftwarePage() {
  const [moduleSearch, setModuleSearch] = useState("");
  const filteredModules = useMemo(() => {
    const query = moduleSearch.trim().toLowerCase();
    if (!query) return modules;
    return modules.filter((module) =>
      [module.title, module.eyebrow, module.description,
        ...module.features.flatMap((feature) => [feature.title, feature.description])]
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [moduleSearch]);

  useEffect(() => {
    const feature = new URLSearchParams(window.location.search).get("feature");
    if (!feature) return;

    const targetId = featureTargets[feature];
    if (!targetId) return;

    window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    });
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#fafbf8] text-slate-900">
      <Header />

      {/* VISUAL-FIRST HERO */}
      <style>{`
        @keyframes hoxxes-float { 0%, 100% { transform: translateY(0); } 50% { transform: translateY(-10px); } }
        @keyframes hoxxes-glow { 0%, 100% { box-shadow: 0 12px 35px rgba(136,210,26,.12); } 50% { box-shadow: 0 18px 48px rgba(136,210,26,.25); } }
        @keyframes hoxxes-reveal { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: translateY(0); } }
        .hoxxes-float { animation: hoxxes-float 5s ease-in-out infinite; }
        .hoxxes-float-delay { animation: hoxxes-float 5.8s ease-in-out 1s infinite; }
        .hoxxes-reveal { animation: hoxxes-reveal .75s ease-out both; }
        @media (prefers-reduced-motion: reduce) { .hoxxes-float, .hoxxes-float-delay, .hoxxes-reveal { animation: none !important; } }
      `}</style>

      <section className="relative isolate flex min-h-[680px] items-center overflow-hidden bg-[#11140e] px-5 py-24 text-white sm:min-h-[740px] sm:px-6 lg:min-h-[780px] lg:py-28">
        {/* Full-screen hero background */}
        <div className="absolute inset-0 -z-10">
          <img
            src="https://hoxxes.app/images/hoxxes-hero-ecosystem.png"
            alt=""
            aria-hidden="true"
            className="h-full w-full object-cover object-center"
            width={1728}
            height={972}
            loading="eager"
            decoding="async"
            fetchPriority="high"
          />
          <div className="absolute inset-0 bg-black/45" />
          <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#11140e]/65 via-transparent to-black/20" />
        </div>

        <div className="relative mx-auto w-full max-w-7xl">
          <div className="hoxxes-reveal max-w-3xl text-center lg:text-left">
           <div className="text-[10px] sm:text-xs tracking-[0.35em] text-slate-400 uppercase">
  Exclusively for Gastronomy
</div>

            <h1 className="mt-5 text-[2.15rem] font-semibold leading-[1.08] tracking-[-0.045em] sm:mt-6 sm:text-5xl sm:leading-[1.03] md:text-6xl xl:text-[4.5rem]">
  <span className="block">Your entire Business.</span>
  <span className="mt-1 block text-white/70 sm:mt-2">
    One connected system.
  </span>
</h1>

            <p className="mx-auto mt-5 max-w-lg text-sm leading-6 text-white/85 sm:text-base sm:leading-7 lg:mx-0">
  Connect ordering, sales, payments, kitchen operations and
  business management in one intelligent platform — built
  exclusively for restaurants and food-service businesses.
</p>

            <div className="mt-8 flex justify-center lg:justify-start">
              <a
                href="#software-modules"
                className="inline-flex min-h-14 items-center justify-center gap-3 rounded-full bg-[#88d21a] px-7 font-semibold text-[#17210c] transition hover:bg-[#9be62c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                Explore Software <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
        </div>
      </section>

{/* HOXXES SOFTWARE ECOSYSTEM — ONE UNIFIED SECTION */}
      <section
        id="software-modules"
        className="relative isolate scroll-mt-20 overflow-hidden bg-gradient-to-b from-white/70 via-[#fafbf8] to-white/80 px-5 pb-20 sm:px-6 sm:pb-28"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute left-1/2 top-0 h-72 w-[min(90vw,60rem)] -translate-x-1/2 rounded-full bg-[#88d21a]/[0.07] blur-3xl"
        />

        <div className="relative mx-auto max-w-7xl">
          {/* CENTERED SECTION HEADING */}
          <div className="mx-auto mb-8 max-w-3xl pt-16 text-center sm:mb-10 sm:pt-20 lg:pt-24">
  <p className="text-xs uppercase tracking-[0.35em] text-emerald-600">
    The HOXXES ecosystem
  </p>

            <h2 className="mt-5 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl lg:text-[2.75rem]">
              Everything Your Gastronomy Business Needs.
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-base sm:leading-7">
              Explore connected tools designed to support ordering, service,
              kitchen workflows and business management.
            </p>
          </div>

          {/* SEARCH — FIND A MODULE WITHOUT A LONG SHORTCUT LIST */}
          <div className="mx-auto mb-10 max-w-2xl sm:mb-14">
            <label htmlFor="ecosystem-search" className="mb-3 block text-center text-sm font-medium text-slate-700">
              Find the tools your team needs
            </label>
            <div className="group relative">
              <svg
                aria-hidden="true"
                viewBox="0 0 24 24"
                fill="none"
                className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-slate-400 transition-colors group-focus-within:text-[#5d9510]"
              >
                <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
                <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
              </svg>
              <input
                id="ecosystem-search"
                type="search"
                value={moduleSearch}
                onChange={(event) => setModuleSearch(event.target.value)}
                placeholder="Search POS, QR Ordering, Analytics…"
                aria-describedby="ecosystem-search-hint"
                className="min-h-14 w-full rounded-2xl border border-slate-200 bg-white py-4 pl-12 pr-12 text-sm text-slate-800 shadow-[0_8px_28px_rgba(15,23,42,.045)] outline-none transition-all placeholder:text-slate-400 hover:border-slate-300 focus:border-[#88d21a] focus:ring-4 focus:ring-[#88d21a]/15"
              />
              {moduleSearch && (
                <button
                  type="button"
                  onClick={() => setModuleSearch("")}
                  aria-label="Clear search"
                  className="absolute right-3 top-1/2 inline-flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full text-slate-400 transition hover:bg-slate-100 hover:text-slate-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a]"
                >
                  <span aria-hidden="true" className="text-xl leading-none">×</span>
                </button>
              )}
            </div>
            <p id="ecosystem-search-hint" className="mt-3 text-center text-xs text-slate-500" aria-live="polite">
              {moduleSearch.trim()
                ? `${filteredModules.length} ${filteredModules.length === 1 ? "module" : "modules"} found`
                : `${modules.length} connected solutions · Search by product or capability`}
            </p>
          </div>

          {/* SOFTWARE MODULE CARDS */}
          {filteredModules.length > 0 ? (
            <div className="grid items-stretch gap-5 sm:grid-cols-2 sm:gap-6 xl:grid-cols-3 xl:gap-7">
              {filteredModules.map((module) => (
                module.id === "qr-ordering" ? (
                  <QRStoryCard key={module.id} />
                ) : (
                  <ModuleCard key={module.id} module={module} />
                )
              ))}
            </div>
          ) : (
            <div className="rounded-3xl border border-dashed border-slate-300 bg-white/70 px-5 py-14 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl bg-[#f2f9e8] text-[#5d9510]">
                <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" className="h-6 w-6">
                  <circle cx="10.8" cy="10.8" r="6.8" stroke="currentColor" strokeWidth="1.7" />
                  <path d="m16 16 4.2 4.2" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">No matching modules</h3>
              <p className="mt-2 text-sm text-slate-500">Try another product name or capability.</p>
              <button
                type="button"
                onClick={() => setModuleSearch("")}
                className="mt-5 inline-flex min-h-10 items-center justify-center rounded-full bg-[#88d21a] px-5 py-2 text-sm font-medium text-[#17210c] transition hover:bg-[#76b915] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2"
              >
                Clear search
              </button>
            </div>
          )}
        </div>
      </section>

      <IndustriesSection />


      
{/* FINAL CTA */}
<section className="px-5 py-16 sm:px-6 sm:py-24 lg:py-28">
  <div className="relative mx-auto max-w-6xl overflow-hidden rounded-[1.75rem] border border-[#252b22] bg-[#111510] text-center text-white shadow-[0_18px_55px_rgba(15,23,42,.10)]">
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -right-16 -top-24 h-64 w-64 rounded-full bg-[#88d21a]/10 blur-3xl"
    />

    <div className="relative mx-auto max-w-3xl px-6 pb-9 pt-10 sm:px-10 sm:pb-11 sm:pt-12 lg:px-14">
      <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#a4df48] sm:text-xs">
        Let’s build your setup
      </p>

      <h2 className="mt-4 text-2xl font-semibold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
        Ready to modernize your operations?
      </h2>

      <p className="mx-auto mt-4 max-w-xl text-sm leading-6 text-white/75 sm:text-base sm:leading-7">
        Let’s find the right HOXXES setup for your business.
      </p>
    </div>

    <div className="relative border-t border-white/10 px-6 py-7 sm:px-10 sm:py-8 lg:px-14">
      <div className="mx-auto flex max-w-xl flex-col items-stretch justify-center gap-3 sm:flex-row sm:items-center">
        <Button
          href="/hardware"
          variant="primary"
          className="min-h-12 flex-1 px-6 py-3.5"
        >
          Hardware Shop
        </Button>

        <Button
          href="/pricing"
          variant="outline"
          className="min-h-12 flex-1 border-white/20 px-6 py-3.5 text-white hover:bg-white/10 hover:text-white"
        >
          Pricing
        </Button>
      </div>
    </div>
  </div>
</section>

    </main>
  );
}
