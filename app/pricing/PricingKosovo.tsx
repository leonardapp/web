"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import { ArrowUpRight, Check } from "lucide-react";

function getPricePerLocation(locations: number) {
  if (locations <= 2) return 499;
  if (locations <= 5) return 449;
  if (locations <= 9) return 399;
  return 349;
}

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
  ["FISCAL", "HOXXES Fiscal Printer"],
  ["DIGITAL", "HOXXES Digital Fiscal"],
];

const pricingTiers = [
  ["1–2", "€499", "per location / year"],
  ["3–5", "€449", "per location / year"],
  ["6–9", "€399", "per location / year"],
  ["10+", "€349", "per location / year"],
];

export default function PricingPage() {
  const [locations, setLocations] = useState(5);
  const price = useMemo(() => getPricePerLocation(locations), [locations]);
  const total = useMemo(() => price * locations, [price, locations]);
  const isEnterprise = locations >= 10;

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
            <div className="mb-8 flex items-center justify-center gap-3 text-[10px] sm:justify-start font-semibold uppercase tracking-[0.32em] text-white/55 sm:text-xs">
              <span className="h-1.5 w-1.5 rounded-full bg-[#88D21A]" />
              HOXXES / Pricing
            </div>
            <h1 className="max-w-4xl mx-auto max-w-4xl text-[clamp(3.2rem,7vw,6.8rem)] font-semibold sm:mx-0 leading-[0.94] tracking-[-0.065em]">
              One industry.
              <span className="block text-white/75">One platform.</span>
              <span className="block text-white/40">A clearer way to scale.</span>
            </h1>
            <p className="mx-auto mt-8 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
              A connected platform for restaurant operations — with transparent annual pricing
              that scales as your restaurant business grows.
            </p>
            <div className="mt-10 flex flex-wrap items-center justify-center gap-5 sm:justify-start">
              <Link
                href="#pricing-calculator"
                className="inline-flex items-center gap-3 border-b border-[#88D21A] pb-2 text-sm font-semibold text-white transition hover:text-[#B5E77A]"
              >
                Calculate your price <ArrowUpRight size={17} />
              </Link>
              <span className="text-xs tracking-wide text-white/40">
                Annual licensing · Excl. VAT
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
              <p className="mt-5 text-center text-2xl font-medium leading-snug sm:text-left tracking-tight sm:text-3xl">
                Every order. Every team. Every location.
              </p>
              <p className="mx-auto mt-5 text-center text-sm leading-7 text-white/50 sm:text-left">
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

      {/* Deployment models */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="text-center lg:sticky lg:top-28 lg:self-start lg:text-left">
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7A8277]">01 / Deployment models</div>
            <h2 className="mt-5 max-w-md mx-auto text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:mx-0">
              The right setup for every stage of your restaurant business.
            </h2>
            <p className="mx-auto mx-auto mt-6 mx-auto max-w-sm text-sm leading-7 text-[#697168] sm:mx-0 lg:mx-0">
              Whether you operate one restaurant or manage a growing group, the
              HOXXES ecosystem gives you the tools and visibility to manage your operation.
            </p>
          </div>

          <div className="border-t border-[#D9DDD4]">
            <article className="grid gap-5 border-b border-[#D9DDD4] py-8 text-center sm:text-left sm:grid-cols-[5rem_1fr_auto] sm:items-start sm:gap-8 sm:py-10">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#8B9387]">01</span>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#7A8277]">Restaurant</div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Restaurant Operations</h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-[#697168]">
                  Run daily service with connected tools for sales, customer ordering and kitchen operations.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
                  {["POS", "QR Ordering", "Kitchen Display", "Kiosk Support", "Delivery & Pickup"].map((x) => (
                    <span key={x} className="rounded-full border border-[#D9DDD4] px-3 py-1.5 text-xs text-[#50594E]">{x}</span>
                  ))}
                </div>
              </div>
              <ArrowUpRight className="hidden text-[#A4ACA0] sm:block" size={22} />
            </article>

            <article className="grid gap-5 border-b border-[#D9DDD4] py-8 text-center sm:text-left sm:grid-cols-[5rem_1fr_auto] sm:items-start sm:gap-8 sm:py-10">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#7A8277]">02</span>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#7A8277]">Growing restaurants</div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Connected Restaurant Operations</h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-[#697168]">
                  Connect front-of-house, kitchen, inventory and administration in one coordinated workflow.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
                  {["POS & Ordering", "Inventory", "Back Office", "Fiscalization", "Reporting & Analytics"].map((x) => (
                    <span key={x} className="rounded-full border border-[#D9DDD4] px-3 py-1.5 text-xs text-[#50594E]">{x}</span>
                  ))}
                </div>
              </div>
              <ArrowUpRight className="hidden text-[#A4ACA0] sm:block" size={22} />
            </article>

            <article className="grid gap-5 py-8 text-center sm:text-left sm:grid-cols-[5rem_1fr_auto] sm:items-start sm:gap-8 sm:py-10">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#8B9387]">03</span>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#7A8277]">Enterprise</div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Restaurant Group Management</h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-[#697168]">
                  Oversee multiple restaurant locations with centralized control and consistent operational processes.
                </p>
                <div className="mt-5 flex flex-wrap justify-center gap-2 sm:justify-start">
                  {["HQ Control Center", "Stock Transfers", "Central Reporting", "User Permissions", "Priority Support"].map((x) => (
                    <span key={x} className="rounded-full border border-[#D9DDD4] px-3 py-1.5 text-xs text-[#50594E]">{x}</span>
                  ))}
                </div>
              </div>
              <ArrowUpRight className="hidden text-[#A4ACA0] sm:block" size={22} />
            </article>
          </div>
        </div>
      </section>

      {/* Included capabilities */}
      <section className="bg-[#ECEEEA] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 text-center lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:text-left">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7A8277]">02 / Included as standard</div>
              <h2 className="mt-5 max-w-md mx-auto text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:mx-0">
                Everything you need for connected restaurant operations.
              </h2>
              <p className="mx-auto mx-auto mt-6 mx-auto max-w-sm text-sm leading-7 text-[#697168] sm:mx-0 lg:mx-0">
                Every subscription includes the core capabilities that help your team
                coordinate service, manage operations and stay in control.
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

      {/* Pricing calculator */}
      <section id="pricing-calculator" className="scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col items-center justify-between gap-5 text-center sm:flex-row sm:items-end sm:text-left sm:items-end">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7A8277]">03 / Pricing calculator</div>
              <h2 className="mt-5 max-w-2xl mx-auto text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:mx-0">
                Choose your locations. See your annual price.
              </h2>
            </div>
            <p className="mx-auto max-w-sm text-sm leading-7 text-[#697168] sm:mx-0">
              Select the number of restaurant locations to calculate your annual platform subscription.
            </p>
          </div>

          <div className="grid overflow-hidden rounded-[2rem] border border-[#252B25] bg-[#171A17] text-white shadow-[0_24px_70px_rgba(16,22,17,0.12)] lg:grid-cols-[1fr_0.9fr]">
            <div className="p-7 text-center sm:p-10 sm:text-left lg:p-14">
              <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-white/45">Your restaurant locations</div>
              <div className="mt-8 flex items-end justify-center gap-3 sm:justify-start">
                <span className="text-7xl font-semibold leading-none tracking-[-0.07em] tabular-nums sm:text-8xl">{locations}</span>
                <span className="pb-2 text-sm text-white/45">{locations === 1 ? "location" : "locations"}</span>
              </div>
              <input
                aria-label="Number of restaurant locations"
                type="range"
                min="1"
                max="20"
                value={locations}
                onChange={(e) => setLocations(Number(e.target.value))}
                className="mt-10 w-full cursor-pointer accent-[#A7B39D]"
              />
              <div className="mt-3 flex justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                <span>1 location</span><span>20 locations</span>
              </div>
              <div className="mt-12 grid grid-cols-2 gap-4 text-center sm:text-left border-t border-white/10 pt-7">
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">Price per location</div>
                  <div className="mt-2 text-2xl font-semibold tabular-nums">€{price}<span className="ml-1 text-xs font-normal text-white/40">/ year</span></div>
                </div>
                <div>
                  <div className="text-[10px] uppercase tracking-[0.2em] text-white/40">Pricing level</div>
                  <div className="mt-2 text-2xl font-semibold">{isEnterprise ? "Enterprise" : locations >= 3 ? "Growth" : "Core"}</div>
                </div>
              </div>
            </div>

            <motion.div
              key={locations}
              initial={{ opacity: 0.7, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className="flex flex-col justify-between border-t border-white/10 bg-[#E7E9E4] p-7 text-center text-[#171A17] sm:p-10 sm:text-left lg:border-l lg:border-t-0 lg:p-14"
            >
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#747C70]">Estimated annual total</div>
                <div className="mt-5 text-6xl font-semibold leading-none tracking-[-0.07em] tabular-nums sm:text-7xl">
                  €{total.toLocaleString("en-US")}
                </div>
                <div className="mt-3 text-sm text-[#747C70]">Per year · Excluding VAT</div>
              </div>
              <div className="mt-12">
                <div className="border-t border-[#C9CEC5] pt-6 text-sm font-semibold">The complete HOXXES restaurant platform is included</div>
                <ul className="mt-4 grid gap-3 text-sm text-[#50594E] sm:grid-cols-2">
                  <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-[#697C59]" />All HOXXES modules included</li>
                  <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-[#697C59]" />Unlimited computers & users</li>
                  <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-[#697C59]" />Web POS & Android POS</li>
                  <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-[#697C59]" />QR & Online Ordering</li>
                  <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-[#697C59]" />Inventory & Back Office</li>
                  <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-[#697C59]" />Reporting & HQ Management</li>
                  <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-[#697C59]" />30-Day Free Trial</li>
                  {isEnterprise && <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-[#697C59]" />Priority Technical Support</li>}
                  {isEnterprise && <li className="flex gap-2"><Check size={15} className="mt-0.5 shrink-0 text-[#697C59]" />Multi-location tools</li>}
                </ul>
                <Link
                  href="/request-demo"
                  className="mt-8 inline-flex w-full items-center justify-center gap-3 rounded-full sm:justify-between bg-[#171A17] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#303630]"
                >
                  Start deployment <ArrowUpRight size={17} />
                </Link>
                <p className="mt-3 text-center text-[10px] text-[#858D81]">VAT applies depending on region</p>
              </div>
            </motion.div>
          </div>

          <div className="mt-5 grid grid-cols-2 overflow-hidden rounded-2xl border border-[#D9DDD4] bg-white sm:grid-cols-4">
            {pricingTiers.map(([range, amount, note], index) => (
              <div key={range} className={`p-5 text-center sm:p-6 sm:text-left ${index !== 3 ? "border-r border-[#E4E7E0]" : ""}`}>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7B8477]">{range} locations</div>
                <div className="mt-2 text-2xl font-semibold tracking-tight">{amount}</div>
                <div className="mt-1 text-[10px] text-[#899186]">{note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Complete ecosystem */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7A8277]">04 / Complete platform ecosystem</div>
              <h2 className="mt-5 max-w-md mx-auto text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:mx-0">
                Every module. One subscription.
              </h2>
            </div>
            <div className="max-w-xl">
              <p className="text-sm leading-7 text-[#697168]">
                Your annual subscription gives you access to the complete HOXXES ecosystem.
                All listed modules are included, without separate module subscription fees
                or additional software licensing costs.
              </p>
              <p className="mt-5 border-l-2 border-[#A7B39D] pl-4 text-xs font-semibold text-[#596253]">
                One annual subscription. All HOXXES platform modules included.
              </p>
            </div>
          </div>

          <div className="mt-12 grid border-l border-t border-[#DFE3DB] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {modules.map(([short, name]) => (
              <div key={short} className="group border-b border-r border-[#DFE3DB] p-7 text-center transition hover:bg-[#F7F8F5] sm:p-8">
                <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-lg border border-[#E1E5DE] bg-[#F5F6F3] text-[10px] font-bold tracking-[0.16em] text-[#5F685A] transition group-hover:border-[#A7B39D]">
                  {short}
                </div>
                <h3 className="mt-8 text-lg font-semibold tracking-tight">{name}</h3>
                <div className="mt-5 text-xs font-medium text-[#697168]">Included in subscription</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Additional services */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
        <div className="grid gap-10 text-center lg:grid-cols-[0.8fr_1.2fr] lg:gap-20 lg:text-left">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#7A8277]">05 / Additional services</div>
            <h2 className="mt-5 max-w-md mx-auto text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl lg:mx-0">
              Additional services to support your operation.
            </h2>
            <p className="mx-auto mx-auto mt-6 mx-auto max-w-sm text-sm leading-7 text-[#697168] sm:mx-0 lg:mx-0">
              Your subscription includes every platform module. These optional services can be added separately when required.
            </p>
          </div>

          <div className="grid gap-8 sm:grid-cols-2">
            <article className="flex flex-col items-center border-t border-[#BFC6B9] bg-white p-6 text-center sm:items-start sm:text-left sm:p-8">
              <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#7A8277]">Monthly service</div>
              <h3 className="mt-5 text-xl font-semibold">Additional Assistance</h3>
              <p className="mt-3 min-h-16 text-sm leading-6 text-[#697168]">Includes 5 hours per month of additional operational support and team training.</p>
              <div className="mt-7 text-3xl font-semibold tracking-tight">€150 <span className="text-sm font-normal text-[#899186]">/ month</span></div>
              <Link href="/contact-sales" className="mt-7 inline-flex w-full items-center justify-center gap-3 border-b sm:justify-between border-[#D2D7CF] pb-3 text-sm font-semibold transition hover:border-[#7B8477]">
                Activate service <ArrowUpRight size={16} />
              </Link>
            </article>

            <article className="flex flex-col items-center border-t border-[#171A17] bg-white p-6 text-center sm:items-start sm:text-left sm:p-8">
              <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#7A8277]">One-time integration</div>
              <h3 className="mt-5 text-xl font-semibold">Bank POS Integration</h3>
              <p className="mt-3 min-h-16 text-sm leading-6 text-[#697168]">Integrate your bank payment terminal with HOXXES for a more connected checkout workflow.</p>
              <div className="mt-7 text-lg font-semibold tracking-tight">One-time implementation fee</div>
              <p className="mt-2 text-xs text-[#899186]">Pricing depends on the bank implementation model.</p>
              <Link href="/contact-sales" className="mt-7 inline-flex w-full items-center justify-center gap-3 border-b sm:justify-between border-[#D2D7CF] pb-3 text-sm font-semibold transition hover:border-[#7B8477]">
                Request setup <ArrowUpRight size={16} />
              </Link>
            </article>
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
            Connect sales, ordering, kitchen operations and management with one platform built for the gastronomy industry.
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
