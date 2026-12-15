 "use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import { ArrowUpRight, Check } from "lucide-react";

const capabilities = [
  ["01", "Centralized cloud platform", "Manage your restaurant operations through one connected, centralized platform."],
  ["02", "Real-time synchronization", "Keep orders, teams and restaurant locations connected with up-to-date information."],
  ["03", "Automatic updates", "Access platform improvements and updates without managing manual installations."],
  ["04", "Fiscalization support", "Support your restaurant’s fiscal workflows with integrated fiscal solutions."],
  ["05", "Technical support", "Get assistance when you need help keeping daily operations running smoothly."],
  ["06", "Operational reporting", "Track performance and make informed decisions with clear operational insights."],
  ["07", "Role-based user access", "Set user permissions and manage access across your team and locations."],
];


const modules = [
  ["POS", "HOXXES POS — Windows & Android"],
  ["MOBILE", "HOXXES Mobile"],
  ["QR", "QR Ordering"],
  ["ONLINE", "Online Ordering"],
  ["KIOSK", "Self-Service Kiosk"],
  ["KDS", "Kitchen Display System"],
  ["ODS", "Order Display System"],
  ["STOCK", "Inventory Management"],
  ["OFFICE", "Back Office"],
  ["HQ", "HQ Management"],
  ["PAYMENT", "Payment Integration"],
  ["DELIVERY", "Delivery Integration"],
];


const pricing = [
  {
    title: "Monthly license",
    price: "$80",
    period: "/ month",
    description: "Per restaurant location, including up to 2 devices.",
    detail: "Flexible monthly billing",
  },
  {
    title: "Annual license",
    price: "$900",
    period: "/ year",
    description: "Per restaurant location, including up to 2 devices.",
    detail: "Save $60 compared with 12 monthly payments",
    featured: true,
  },
];

const additionalServices = [
  {
    title: "Additional device",
    price: "$40",
    description: "Fee for each device beyond the 2 devices included per location.",
  },
  {
    title: "Mini Program",
    price: "$40",
    description: "Optional Mini Program access.",
  },
  {
    title: "API Token Access",
    price: "$40",
    description: "Optional API token access for integrations.",
  },
];

export default function ScandinaviaPricingPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F5F6F3] text-[#171A17]">
      <Header />

      {/* Hero */}
      <section className="relative bg-[#171A17] text-white">
        <div aria-hidden="true" className="absolute inset-0 overflow-hidden">
          <div className="absolute -right-28 -top-36 h-[32rem] w-[32rem] rounded-full border border-white/[0.07]" />
          <div className="absolute -right-5 -top-16 h-[23rem] w-[23rem] rounded-full border border-white/[0.06]" />
          <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        </div>

        <div className="relative mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-24 text-center sm:px-8 sm:text-left sm:pb-28 sm:pt-32 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-10 lg:px-12">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55 }}
          >
            <div className="text-[10px] tracking-[0.35em] text-slate-400 uppercase sm:text-xs">
              HOXXES / Scandinavia Pricing
            </div>
            <h1 className="mx-auto mt-5 max-w-4xl text-[clamp(3.2rem,7vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.065em] sm:mx-0">
              One industry.
              <span className="block text-white/75">One platform.</span>
              <span className="block text-white/40">Clear pricing.</span>
            </h1>
            <p className="mx-auto mt-8 max-w-xl text-base leading-8 text-white/60 sm:mx-0 sm:text-lg">
              A connected platform built for gastronomy, with straightforward
              monthly and annual licensing for restaurant locations across Scandinavia.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-5 sm:justify-start">
              <Link
                href="#license-pricing"
                className="inline-flex items-center gap-3 border-b border-[#88D21A] pb-2 text-sm font-semibold text-white transition hover:text-[#B5E77A]"
              >
                View license pricing <ArrowUpRight size={17} />
              </Link>
              <span className="text-xs tracking-wide text-white/40">
                Per location · Up to 2 devices included
              </span>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12 }}
            className="relative mx-auto w-full max-w-sm lg:mx-0 lg:justify-self-end lg:pb-2"
          >
            <div className="max-w-sm border-t border-white/20 pt-6 sm:border-l sm:border-t-0 sm:pt-0 sm:pl-9 sm:text-left">
              <div className="text-center text-[10px] font-semibold uppercase tracking-[0.28em] text-white/40 sm:text-left">
                Designed around gastronomy
              </div>
              <p className="mt-5 text-center text-2xl font-medium leading-snug tracking-tight sm:text-left sm:text-3xl">
                Every order. Every team. Every location.
              </p>
              <p className="mx-auto mt-5 text-center text-sm leading-7 text-white/50 sm:mx-0 sm:text-left">
                Sales, ordering, kitchen workflows and management — brought
                together in one connected restaurant platform.
              </p>
            </div>
            <div className="mt-10 flex justify-center gap-8 border-t border-white/10 pt-6 sm:mt-12 sm:justify-start">
              <div>
                <div className="text-2xl font-semibold tracking-tight">01</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/40">Industry</div>
              </div>
              <div>
                <div className="text-2xl font-semibold tracking-tight text-white/80">∞</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/40">Possibilities</div>
              </div>
              <div>
                <div className="text-2xl font-semibold tracking-tight">1</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/40">Ecosystem</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* License pricing */}
      <section id="license-pricing" className="scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mx-auto mb-14 max-w-2xl text-center">
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7A8277]">
              01 / License pricing
            </div>
            <h2 className="mt-5 text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl">
              Straightforward pricing for every location.
            </h2>
            <p className="mt-6 text-sm leading-7 text-[#697168]">
              Choose monthly or annual licensing. Each license covers one
              restaurant location and includes up to two connected devices.
            </p>
          </div>

          <div className="grid gap-5 md:grid-cols-2">
            {pricing.map((item) => (
              <article
                key={item.title}
                className={`relative flex flex-col rounded-[1.75rem] border p-8 sm:p-10 ${
                  item.featured
                    ? "border-[#171A17] bg-[#171A17] text-white shadow-[0_24px_70px_rgba(16,22,17,0.12)]"
                    : "border-[#D9DDD4] bg-white text-[#171A17]"
                }`}
              >
                {item.featured && (
                  <span className="absolute right-7 top-7 rounded-full bg-[#A7B39D] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.18em] text-[#171A17]">
                    Annual option
                  </span>
                )}
                <div className={`text-[10px] font-bold uppercase tracking-[0.25em] ${item.featured ? "text-white/45" : "text-[#7A8277]"}`}>
                  {item.title}
                </div>
                <div className="mt-8 flex items-end gap-2">
                  <span className="text-6xl font-semibold leading-none tracking-[-0.07em] tabular-nums sm:text-7xl">
                    {item.price}
                  </span>
                  <span className={`pb-2 text-sm ${item.featured ? "text-white/45" : "text-[#899186]"}`}>
                    {item.period}
                  </span>
                </div>
                <p className={`mt-5 text-sm leading-7 ${item.featured ? "text-white/60" : "text-[#697168]"}`}>
                  {item.description}
                </p>
                <div className={`mt-8 border-t pt-5 text-xs font-medium ${item.featured ? "border-white/15 text-white/55" : "border-[#E1E5DE] text-[#697168]"}`}>
                  <Check className="mr-2 inline-block h-4 w-4 align-[-3px]" />
                  {item.detail}
                </div>
                <Link
                  href="/contact-sales"
                  className={`mt-8 inline-flex w-full items-center justify-between gap-3 rounded-full px-6 py-4 text-sm font-semibold transition ${
                    item.featured
                      ? "bg-white text-[#171A17] hover:bg-[#E7E9E4]"
                      : "bg-[#171A17] text-white hover:bg-[#303630]"
                  }`}
                >
                  Get started <ArrowUpRight size={17} />
                </Link>
              </article>
            ))}
          </div>

          <p className="mt-6 text-center text-xs leading-6 text-[#858D81]">
            Prices are in USD and exclude applicable VAT or local taxes.
            Annual license is billed once per year.
          </p>
        </div>
      </section>

      {/* Included capabilities */}
      <section className="bg-[#ECEEEA] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 text-center lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:text-left">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7A8277]">
                02 / Included as standard
              </div>
              <h2 className="mx-auto mt-5 max-w-md text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:mx-0">
                The essentials for connected restaurant operations.
              </h2>
              <p className="mx-auto mt-6 max-w-sm text-sm leading-7 text-[#697168] sm:mx-0">
                Every location license includes the core capabilities that
                help your team coordinate service and manage daily operations.
              </p>
            </div>
            <div className="grid gap-x-10 text-center sm:grid-cols-2 sm:text-left">
              {capabilities.map(([number, title, description]) => (
                <div key={number} className="border-t border-[#CBD1C5] py-6">
                  <div className="flex items-start justify-center gap-4 sm:justify-between">
                    <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
                    <span className="text-[10px] font-semibold tracking-[0.15em] text-[#8A9385]">{number}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#697168]">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Additional services */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
        <div className="grid gap-10 text-center lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:text-left">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7A8277]">
              03 / Optional add-ons
            </div>
            <h2 className="mx-auto mt-5 max-w-md text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:mx-0">
              Extend your platform when you need more.
            </h2>
            <p className="mx-auto mt-6 max-w-sm text-sm leading-7 text-[#697168] sm:mx-0">
              Add optional services to your location subscription based on
              your operational and integration requirements.
            </p>
          </div>

          <div className="grid gap-5 sm:grid-cols-3">
            {additionalServices.map((service) => (
              <article key={service.title} className="flex flex-col border-t border-[#BFC6B9] bg-white p-6 text-center sm:text-left sm:p-7">
                <h3 className="text-lg font-semibold tracking-tight">{service.title}</h3>
                <p className="mt-3 flex-1 text-sm leading-6 text-[#697168]">{service.description}</p>
                <div className="mt-7 text-3xl font-semibold tracking-tight">{service.price}</div>
                <p className="mt-1 text-[10px] uppercase tracking-[0.16em] text-[#899186]">
                  Additional fee
                </p>
                <Link
                  href="/contact-sales"
                  className="mt-7 inline-flex items-center justify-between gap-2 border-b border-[#D2D7CF] pb-3 text-sm font-semibold transition hover:border-[#7B8477]"
                >
                  Ask about this option <ArrowUpRight size={16} />
                </Link>
              </article>
            ))}
          </div>
          <p className="text-xs leading-6 text-[#858D81] lg:col-start-2">
            The billing frequency for optional add-ons is confirmed in the
            commercial offer.
          </p>
        </div>
      </section>

      {/* Complete ecosystem */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7A8277]">
                04 / HOXXES ecosystem
              </div>
              <h2 className="mx-auto mt-5 max-w-md text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:mx-0">
                One connected restaurant ecosystem.
              </h2>
            </div>
            <div className="max-w-xl">
              <p className="text-sm leading-7 text-[#697168]">
                Explore the HOXXES software ecosystem and discuss the modules
                and optional services required for your restaurant operation.
                Mini Program and API Token Access are available as separately
                priced add-ons.
              </p>
            </div>
          </div>

          <div className="mt-12 grid border-l border-t border-[#DFE3DB] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {modules.map(([short, name]) => (
              <div key={short} className="group border-b border-r border-[#DFE3DB] p-7 text-center transition hover:bg-[#F7F8F5] sm:p-8">
                <div className="mx-auto flex h-12 min-w-12 w-fit max-w-full items-center justify-center rounded-xl border border-[#E1E5DE] bg-[#F5F6F3] px-3 text-[10px] font-bold tracking-[0.12em] text-[#5F685A] transition group-hover:border-[#A7B39D]">
                  {short}
                </div>
                <h3 className="mt-8 text-lg font-semibold tracking-tight">{name}</h3>
                <div className="mt-5 text-xs font-medium text-[#697168]">Available in the HOXXES ecosystem</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Closing */}
      <section className="relative mx-4 mb-4 overflow-hidden rounded-[2rem] bg-[#171A17] px-6 py-20 text-white sm:mx-8 sm:px-12 sm:py-28 lg:mx-12">
        <div aria-hidden="true" className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/[0.08]" />
        <div aria-hidden="true" className="absolute -right-4 -top-16 h-64 w-64 rounded-full border border-white/[0.08]" />
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-white/45">
            HOXXES / Built for Gastronomy
          </div>
          <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-6xl">
            Ready to take your restaurant operations further?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
            Connect sales, ordering, kitchen operations and management with
            one platform built for the gastronomy industry.
          </p>
          <Link
            href="/contact-sales"
            className="mt-9 inline-flex items-center justify-center gap-3 border-b border-[#A7B39D] pb-2 text-sm font-semibold text-white transition hover:text-[#D8E0D1]"
          >
            Talk to our team <ArrowUpRight size={17} />
          </Link>
        </div>
      </section>
    </main>
  );
}
