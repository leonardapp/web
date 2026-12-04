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
    <div className="relative min-h-screen text-slate-900 overflow-hidden">

      <Header />
      {/* HERO */}
      <section className="text-center px-4 sm:px-6 pt-24 sm:pt-28 lg:pt-32 pb-20">
        
        <div className="text-[10px] sm:text-xs tracking-[0.35em] text-slate-400 uppercase">
  HOXXES pricing
</div>

<h1 className="mt-6 text-3xl sm:text-4xl md:text-5xl lg:text-6xl font-semibold tracking-tight leading-[1.05]">
  One platform for your restaurant.
  <span className="block text-slate-500">
    Built to grow with your business.
  </span>
</h1>

<p className="mt-4 text-sm sm:text-base text-slate-500 max-w-2xl mx-auto">
  Clear, predictable pricing for restaurants of every size. Get the complete HOXXES platform in one annual subscription, with the tools to manage daily operations and scale across locations.
</p>
<div className="mt-12 flex flex-col justify-center gap-3 sm:flex-row">
  
  <Link
    href="#pricing-calculator"
    className="rounded-full border border-[#88d21a] px-6 py-3 text-center text-sm font-medium text-[#26351a] transition hover:bg-[#88d21a] hover:text-[#17210c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2"
  >
    Calculate your price
  </Link>
</div>
</section>
      
      
        {/* PRICING MODELS */}
<section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
  <div className="text-center">

    <div className="text-xs uppercase tracking-[0.35em] text-emerald-600">
Solutions for hospitality
</div>

<h2 className="mt-4 text-3xl sm:text-4xl font-semibold">
One platform. Every part of your operation.
</h2>

<p className="mt-5 text-slate-500 max-w-3xl mx-auto">
From a single restaurant to a growing group, HOXXES brings your ordering, service, kitchen and management operations together.
</p>

  </div>

  <div className="grid lg:grid-cols-3 gap-6 mt-14">

    {/* RESTAURANT */}
    <div className="p-8 rounded-3xl border border-slate-200 bg-white hover:border-emerald-300 hover:shadow-xl transition-all duration-300">
      <div className="text-xs uppercase tracking-[0.25em] text-emerald-600">
        Single Restaurant
      </div>

      <h3 className="mt-4 text-2xl font-semibold">
        Complete Restaurant Management
      </h3>

      <ul className="mt-6 space-y-2 text-sm text-slate-600">
        <li>✓ Web POS & Android POS</li>
        <li>✓ QR & Online Ordering</li>
        <li>✓ Kitchen Display System (KDS) (KDS)</li>
        <li>✓ Self-Service Kiosk</li>
        <li>✓ Dine-in, Takeaway & Delivery</li>
      </ul>
    </div>

    {/* RETAIL */}
    <div className="p-8 rounded-3xl border border-slate-200 bg-white hover:shadow-xl transition">
      <div className="text-xs uppercase tracking-[0.25em] text-emerald-600">
        Multi-Location
      </div>

      <h3 className="mt-4 text-2xl font-semibold">
        Centralized Restaurant Operations
      </h3>

      <ul className="mt-6 space-y-2 text-sm text-slate-600">
        <li>✓ Web POS & Android POS Infrastructure</li>
        <li>✓ Inventory & Stock Control</li>
        <li>✓ Staff & User Management</li>
        <li>✓ Fiscalization Tools</li>
        <li>✓ Performance Reports & Analytics</li>
      </ul>
    </div>

    {/* ENTERPRISE */}
    <div className="p-8 rounded-3xl border border-slate-200 bg-white hover:shadow-xl transition">
      <div className="text-xs uppercase tracking-[0.25em] text-emerald-600">
        Enterprise
      </div>

      <h3 className="mt-4 text-2xl font-semibold">
        Group Management & Control
      </h3>

      <ul className="mt-6 space-y-2 text-sm text-slate-600">
        <li>✓ Centralized HQ Control Center</li>
        <li>✓ Stock Transfers Between Locations</li>
        <li>✓ Consolidated Reporting</li>
        <li>✓ Role-Based User Permissions</li>
        <li>✓ Priority Technical Support</li>
      </ul>
    </div>

  </div>
</section>
{/* INCLUDED WITH EVERY SUBSCRIPTION */}
<section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">

  <div className="text-center">
    <h2 className="text-2xl sm:text-3xl font-semibold">
      Everything your restaurant needs, included.  
    </h2>
    <p className="mt-4 text-slate-500 max-w-2xl mx-auto">
Every subscription includes access to the HOXXES platform and its core restaurant management modules — without separate module subscription fees.
</p>
  </div>

  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mt-12">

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
    p-6
    rounded-2xl
    border
    border-slate-200
    bg-white
    hover:border-emerald-300
    hover:shadow-lg
    transition-all
    duration-300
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
  className="max-w-6xl mx-auto px-4 sm:px-6 pb-12 sm:pb-20"
>

  {/* HEADER */}
<div className="mb-12 text-center">
  <div className="text-xs uppercase tracking-[0.35em] text-emerald-600">
    Restaurant pricing calculator
  </div>

  <h2 className="mt-4 text-3xl font-semibold sm:text-4xl">
    Calculate your annual HOXXES subscription.
  </h2>

  <p className="mx-auto mt-4 max-w-2xl text-slate-500">
    Select how many restaurant locations you operate to see your annual subscription price instantly. The per-location rate decreases as your business grows.
  </p>
</div>

{/* CONTENT */}
<div className="grid grid-cols-1 items-center gap-8 lg:grid-cols-2 lg:gap-12">
  {/* LEFT */}
  <div className="space-y-6">
    <div>
      <div className="text-sm text-slate-500">
        Restaurant locations
      </div>

      <div className="mt-2 text-3xl font-semibold sm:text-4xl">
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
      Move the slider to calculate your annual subscription
    </div>
  </div>

  {/* RIGHT CARD */}
  <motion.div
    key={locations}
    initial={{ opacity: 0, y: 12 }}
    animate={{ opacity: 1, y: 0 }}
    className="rounded-3xl border bg-white p-5 shadow-sm sm:p-8"
  >
    {isEnterprise && (
      <div className="mb-2 text-xs uppercase text-emerald-600">
        Multi-location pricing applied
      </div>
    )}

    <div className="text-xs uppercase tracking-widest text-slate-400">
      Your subscription rate
    </div>
 

      <div className="mt-3 text-3xl sm:text-4xl font-semibold">
        €{price}
        <span className="text-sm text-slate-400">
          {" "} / year / location
        </span>
      </div>
      <div className="mt-2 text-sm text-emerald-600 font-medium">
  Unlimited devices and users
</div>

      <div className="mt-4 text-2xl font-semibold">
        €{total.toLocaleString()}
      </div>

      <div className="text-sm text-slate-500">
        Total annual subscription (excluding VAT)
      </div>

      <ul className="mt-6 space-y-2 text-sm text-slate-600">
  <li>✔ Web POS & Android POS for your team</li>
  <li>✔ QR ordering, online orders & order management</li>
  <li>✔ Inventory, staff & operational management</li>
  <li>✔ Reporting, analytics & HQ management</li>
  <li>✔ 30-day free trial</li>

  {isEnterprise && (
    <>
      <li>✔ Priority Technical Support</li>
      <li>✔ Tools to manage and grow multiple locations</li>
    </>
  )}
</ul>

      <Link
  href="/request-demo"
  className="mt-6 block w-full rounded-full bg-[#88d21a] py-3 text-center font-medium text-[#17210c] shadow-sm transition hover:bg-[#76b915] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2"
>
  Get started with HOXXES
</Link>

<p className="mt-3 text-center text-xs text-slate-400">
  Applicable VAT is calculated according to your region.
</p>

</motion.div>

  </div>

</section>

      {/* TIER GRID */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-14">
  <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 text-center">

    <div className="border rounded-2xl p-5">
      <div className="font-medium">1–2 Locations</div>
      <div className="text-sm text-slate-500">€499 / year</div>
    </div>

    <div className="border rounded-2xl p-5">
      <div className="font-medium">3–5 Locations</div>
      <div className="text-sm text-slate-500">€449 / year</div>
    </div>

    <div className="border rounded-2xl p-5">
      <div className="font-medium">6–9 Locations</div>
      <div className="text-sm text-slate-500">€399 / year</div>
    </div>

    <div className="relative border border-[#88d21a] rounded-2xl p-5">
  <span className="absolute -top-3 right-4 rounded-full bg-[#88d21a] px-3 py-1 text-xs font-semibold text-[#17210c]">
    Lowest rate
  </span>

  <div className="font-medium">10+ Locations</div>
  <div className="text-sm text-slate-500">€349 / year</div>
</div>

  </div>
</section>
      {/* OPTIONAL INFRASTRUCTURE */}
<section className="max-w-6xl mx-auto px-4 sm:px-6 pb-20">

  <div className="text-center">
    <div className="text-xs uppercase tracking-[0.35em] text-emerald-600">
      One connected platform
    </div>

    <h2 className="mt-4 text-3xl font-semibold">
      All your restaurant modules. One subscription.
    </h2>

    <p className="mt-4 text-slate-500 max-w-2xl mx-auto">
      Manage front-of-house, kitchen operations and customer ordering with the HOXXES modules included in your annual subscription. No separate module subscription fees.
    </p>
  </div>

  <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-12 max-w-5xl mx-auto">

  {[
    "Kitchen Display System (KDS)",
    "Order Display System (ODS)",
    "Self-Service Kiosk",
    "Caller ID Integration",
  ].map((item) => (
    <div
      key={item}
      className="rounded-2xl border border-slate-200 p-5 bg-slate-50 min-h-[120px] flex flex-col items-center justify-center text-center"
    >
      <div className="text-sm font-medium">
        {item}
    </div>

    {item === "Payment Terminal Integration" && (
      <div className="mt-2 text-[10px] uppercase tracking-wider text-emerald-600 font-medium">
        Coming Soon
      </div>
    )}
  </div>
))}

  </div>

</section>
      

      {/* ADDITIONAL SERVICES */}
      <section className="max-w-6xl mx-auto px-4 sm:px-6 pb-16">
        <div className="mb-12 text-center">
          <div className="text-xs uppercase tracking-[0.35em] text-emerald-600">
            Optional services
          </div>

          <h2 className="mt-4 text-3xl font-semibold">
            Additional expertise when you need it.
          </h2>

          <p className="mt-4 text-slate-500 max-w-2xl mx-auto">
            Your HOXXES platform modules are included in the annual subscription. The following optional services are available separately.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">

          {/* SUPPORT */}
          <div className="border rounded-3xl p-6 sm:p-8 bg-slate-50 text-center">
            <h3 className="text-lg font-semibold">
              Support & Training
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Add up to 5 hours of dedicated monthly assistance for staff training, operational guidance and platform support.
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
          <div className="border rounded-3xl p-6 sm:p-8 text-center">
            

            <h3 className="mt-3 text-lg font-semibold">
              Bank Terminal Integration
            </h3>

            <p className="text-sm text-slate-500 mt-2">
              Connect compatible bank payment terminals with your HOXXES POS workflow for a smoother checkout experience.
            </p>

            <div className="mt-4 text-sm font-semibold text-slate-800">
              One-time integration fee
            </div>

            <p className="mt-2 text-xs text-slate-400">
              The implementation fee depends on the bank and the required integration.
            </p>

            <Link
  href="/contact-sales"
  className="mt-5 block w-full rounded-full bg-[#88d21a] py-2 text-center font-medium text-[#17210c] transition hover:bg-[#76b915] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2"
>
  Request integration
</Link>
          </div>
          
        </div>
        {/* import button from "react" */}
      </section>
{/* FINAL CTA */}
<section className="py-20 sm:py-28 text-center">

  <h2 className="text-3xl sm:text-4xl font-semibold">
  Ready to bring your restaurant operations together?
</h2>


<p className="mt-4 text-slate-500 max-w-2xl mx-auto">
  Bring orders, payments, kitchen workflows and business insights together on one platform — built for modern restaurants and growing hospitality groups.
</p>

 <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
  

  <Link
    href="/contact-sales"
    className="inline-flex w-auto items-center justify-center rounded-full border border-[#88d21a] px-5 py-2 text-sm font-medium text-[#26351a] transition hover:bg-[#88d21a] hover:text-[#17210c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2"
  >
    Talk to our team
  </Link>
</div>

</section>
    

    </div>
  );
}
