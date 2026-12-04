"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import Header from "@/components/Header";

function getPricePerLocation(locations: number) {
  if (locations <= 2) return 499;
  if (locations <= 5) return 449;
  if (locations <= 9) return 399;
  return 349;
}

const capabilities = [
  ["01", "Cloud platform", "Your operations connected in one central environment."],
  ["02", "Real-time synchronization", "Keep locations, teams and workflows aligned."],
  ["03", "Automatic updates", "Stay current without managing manual updates."],
  ["04", "Fiscalization support", "Support for your restaurant fiscal workflows."],
  ["05", "Technical support", "Help when your operation needs it."],
  ["06", "Advanced reporting", "Understand performance with operational insights."],
  ["07", "User permissions", "Manage access across your team and locations."],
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
  ["BRIDGE", "HOXXES Payment Bridge"],
];

export default function PricingPage() {
  const [locations, setLocations] = useState(5);
  const price = useMemo(() => getPricePerLocation(locations), [locations]);
  const total = useMemo(() => price * locations, [price, locations]);
  const isEnterprise = locations >= 10;

  return (
    <main className="min-h-screen overflow-hidden bg-[#f4f5f1] text-[#141914]">
      <Header />

      {/* EDITORIAL HERO */}
      <section className="relative isolate bg-[#101611] text-white">
        <div className="absolute inset-0 -z-10 overflow-hidden">
          <div className="absolute -right-32 -top-40 h-[34rem] w-[34rem] rounded-full border border-white/[0.07]" />
          <div className="absolute -right-8 -top-16 h-[26rem] w-[26rem] rounded-full border border-white/[0.08]" />
          <div className="absolute right-20 top-16 h-64 w-64 rounded-full bg-[#88d21a]/10 blur-[90px]" />
          <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-white/15 to-transparent" />
        </div>

        <div className="mx-auto grid max-w-7xl gap-14 px-5 pb-20 pt-24 sm:px-8 sm:pb-28 sm:pt-32 lg:grid-cols-[1.2fr_0.8fr] lg:items-end lg:gap-10 lg:px-12">
          <div>
            <div className="mb-8 flex items-center gap-3 text-[10px] font-semibold uppercase tracking-[0.32em] text-[#a9d978] sm:text-xs">
              <span className="h-2 w-2 rounded-full bg-[#88d21a] shadow-[0_0_18px_#88d21a]" />
              HOXXES / Pricing
            </div>
            <h1 className="max-w-4xl text-[clamp(3.2rem,7vw,6.8rem)] font-semibold leading-[0.94] tracking-[-0.065em]">
              One industry.
              <span className="block text-[#88d21a]">One platform.</span>
              <span className="block text-white/55">A clearer way to scale.</span>
            </h1>
            <p className="mt-8 max-w-xl text-base leading-8 text-white/60 sm:text-lg">
              A connected technology ecosystem for gastronomy — with a pricing
              model that grows alongside your restaurant business.
            </p>
            <div className="mt-10 flex flex-wrap items-center gap-4">
              <Link
                href="#pricing-calculator"
                className="inline-flex items-center gap-4 rounded-full bg-[#88d21a] px-7 py-4 text-sm font-semibold text-[#101611] transition hover:bg-[#a0ed35]"
              >
                Calculate your price <span aria-hidden="true">↗</span>
              </Link>
              <span className="text-xs tracking-wide text-white/40">Annual licensing · Excl. VAT</span>
            </div>
          </div>

          <div className="relative lg:justify-self-end lg:pb-2">
            <div className="max-w-sm border-l border-[#88d21a]/60 pl-7 sm:pl-9">
              <div className="text-[10px] font-semibold uppercase tracking-[0.28em] text-white/40">
                Designed around gastronomy
              </div>
              <p className="mt-5 text-2xl font-medium leading-snug tracking-tight sm:text-3xl">
                From the first order to the last location.
              </p>
              <p className="mt-5 text-sm leading-7 text-white/50">
                POS, ordering, kitchen operations and management — brought
                together in one connected platform.
              </p>
            </div>
            <div className="mt-12 flex gap-8 border-t border-white/10 pt-6">
              <div>
                <div className="text-2xl font-semibold tracking-tight text-white">01</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/40">Industry</div>
              </div>
              <div>
                <div className="text-2xl font-semibold tracking-tight text-[#88d21a]">∞</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/40">Possibilities</div>
              </div>
              <div>
                <div className="text-2xl font-semibold tracking-tight text-white">1</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.2em] text-white/40">Ecosystem</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DEPLOYMENT MODELS — editorial rows, not repeated cards */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 lg:px-12 lg:py-32">
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div className="lg:sticky lg:top-28 lg:self-start">
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#689d24]">01 / Deployment models</div>
            <h2 className="mt-5 max-w-md text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl">
              Built around the way you operate.
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-7 text-[#697168]">
              Whether you run one restaurant or manage multiple locations, the
              HOXXES ecosystem adapts to your operational structure.
            </p>
          </div>

          <div className="border-t border-[#d9ddd4]">
            <article className="grid gap-5 border-b border-[#d9ddd4] py-8 sm:grid-cols-[5rem_1fr_auto] sm:items-start sm:gap-8 sm:py-10">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#8b9387]">01</span>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#689d24]">Restaurant</div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Restaurant Operations</h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-[#697168]">
                  Essential tools to manage daily restaurant service and customer orders.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["POS", "QR Ordering", "Kitchen Display", "Kiosk Support", "Delivery & Pickup"].map((x) => (
                    <span key={x} className="rounded-full border border-[#d9ddd4] px-3 py-1.5 text-xs text-[#50594e]">{x}</span>
                  ))}
                </div>
              </div>
              <span className="hidden pt-1 text-2xl text-[#a4aca0] sm:block">↗</span>
            </article>

            <article className="relative grid gap-5 border-b border-[#d9ddd4] py-8 sm:grid-cols-[5rem_1fr_auto] sm:items-start sm:gap-8 sm:py-10">
              <div className="absolute inset-y-0 left-[-1.25rem] w-[3px] bg-[#88d21a] sm:left-[-2rem]" />
              <span className="text-xs font-semibold tracking-[0.2em] text-[#689d24]">02</span>
              <div>
                <div className="flex flex-wrap items-center gap-3">
                  <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#689d24]">Growing restaurants</div>
                  <span className="rounded-full bg-[#e4f2d4] px-3 py-1 text-[9px] font-bold uppercase tracking-[0.16em] text-[#507b1d]">Flexible growth</span>
                </div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Connected Restaurant Operations</h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-[#697168]">
                  Bring more of your business into one coordinated operational environment.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["POS & Ordering", "Inventory", "Back Office", "Fiscalization", "Reporting & Analytics"].map((x) => (
                    <span key={x} className="rounded-full border border-[#cbd8bd] bg-white px-3 py-1.5 text-xs text-[#50594e]">{x}</span>
                  ))}
                </div>
              </div>
              <span className="hidden pt-1 text-2xl text-[#689d24] sm:block">↗</span>
            </article>

            <article className="grid gap-5 py-8 sm:grid-cols-[5rem_1fr_auto] sm:items-start sm:gap-8 sm:py-10">
              <span className="text-xs font-semibold tracking-[0.2em] text-[#8b9387]">03</span>
              <div>
                <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-[#689d24]">Enterprise</div>
                <h3 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">Restaurant Group Management</h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-[#697168]">
                  Central visibility and coordinated management for multi-location operations.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {["HQ Control Center", "Stock Transfers", "Central Reporting", "User Permissions", "Priority Support"].map((x) => (
                    <span key={x} className="rounded-full border border-[#d9ddd4] px-3 py-1.5 text-xs text-[#50594e]">{x}</span>
                  ))}
                </div>
              </div>
              <span className="hidden pt-1 text-2xl text-[#a4aca0] sm:block">↗</span>
            </article>
          </div>
        </div>
      </section>

      {/* INCLUDED CAPABILITIES — numbered editorial grid */}
      <section className="bg-[#e9ece5] py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#689d24]">02 / Included as standard</div>
              <h2 className="mt-5 max-w-md text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl">
                The foundation is already included.
              </h2>
              <p className="mt-6 max-w-sm text-sm leading-7 text-[#697168]">
                Core platform capabilities are part of every subscription, so
                your team can focus on running the business.
              </p>
            </div>
            <div className="grid gap-x-10 sm:grid-cols-2">
              {capabilities.map(([number, title, description]) => (
                <div key={number} className="border-t border-[#cbd1c5] py-6">
                  <div className="flex items-start justify-between gap-4">
                    <h3 className="text-lg font-semibold tracking-tight">{title}</h3>
                    <span className="text-[10px] font-semibold tracking-[0.15em] text-[#8a9385]">{number}</span>
                  </div>
                  <p className="mt-2 text-sm leading-6 text-[#697168]">{description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* PRICING CALCULATOR — bold black / lime interaction panel */}
      <section id="pricing-calculator" className="scroll-mt-20 px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#689d24]">03 / Pricing calculator</div>
              <h2 className="mt-5 max-w-2xl text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl">
                Scale your locations. See your price.
              </h2>
            </div>
            <p className="max-w-sm text-sm leading-7 text-[#697168]">
              Adjust the number of locations to see your annual licensing estimate instantly.
            </p>
          </div>

          <div className="grid overflow-hidden rounded-[2rem] bg-[#101611] text-white shadow-[0_28px_80px_rgba(16,22,17,0.18)] lg:grid-cols-[1fr_0.9fr]">
            <div className="p-7 sm:p-10 lg:p-14">
              <div className="text-[10px] font-bold uppercase tracking-[0.28em] text-white/45">Your restaurant locations</div>
              <div className="mt-8 flex items-end gap-3">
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
                className="mt-10 w-full cursor-pointer accent-[#88d21a]"
              />
              <div className="mt-3 flex justify-between text-[10px] font-semibold uppercase tracking-[0.2em] text-white/35">
                <span>1 location</span><span>20 locations</span>
              </div>
              <div className="mt-12 grid grid-cols-2 gap-4 border-t border-white/10 pt-7">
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
              className="relative flex flex-col justify-between bg-[#88d21a] p-7 text-[#101611] sm:p-10 lg:p-14"
            >
              <div className="absolute right-0 top-0 h-48 w-48 rounded-full border border-black/10" />
              <div className="absolute right-8 top-8 h-32 w-32 rounded-full border border-black/10" />
              <div className="relative">
                <div className="text-[10px] font-bold uppercase tracking-[0.25em] text-black/55">Estimated annual total</div>
                <div className="mt-5 text-6xl font-semibold leading-none tracking-[-0.07em] tabular-nums sm:text-7xl">
                  €{total.toLocaleString("en-US")}
                </div>
                <div className="mt-3 text-sm text-black/60">Per year · Excluding VAT</div>
              </div>
              <div className="relative mt-12">
                <div className="border-t border-black/15 pt-6 text-sm font-semibold">Complete HOXXES platform included</div>
                <ul className="mt-4 grid gap-3 text-sm text-black/75 sm:grid-cols-2">
                  <li>✓ All HOXXES modules included</li>
                  <li>✓ Unlimited computers & users</li>
                  <li>✓ Web POS & Android POS</li>
                  <li>✓ QR & Online Ordering</li>
                  <li>✓ Inventory & Back Office</li>
                  <li>✓ Reporting & HQ Management</li>
                  <li>✓ 30-Day Free Trial</li>
                  {isEnterprise && <li>✓ Priority Technical Support</li>}
                  {isEnterprise && <li>✓ Multi-location tools</li>}
                </ul>
                <Link
                  href="/request-demo"
                  className="mt-8 inline-flex w-full items-center justify-between rounded-full bg-[#101611] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#263326]"
                >
                  Start deployment <span aria-hidden="true">↗</span>
                </Link>
                <p className="mt-3 text-center text-[10px] text-black/50">VAT applies depending on region</p>
              </div>
            </motion.div>
          </div>

          <div className="mt-5 grid grid-cols-2 overflow-hidden rounded-2xl border border-[#d9ddd4] bg-white sm:grid-cols-4">
            {[
              ["1–2", "€499", "per location / year"],
              ["3–5", "€449", "per location / year"],
              ["6–9", "€399", "per location / year"],
              ["10+", "€349", "per location / year"],
            ].map(([range, amount, note], index) => (
              <div key={range} className={`p-5 sm:p-6 ${index !== 3 ? "border-r border-[#e4e7e0]" : ""} ${index === 3 ? "bg-[#f0f7e8]" : ""}`}>
                <div className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#7b8477]">{range} locations</div>
                <div className="mt-2 text-2xl font-semibold tracking-tight">{amount}</div>
                <div className="mt-1 text-[10px] text-[#899186]">{note}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* MODULES */}
      <section className="bg-white py-24 sm:py-28">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-12">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:items-end lg:gap-20">
            <div>
              <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#689d24]">04 / Complete platform ecosystem</div>
              <h2 className="mt-5 max-w-md text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl">
                Every module. One subscription.
              </h2>
            </div>
            <div className="max-w-xl">
              <p className="text-sm leading-7 text-[#697168]">
                Every HOXXES platform module is included in your annual subscription.
                You get the complete ecosystem without separate module subscription fees
                or additional software licensing costs.
              </p>
              <div className="mt-5 inline-flex items-center gap-3 rounded-full bg-[#e5f2d7] px-4 py-2.5 text-xs font-semibold text-[#456d1b]">
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-[#88d21a] text-[#101611]">✓</span>
                All modules included in the subscription price
              </div>
            </div>
          </div>
          <div className="mt-12 grid border-l border-t border-[#dfe3db] sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {modules.map(([short, name]) => (
              <div key={short} className="group border-b border-r border-[#dfe3db] p-7 transition hover:bg-[#f3f7ed] sm:p-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#101611] text-[10px] font-bold tracking-[0.16em] text-[#a9df70] transition group-hover:bg-[#88d21a] group-hover:text-[#101611]">{short}</div>
                <h3 className="mt-8 text-lg font-semibold tracking-tight">{name}</h3>
                <div className="mt-5 text-xs font-semibold text-[#689d24]">Included in license <span aria-hidden="true">↗</span></div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ADDITIONAL SERVICES */}
      <section className="mx-auto max-w-7xl px-5 py-24 sm:px-8 sm:py-28 lg:px-12">
        <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-20">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#689d24]">05 / Additional services</div>
            <h2 className="mt-5 max-w-md text-4xl font-semibold leading-[1.02] tracking-[-0.05em] sm:text-5xl">
              Extra support. When you need it.
            </h2>
            <p className="mt-6 max-w-sm text-sm leading-7 text-[#697168]">
              Your platform license covers the modules. These services are available separately.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <article className="flex flex-col border-t-2 border-[#88d21a] bg-white p-6 sm:p-8">
              <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#689d24]">Monthly service</div>
              <h3 className="mt-5 text-xl font-semibold">Additional Assistance</h3>
              <p className="mt-3 min-h-16 text-sm leading-6 text-[#697168]">Optional 5 hours of monthly operational support and training.</p>
              <div className="mt-7 text-3xl font-semibold tracking-tight">€150 <span className="text-sm font-normal text-[#899186]">/ month</span></div>
              <Link href="/contact-sales" className="mt-7 inline-flex items-center justify-between border-b border-[#cbd1c5] pb-3 text-sm font-semibold transition hover:border-[#88d21a]">
                Activate service <span>↗</span>
              </Link>
            </article>
            <article className="flex flex-col border-t-2 border-[#101611] bg-white p-6 sm:p-8">
              <div className="text-[10px] font-bold uppercase tracking-[0.22em] text-[#697168]">One-time integration</div>
              <h3 className="mt-5 text-xl font-semibold">Bank POS Integration</h3>
              <p className="mt-3 min-h-16 text-sm leading-6 text-[#697168]">Connect your bank POS terminal directly with the HOXXES platform.</p>
              <div className="mt-7 text-lg font-semibold tracking-tight">One-time implementation fee</div>
              <p className="mt-2 text-xs text-[#899186]">Pricing depends on the bank implementation model.</p>
              <Link href="/contact-sales" className="mt-7 inline-flex items-center justify-between border-b border-[#cbd1c5] pb-3 text-sm font-semibold transition hover:border-[#88d21a]">
                Request setup <span>↗</span>
              </Link>
            </article>
          </div>
        </div>
      </section>

      {/* CLOSING BRAND MOMENT */}
      <section className="relative mx-4 mb-4 overflow-hidden rounded-[2rem] bg-[#101611] px-6 py-20 text-white sm:mx-8 sm:px-12 sm:py-28 lg:mx-12">
        <div className="absolute -right-20 -top-32 h-96 w-96 rounded-full border border-white/10" />
        <div className="absolute -right-4 -top-16 h-64 w-64 rounded-full border border-[#88d21a]/25" />
        <div className="absolute bottom-0 right-20 h-48 w-48 rounded-full bg-[#88d21a]/10 blur-[80px]" />
        <div className="relative mx-auto max-w-5xl text-center">
          <div className="text-[10px] font-bold uppercase tracking-[0.3em] text-[#a9d978]">HOXXES / Built for Gastronomy</div>
          <h2 className="mx-auto mt-6 max-w-4xl text-4xl font-semibold leading-[1.02] tracking-[-0.055em] sm:text-6xl">
            Ready for the next stage of your restaurant business?
          </h2>
          <p className="mx-auto mt-6 max-w-2xl text-sm leading-7 text-white/55 sm:text-base">
            Bring your restaurant operations together with a connected technology ecosystem built for gastronomy.
          </p>
          <Link href="/contact-sales" className="mt-9 inline-flex items-center gap-5 rounded-full bg-[#88d21a] px-7 py-4 text-sm font-semibold text-[#101611] transition hover:bg-[#a0ed35]">
            Talk to our team <span aria-hidden="true">↗</span>
          </Link>
        </div>
      </section>
    </main>
  );
}
