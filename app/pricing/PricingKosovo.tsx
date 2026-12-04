"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";

import Header from "@/components/Header";

/* PRICING LOGIC */
function getPricePerLocation(locations: number) {
  if (locations <= 2) return 499;
  if (locations <= 5) return 449;
  if (locations <= 9) return 399;
  return 349;
}

export default function PricingPage() {
  const [locations, setLocations] = useState(5);

  const price = useMemo(() => getPricePerLocation(locations), [locations]);
  const total = useMemo(() => price * locations, [price, locations]);

  const isEnterprise = locations >= 10;

  return (
    <div className="relative min-h-screen overflow-hidden bg-white text-slate-900">

      <Header />
      {/* HERO */}
      <section className="relative px-4 pb-20 pt-24 text-center sm:px-6 sm:pb-24 sm:pt-32">
        <div className="pointer-events-none absolute left-1/2 top-20 -z-0 h-64 w-[min(90vw,900px)] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(136,210,26,0.09),transparent_68%)]" />
        <div className="relative mx-auto max-w-5xl">
        
        <div className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/80 px-4 py-2 text-[10px] font-semibold uppercase tracking-[0.25em] text-slate-500 shadow-sm sm:text-xs">
  <span className="h-1.5 w-1.5 rounded-full bg-[#88d21a]" />
  Pricing · Built for Gastronomy
</div>

<h1 className="mt-7 text-4xl font-semibold leading-[1.04] tracking-[-0.045em] sm:text-5xl md:text-6xl lg:text-7xl">
  <span className="text-[#111713]">One platform.</span>
  <span className="block text-slate-500">
    Pricing that scales with you.
  </span>
</h1>

<p className="mx-auto mt-6 max-w-2xl text-base leading-7 text-slate-500 sm:text-lg sm:leading-8">
  Transparent pricing for gastronomy businesses — from independent restaurants
  to growing restaurant groups — with the HOXXES platform ecosystem included.
</p>
<div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
  
  <Link
    href="#pricing-calculator"
    className="rounded-full border border-[#88d21a] px-6 py-3 text-center text-sm font-medium text-[#26351a] transition hover:bg-[#88d21a] hover:text-[#17210c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2"
  >
    Calculate Pricing
  </Link>
</div>
<div className="mt-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-xs font-medium text-slate-400">
  <span>One connected ecosystem</span>
  <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:block" />
  <span>For independent restaurants and groups</span>
  <span className="hidden h-1 w-1 rounded-full bg-slate-300 sm:block" />
  <span>Annual licensing</span>
</div>
</div>
</section>
      
      
        {/* PRICING MODELS */}
<section className="mx-auto max-w-6xl px-4 pb-20 sm:px-6">
  <div className="text-center">

    <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6da916]">
Deployment Types
</div>

<h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
Pricing aligned with your operations.
</h2>

<p className="mt-5 text-slate-500 max-w-3xl mx-auto">
Choose the deployment model that best matches your operational requirements.
</p>

  </div>

  <div className="mt-12 grid gap-5 lg:grid-cols-3">

    {/* RESTAURANT */}
    <div className="group rounded-[1.75rem] border border-slate-200 bg-white p-7 shadow-[0_8px_30px_rgba(15,23,42,0.035)] transition duration-300 hover:-translate-y-1 hover:border-[#b8df83] hover:shadow-[0_18px_45px_rgba(15,23,42,0.08)] sm:p-8">
      <div className="text-xs uppercase tracking-[0.25em] text-emerald-600">
        Restaurant
      </div>

      <h3 className="mt-4 text-2xl font-semibold">
        Restaurant Operations
      </h3>

      <ul className="mt-7 space-y-3 border-t border-slate-100 pt-6 text-sm leading-6 text-slate-600">
        <li>✓ POS</li>
        <li>✓ QR Ordering</li>
        <li>✓ Kitchen Display System</li>
        <li>✓ Kiosk Support</li>
        <li>✓ Delivery & Pickup</li>
      </ul>
    </div>

    {/* GROWING RESTAURANTS */}
    <div className="group relative rounded-[1.75rem] border border-[#c9e5a6] bg-[#fbfef7] p-7 shadow-[0_12px_36px_rgba(136,210,26,0.08)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_20px_50px_rgba(136,210,26,0.13)] sm:p-8">
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs font-semibold uppercase tracking-[0.25em] text-[#6da916]">
          Growing Restaurants
        </div>
        <span className="rounded-full border border-[#d7e9c1] bg-white px-3 py-1 text-[10px] font-semibold uppercase tracking-wider text-[#648f2c]">Flexible growth</span>
      </div>

      <h3 className="mt-4 text-2xl font-semibold">
        Connected Restaurant Operations
      </h3>

      <ul className="mt-7 space-y-3 border-t border-slate-100 pt-6 text-sm leading-6 text-slate-600">
        <li>✓ POS & Ordering Channels</li>
        <li>✓ Inventory Management</li>
        <li>✓ Back Office</li>
        <li>✓ Fiscalization Support</li>
        <li>✓ Reporting & Analytics</li>
      </ul>
    </div>

    {/* ENTERPRISE */}
    <div className="group rounded-[1.75rem] border border-[#202820] bg-[#111713] p-7 text-white shadow-[0_14px_40px_rgba(15,23,42,0.16)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_22px_55px_rgba(15,23,42,0.22)] sm:p-8">
      <div className="text-xs font-semibold uppercase tracking-[0.25em] text-[#a8dc69]">
        Enterprise
      </div>

      <h3 className="mt-4 text-2xl font-semibold text-white">
        Restaurant Group Management
      </h3>

      <ul className="mt-7 space-y-3 border-t border-white/15 pt-6 text-sm leading-6 text-slate-300">
        <li>✓ HQ Control Center</li>
        <li>✓ Stock Transfers</li>
        <li>✓ Central Reporting</li>
        <li>✓ User Permissions</li>
        <li>✓ Priority Technical Support</li>
      </ul>
    </div>

  </div>
</section>
{/* INCLUDED WITH EVERY SUBSCRIPTION */}
<section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">

  <div className="text-center">
    <h2 className="text-3xl font-semibold tracking-tight sm:text-4xl">
      Everything included from day one.  
    </h2>
    <p className="mt-4 text-slate-500 max-w-2xl mx-auto">
Core platform capabilities are included with every subscription.
</p>
  </div>

  <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">

    {[
  "Cloud Platform",
  "Real-Time Synchronization",
  "Automatic Updates",
  "Fiscalization Support",
  "Technical Support",
  "Advanced Reporting",
  "User Permissions",
].map((item) => (
      <div
  key={item}
  className="
    rounded-2xl
    border
    border-slate-200
    bg-white
    p-6
    shadow-[0_5px_20px_rgba(15,23,42,0.025)]
    transition-all
    duration-300
    hover:-translate-y-0.5
    hover:border-[#b8df83]
    hover:shadow-[0_12px_28px_rgba(15,23,42,0.06)]
    flex
    items-center
    justify-center
    text-center
    min-h-[88px]
    font-medium
  "
>
  ✓ {item}
</div>
    ))}

  </div>

</section>


      {/* CALCULATOR SECTION */}
<section
  id="pricing-calculator"
  className="mx-auto max-w-6xl scroll-mt-24 px-4 pb-24 sm:px-6"
>

  {/* HEADER */}
<div className="mb-12 text-center">
  <div className="text-[11px] font-semibold uppercase tracking-[0.28em] text-[#6da916]">
    Pricing Calculator
  </div>

  <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
    Estimate your infrastructure licensing cost.
  </h2>

  <p className="mx-auto mt-4 max-w-2xl text-slate-500">
    Adjust the number of locations and instantly calculate your annual
    licensing cost.
  </p>
</div>

{/* CONTENT */}
<div className="grid grid-cols-1 items-stretch gap-5 rounded-[2rem] border border-slate-200 bg-slate-50/70 p-4 sm:p-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-8 lg:p-8">
  {/* LEFT */}
  <div className="flex flex-col justify-center space-y-7 rounded-3xl bg-white p-6 sm:p-8">
    <div>
      <div className="text-sm text-slate-500">
        Number of locations
      </div>

      <div className="mt-3 text-5xl font-semibold tracking-tight tabular-nums sm:text-6xl">
        {locations}
      </div>
    </div>

    <input
      type="range"
      min="1"
      max="20"
      value={locations}
      onChange={(e) => setLocations(Number(e.target.value))}
      className="w-full accent-[#88d21a]"
    />

    <div className="text-xs text-slate-400">
      Drag to simulate your annual pricing instantly
    </div>
  </div>

  {/* RIGHT CARD */}
  <motion.div
    key={locations}
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    className="rounded-3xl border border-[#202820] bg-[#111713] p-6 text-white shadow-[0_18px_50px_rgba(15,23,42,0.18)] sm:p-8"
  >
    {isEnterprise && (
      <div className="mb-2 text-xs font-semibold uppercase tracking-wider text-[#a8dc69]">
        Enterprise Volume Pricing Active
      </div>
    )}

    <div className="text-xs font-semibold uppercase tracking-widest text-slate-400">
      Pricing Tier
    </div>
 

      <div className="mt-3 text-4xl font-semibold tracking-tight tabular-nums sm:text-5xl">
        €{price}
        <span className="text-sm font-normal text-slate-400">
          {" "} / year / location
        </span>
      </div>
      <div className="mt-2 text-sm font-medium text-[#a8dc69]">
  Unlimited computers & users
</div>

      <div className="mt-6 text-4xl font-semibold tracking-tight tabular-nums text-[#a8dc69]">
        €{total.toLocaleString()}
      </div>

      <div className="text-sm text-slate-400">
        Total yearly cost (excl. VAT)
      </div>

      <ul className="mt-6 space-y-2 text-sm text-slate-300">
  <li>✔ Web POS & Android POS</li>
  <li>✔ QR Ordering & Online Ordering</li>
  <li>✔ Inventory & Back Office</li>
  <li>✔ Reporting & HQ Management</li>
  <li>✔ 30-Day Free Trial</li>

  {isEnterprise && (
    <>
      <li>✔ Priority Technical Support</li>
      <li>✔ Multi-location scaling tools</li>
    </>
  )}
</ul>

      <Link
  href="/request-demo"
  className="mt-6 block w-full rounded-full bg-[#88d21a] py-3 text-center font-semibold text-[#111713] shadow-sm transition hover:bg-[#9be52c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2 focus-visible:ring-offset-[#111713]"
>
  Start Deployment
</Link>

<p className="mt-3 text-center text-xs text-slate-500">
  VAT applies depending on region
</p>

</motion.div>

  </div>

</section>

      {/* TIER GRID */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
  <div className="grid grid-cols-2 gap-3 text-center lg:grid-cols-4 lg:gap-4">

    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_5px_20px_rgba(15,23,42,0.025)]">
      <div className="font-medium">1–2 Locations</div>
      <div className="text-sm text-slate-500">€499 / year</div>
    </div>

    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_5px_20px_rgba(15,23,42,0.025)]">
      <div className="font-medium">3–5 Locations</div>
      <div className="text-sm text-slate-500">€449 / year</div>
    </div>

    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-[0_5px_20px_rgba(15,23,42,0.025)]">
      <div className="font-medium">6–9 Locations</div>
      <div className="text-sm text-slate-500">€399 / year</div>
    </div>

    <div className="relative rounded-2xl border border-[#b8df83] bg-[#fbfef7] p-5 shadow-[0_8px_28px_rgba(136,210,26,0.09)]">
  <span className="absolute -top-3 right-4 rounded-full bg-[#88d21a] px-3 py-1 text-xs font-semibold text-[#17210c]">
    Best Price
  </span>

  <div className="font-medium">10+ Locations</div>
  <div className="text-sm text-slate-500">€349 / year</div>
</div>

  </div>
</section>
      {/* OPTIONAL INFRASTRUCTURE */}
<section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">

  <div className="text-center">
    <div className="text-xs uppercase tracking-[0.35em] text-emerald-600">
      Included platform modules
    </div>

    <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
      The modules you need are included.
    </h2>

    <p className="mt-4 text-slate-500 max-w-2xl mx-auto">
      The HOXXES modules shown below are included in your annual platform
      license — no separate module subscription fees.
    </p>
  </div>

  <div className="mx-auto mt-12 grid max-w-5xl grid-cols-2 gap-3 md:grid-cols-4 md:gap-4">

  {[
    "Kitchen Display System",
    "Order Display System",
    "Self-Service Kiosk",
    "Caller ID",
  ].map((item) => (
    <div
      key={item}
      className="flex min-h-[130px] flex-col items-center justify-center rounded-2xl border border-slate-200 bg-white p-5 text-center shadow-[0_5px_20px_rgba(15,23,42,0.025)] transition duration-300 hover:-translate-y-1 hover:border-[#b8df83] hover:shadow-lg"
    >
      <div className="text-sm font-medium">
        {item}
    </div>
  </div>
))}

  </div>

</section>
      

      {/* ADDITIONAL SERVICES */}
      <section className="mx-auto max-w-6xl px-4 pb-24 sm:px-6">
        <div className="mb-12 text-center">
          <div className="text-xs uppercase tracking-[0.35em] text-emerald-600">
            Additional services
          </div>

          <h2 className="mt-4 text-3xl font-semibold tracking-tight sm:text-4xl">
            Extra support when you need it.
          </h2>

          <p className="mt-4 text-slate-500 max-w-2xl mx-auto">
            The platform modules are included in your license. Only the
            additional services below are charged separately.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">

          {/* SUPPORT */}
          <div className="rounded-[1.75rem] border border-slate-200 bg-slate-50/70 p-7 text-center sm:p-9">
            <h3 className="text-lg font-semibold">
              Additional Assistance
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Optional 5 hours of monthly operational support and training.
            </p>

            <div className="mt-4 text-xl font-semibold">
  €150 / month
</div>

            <Link
  href="/contact-sales"
  className="mt-5 block w-full rounded-full bg-[#88d21a] py-2 text-center font-medium text-[#17210c] transition hover:bg-[#76b915] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2"
>
  Activate
</Link>
          </div>

          {/* BANK POS INTEGRATION */}
          <div className="rounded-[1.75rem] border border-slate-200 bg-white p-7 text-center shadow-[0_8px_30px_rgba(15,23,42,0.035)] sm:p-9">
            

            <h3 className="mt-3 text-lg font-semibold">
              Bank POS Integration
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Connect your bank POS terminal directly with the HOXXES platform.
            </p>

            <div className="mt-4 text-sm font-semibold text-slate-800">
              One-time implementation fee
            </div>

            <p className="mt-2 text-xs text-slate-400">
              Pricing depends on the bank implementation model.
            </p>

            <Link
  href="/contact-sales"
  className="mt-5 block w-full rounded-full bg-[#88d21a] py-2 text-center font-medium text-[#17210c] transition hover:bg-[#76b915] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2"
>
  Request Setup
</Link>
          </div>
          
        </div>
        {/* import button from "react" */}
      </section>
{/* FINAL CTA */}
<section className="mx-4 mb-8 rounded-[2rem] border border-slate-200 bg-slate-50/70 px-5 py-20 text-center sm:mx-6 sm:mb-12 sm:py-24">

  <h2 className="text-3xl font-semibold tracking-tight sm:text-5xl">
  Ready to scale with HOXXES?
</h2>


<p className="mt-4 text-slate-500 max-w-2xl mx-auto">
  Bring your restaurant operations together with a connected
  technology ecosystem built for gastronomy.
</p>

 <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
  

  <Link
    href="/contact-sales"
    className="inline-flex w-auto items-center justify-center rounded-full border border-[#88d21a] px-5 py-2 text-sm font-medium text-[#26351a] transition hover:bg-[#88d21a] hover:text-[#17210c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2"
  >
    Contact Sales
  </Link>
</div>

</section>
    

    </div>
  );
}
