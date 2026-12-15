
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import { FaInstagram, FaFacebookF } from "react-icons/fa";

const principles = [
  {
    title: "Gastronomy First",
    desc: "Every product decision starts with the real needs, pace and challenges of food service businesses.",
  },
  {
    title: "Connected Operations",
    desc: "Ordering, payments, kitchen workflows and business management work together in one ecosystem.",
  },
  {
    title: "Built to Grow",
    desc: "Flexible technology designed to support independent venues, growing teams and multi-location restaurant groups.",
  },
];

const platformAreas = [
  {
    number: "01",
    title: "Ordering & POS",
    desc: "Windows POS, Android POS, Mobile Ordering, Self-Service Kiosk, QR Ordering and Online Ordering.",
  },
  {
    number: "02",
    title: "Kitchen & Order Flow",
    desc: "Kitchen Display System, Order Display System and connected kitchen workflows that keep orders moving.",
  },
  {
    number: "03",
    title: "Business Management",
    desc: "Inventory, Back Office, reporting and the tools teams need to manage daily restaurant operations.",
  },
  {
    number: "04",
    title: "HQ & Multi-Location",
    desc: "Centralized oversight for restaurant groups managing menus, products, teams and operations across locations.",
  },
];

const gastronomySegments = [
  {
    title: "Restaurants & Dining",
    desc: "Connected ordering, POS and kitchen operations for full-service restaurants and dining venues.",
  },
  {
    title: "Cafés & Coffee Shops",
    desc: "Fast order taking, counter service and smooth workflows for cafés and coffee businesses.",
  },
  {
    title: "Fast Food & QSR",
    desc: "Self-service kiosks, mobile ordering and efficient kitchen workflows for quick-service operations.",
  },
  {
    title: "Bakeries & Patisseries",
    desc: "Flexible sales and product management for bakeries, pastry shops and takeaway counters.",
  },
  {
    title: "Hotel Restaurants & Bars",
    desc: "Connected food-service operations for hotel restaurants, bars and hospitality venues.",
  },
  {
    title: "Restaurant Groups",
    desc: "Centralized management for brands and restaurant groups operating across multiple locations.",
  },
];
function AboutFooter() {
  return (
    <footer className="relative border-t border-slate-200 bg-white overflow-hidden">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute -bottom-40 left-1/2 -translate-x-1/2 h-[400px] w-[900px] bg-emerald-400/10 blur-[120px]" />
      </div>

      <div className="relative mx-auto max-w-7xl px-6 py-10 sm:px-8 sm:py-16 lg:px-10">

        {/* TOP */}
        <div className="grid grid-cols-2 gap-8 md:grid-cols-[1.25fr_1fr_1fr] md:gap-12">

          {/* BRAND */}
          <div className="col-span-2 md:col-span-1">
            <h3 className="text-xl font-semibold tracking-tight text-slate-900">
              Hoxxes
            </h3>

            <p className="mt-3 max-w-xs text-sm leading-6 text-slate-500">
              One ecosystem, built exclusively for gastronomy.
            </p>

            <div className="mt-6 flex items-center gap-3">
              <div className="h-2.5 w-2.5 animate-pulse rounded-full bg-emerald-500" />
              <span className="text-xs text-slate-400">
                Platform Status: Operational
              </span>
            </div>

            <div className="mt-5 hidden items-center gap-5 md:flex">
              <a
                href="https://www.instagram.com/hoxxes_innovation/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="text-emerald-600 transition-all duration-200 hover:scale-110 hover:text-emerald-500"
              >
                <FaInstagram size={20} />
              </a>

              <a
                href="https://www.facebook.com/profile.php?id=61569182421739"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Facebook"
                className="text-emerald-600 transition-all duration-200 hover:scale-110 hover:text-emerald-500"
              >
                <FaFacebookF size={20} />
              </a>
            </div>
          </div>

          {/* COMPANY */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-900">
              Company
            </h4>

            <div className="mt-5 flex flex-col gap-3 text-sm">
              <Link href="/about-us" className="text-slate-500 transition-colors hover:text-slate-900">About Us</Link>
              <Link href="/support" className="text-slate-500 transition-colors hover:text-slate-900">Support</Link>
              <Link href="/contact-sales" className="text-slate-500 transition-colors hover:text-slate-900">Contact Sales</Link>
              <Link href="/download" className="text-slate-500 transition-colors hover:text-slate-900">Downloads</Link>
            </div>
          </div>

          {/* PRODUCTS */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-900">
              Products
            </h4>

            <div className="mt-5 flex flex-col gap-3 text-sm">
              <Link href="/software" className="text-slate-500 transition-colors hover:text-slate-900">Software</Link>
              <Link href="/hardware" className="text-slate-500 transition-colors hover:text-slate-900">Hardware</Link>
              <Link href="/pricing" className="text-slate-500 transition-colors hover:text-slate-900">Pricing</Link>
              <Link href="/request-demo" className="text-slate-500 transition-colors hover:text-slate-900">Request Demo</Link>
            </div>
          </div>
        </div>

        {/* BOTTOM */}
        <div className="mt-4 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-6 md:mt-10 md:flex-row md:items-start">
          <p className="order-2 text-xs text-slate-400 sm:text-sm md:order-1">
            © {new Date().getFullYear()} Hoxxes. All rights reserved.
          </p>

          <div className="order-1 flex w-full flex-wrap items-start justify-start gap-x-5 gap-y-2 text-xs font-medium sm:text-sm md:order-2 md:w-auto md:gap-10">
            <Link href="/legal/privacy-policy" className="text-slate-400 transition-colors hover:text-slate-900">Privacy Policy</Link>
            <Link href="/legal/terms-of-service" className="text-slate-400 transition-colors hover:text-slate-900">Terms of Service</Link>
            <Link href="/legal/cookie-policy" className="text-slate-400 transition-colors hover:text-slate-900">Cookie Policy</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default function AboutPage() {
  return (
    <div className="relative min-h-screen overflow-hidden bg-[#f8faf6] text-slate-900">

      {/* FULL PAGE OAK BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
      >
        {/* Oak photograph */}
        <div
  className="absolute inset-0 bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage:
      "url('https://hoxxes.app/images/about-oak.jpg')",
    opacity: 0.22,
  }}
/>

        {/* Soft white overlay */}
        <div className="absolute inset-0 bg-white/55" />

        {/* Green ecosystem atmosphere */}
        <div className="absolute inset-0 bg-gradient-to-b from-[#f8faf6]/35 via-transparent to-[#f8faf6]/65" />
      </div>

      {/* PAGE CONTENT */}
      <div className="relative z-10">

        <Header />

        {/* HERO */}
        <section className="mx-auto max-w-5xl px-6 pb-20 pt-24 text-center sm:pt-28 lg:pt-32">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, ease: "easeOut" }}
          >
            <div className="text-[10px] sm:text-xs tracking-[0.35em] text-slate-400 uppercase">
              About · Gastronomy Technology
            </div>

            <h1 className="mx-auto mt-6 max-w-4xl text-3xl font-semibold leading-tight tracking-tight text-slate-900 sm:text-4xl md:text-6xl">
              Where Gastronomy
              <span className="block text-slate-500">
                Meets Innovation.
              </span>
            </h1>

            <p className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-slate-500 sm:text-lg md:text-xl">
              Technology platform built exclusively for the
              gastronomy industry. We bring software, hardware and digital
              solutions together in one connected ecosystem — helping
              restaurants streamline operations, connect every part of
              their business and deliver exceptional guest experiences.
            </p>

            <p className="mt-7 text-xs font-semibold uppercase tracking-[0.25em] text-[#719f27] sm:text-sm">
              One Industry. One Focus. Endless Possibilities.
            </p>

            <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/software"
                className="rounded-full border border-[#88d21a] bg-[#88d21a] px-7 py-3 text-center text-sm font-semibold text-[#17210c] transition duration-300 hover:bg-[#a1e63b] hover:border-[#a1e63b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2"
              >
                Explore Platform
              </Link>

              <Link
                href="/hardware"
                className="rounded-full border border-[#88d21a] px-7 py-3 text-center text-sm font-medium text-[#26351a] transition duration-300 hover:bg-[#88d21a] hover:text-[#17210c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2"
              >
                Hardware Shop
              </Link>
            </div>
          </motion.div>
        </section>

        {/* OUR COMMITMENT */}
        <section className="max-w-6xl mx-auto px-6 pb-10">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="relative overflow-hidden rounded-[32px] border border-[#88d21a]/20 bg-[#10190d]/95 px-7 py-12 text-center shadow-[0_24px_80px_rgba(16,25,13,0.12)] sm:px-12 sm:py-14"
          >
            <motion.div
              aria-hidden="true"
              className="absolute -right-20 -top-24 h-72 w-72 rounded-full bg-[#88d21a]/15 blur-[90px]"
              animate={{ scale: [1, 1.25, 1], opacity: [0.35, 0.65, 0.35] }}
              transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
            />

            <div className="relative mx-auto flex max-w-4xl flex-col items-center gap-8 sm:flex-row sm:text-left">
              <div className="relative h-36 w-36 shrink-0">
                <svg viewBox="0 0 120 120" className="h-full w-full -rotate-90">
                  <circle
                    cx="60"
                    cy="60"
                    r="49"
                    fill="none"
                    stroke="rgba(255,255,255,0.12)"
                    strokeWidth="5"
                  />
                  <motion.circle
                    cx="60"
                    cy="60"
                    r="49"
                    fill="none"
                    stroke="#88d21a"
                    strokeWidth="5"
                    strokeLinecap="round"
                    strokeDasharray="308"
                    initial={{ strokeDashoffset: 308 }}
                    whileInView={{ strokeDashoffset: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 1.8, ease: "easeOut", delay: 0.2 }}
                  />
                </svg>

                <div className="absolute inset-0 flex flex-col items-center justify-center">
                  <span className="text-4xl font-semibold tracking-tight text-white">
                    100%
                  </span>
                  <span className="mt-1 text-[9px] uppercase tracking-[0.2em] text-[#a8c88b]">
                    Dedicated
                  </span>
                </div>
              </div>

              <div className="relative">
                <div className="text-xs font-semibold uppercase tracking-[0.3em] text-[#a8db6b]">
                  Our Commitment
                </div>

                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-white sm:text-4xl">
                  100% focused on gastronomy.
                </h2>

                <p className="mt-4 max-w-2xl leading-relaxed text-slate-300">
                  Our investment, expertise and strategic focus are dedicated entirely to gastronomy.
                  The HOXXES ecosystem brings together solutions shaped around the people, processes and challenges of food-service businesses.
                </p>
              </div>
            </div>
          </motion.div>
        </section>

        {/* OUR STORY */}
        <section className="max-w-6xl mx-auto px-6 py-24 sm:py-32">
          <div className="text-center">
            <div className="text-xs uppercase tracking-[0.35em] text-emerald-600">
              Our Story
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
              Technology Built Around Gastronomy.
            </h2>

            <p className="mt-5 text-slate-500 max-w-2xl mx-auto leading-relaxed">
              Our journey is driven by one clear commitment: bringing together technology solutions that solve real challenges across the gastronomy
              industry.
            </p>
          </div>

          <div className="mt-16 grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

            {/* LEFT CARD */}
            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6 }}
              className="relative p-8 sm:p-10 rounded-[32px] border border-slate-200/80 bg-white/75 backdrop-blur-sm shadow-sm overflow-hidden"
            >
              <div className="absolute inset-0 bg-emerald-100/30 blur-3xl opacity-60" />

              <div className="relative text-center">
                <div className="text-xs uppercase tracking-[0.25em] text-emerald-600">
                  HOXXES Vision
                </div>

                <h3 className="mt-4 text-3xl sm:text-4xl font-semibold leading-tight">
                  One industry.
                  <br />
                  One dedicated ecosystem.
                </h3>

                <div className="mt-6 flex justify-center">
                  <div className="w-14 h-[2px] bg-emerald-500 rounded-full" />
                </div>

                <p className="mt-6 text-slate-600 leading-8">
                  We believe gastronomy deserves technology built specifically
                  for its pace, complexity and service standards. Our vision is
                  to connect every essential part of restaurant operations in
                  one integrated ecosystem.
                </p>
              </div>
            </motion.div>

            {/* RIGHT TEXT */}
            <div className="text-left">
              <p className="text-lg text-slate-600 leading-9">
                Founded in 2024, HOXXES was established with a clear purpose:
                to bring together an integrated ecosystem built for the gastronomy industry.
              </p>

              <p className="mt-8 text-lg text-slate-600 leading-9">
                We have dedicated our focus and resources to this
                one industry. The HOXXES ecosystem — from POS and ordering
                channels to kitchen systems and centralized management — brings
                together solutions designed around food-service operations.
              </p>

              <p className="mt-8 text-lg text-slate-600 leading-9">
                HOXXES is not designed as a generic solution for every type of business.
                We focus exclusively on gastronomy, bringing the technology
                restaurants need into one connected platform.
              </p>

              <div className="mt-10 grid grid-cols-2 gap-5 border-t border-slate-200 pt-8">
                <div>
                  <div className="text-2xl font-semibold text-slate-900">
                    2024
                  </div>
                  <div className="mt-1 text-sm text-slate-500">
                    Founded
                  </div>
                </div>

                <div>
                  <div className="text-2xl font-semibold text-slate-900">
                    One Platform
                  </div>
                  <div className="mt-1 text-sm text-slate-500">
                    Dedicated to gastronomy
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* GASTRONOMY SEGMENTS */}
        <section className="max-w-6xl mx-auto px-6 py-20 sm:py-24">
          <div className="text-center">
            <div className="text-xs uppercase tracking-[0.35em] text-emerald-600">
              One Industry. Complete Focus.
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
              Built for every kind of food-service business.
            </h2>

            <p className="mt-5 text-slate-500 max-w-2xl mx-auto">
              From independent venues to growing restaurant groups, HOXXES is
              designed around the way gastronomy businesses operate.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {gastronomySegments.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative overflow-hidden p-8 border border-slate-200/80 rounded-3xl bg-white/75 backdrop-blur-sm shadow-[0_8px_30px_rgba(15,23,42,0.035)] hover:border-[#88d21a]/50 hover:shadow-[0_20px_55px_rgba(15,23,42,0.10)] transition-all duration-500"
              >
                <div className="mb-5 h-1 w-10 rounded-full bg-[#88d21a] transition-all duration-500 group-hover:w-16" />

                <div className="text-xs font-semibold tracking-widest text-emerald-600">
                  0{i + 1}
                </div>

                <h3 className="mt-4 text-lg font-semibold">
                  {item.title}
                </h3>

                <p className="mt-3 text-slate-500 leading-7">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* CONNECTED ECOSYSTEM */}
        <section className="relative overflow-hidden bg-[#f7faf4]/75 backdrop-blur-[2px] py-20 sm:py-24">
          <div className="pointer-events-none absolute left-1/2 top-0 h-72 w-[min(90%,900px)] -translate-x-1/2 rounded-full bg-[#88d21a]/10 blur-[100px]" />

          <div className="relative mx-auto max-w-6xl px-6">
            <div className="text-center">
              <div className="text-xs uppercase tracking-[0.35em] text-emerald-600">
                The HOXXES Ecosystem
              </div>

              <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
                Every part of your restaurant. Connected.
              </h2>

              <p className="mt-5 text-slate-500 max-w-2xl mx-auto leading-relaxed">
                From the moment a guest places an order to the work happening
                behind the scenes, HOXXES connects the essential workflows
                of gastronomy in one platform.
              </p>
            </div>

            <div className="mt-12 grid gap-4 md:grid-cols-4">
              {[
                {
                  step: "01",
                  title: "Guest Ordering",
                  detail: "QR, Online, Mobile Ordering and Self-Service Kiosk",
                },
                {
                  step: "02",
                  title: "Point of Sale",
                  detail: "Windows POS and Android POS",
                },
                {
                  step: "03",
                  title: "Kitchen Operations",
                  detail: "KDS, ODS and kitchen order workflows",
                },
                {
                  step: "04",
                  title: "Business Control",
                  detail: "Inventory, Back Office and HQ Management",
                },
              ].map((item, index) => (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.45, delay: index * 0.08 }}
                  className="relative overflow-hidden rounded-2xl border border-slate-200/80 bg-white/80 backdrop-blur-sm p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition-all duration-300 hover:-translate-y-1 hover:border-[#88d21a]/50 hover:shadow-[0_18px_45px_rgba(15,23,42,0.09)]"
                >
                  <div className="text-xs font-semibold tracking-widest text-emerald-600">
                    {item.step}
                  </div>

                  <h3 className="mt-5 text-lg font-semibold text-slate-900">
                    {item.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-slate-500">
                    {item.detail}
                  </p>

                  {index < 3 && (
                    <div className="hidden md:block absolute top-1/2 -right-3 z-10 h-6 w-6 -translate-y-1/2 rounded-full border border-[#88d21a]/40 bg-white text-center text-sm leading-6 text-emerald-700">
                      →
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>

        {/* CORE PRINCIPLES */}
        <section className="max-w-6xl mx-auto px-6 py-24 sm:py-32">
          <div className="text-center mb-12">
            <div className="text-xs uppercase tracking-[0.35em] text-emerald-600">
              What Drives Us
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
              Core Principles
            </h2>

            <p className="mt-5 text-slate-500 max-w-2xl mx-auto">
              The principles behind our commitment to providing an ecosystem dedicated exclusively to gastronomy.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6">
            {principles.map((item, i) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 14 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -6 }}
                className="group relative overflow-hidden p-7 border border-slate-200/80 rounded-2xl bg-white/75 backdrop-blur-sm shadow-sm transition-all duration-500 hover:-translate-y-2 hover:border-[#88d21a]/50 hover:shadow-[0_20px_50px_rgba(15,23,42,0.09)]"
              >
                <div className="text-xs font-semibold tracking-widest text-emerald-600">
                  0{i + 1}
                </div>

                <div className="font-semibold text-lg mt-4">
                  {item.title}
                </div>

                <p className="text-sm text-slate-500 mt-3 leading-7">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* PLATFORM OVERVIEW */}
        <section className="max-w-6xl mx-auto px-6 py-24 sm:py-32">
          <div className="text-center mb-12">
            <div className="text-xs uppercase tracking-[0.35em] text-emerald-600">
              Platform Overview
            </div>

            <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
              One Platform. Every Gastronomy Operation.
            </h2>

            <p className="mt-5 text-slate-500 max-w-3xl mx-auto leading-relaxed">
              One connected ecosystem for the complete restaurant journey —
              from the first order to kitchen execution and business oversight.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-5 mt-12">
            {platformAreas.map((item, i) => (
              <motion.div
                key={item.number}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                whileHover={{ y: -5 }}
                className="group relative min-h-[220px] flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white/75 backdrop-blur-sm p-6 shadow-[0_8px_30px_rgba(15,23,42,0.04)] transition-all duration-500 hover:-translate-y-2 hover:border-[#88d21a]/50 hover:shadow-[0_22px_55px_rgba(15,23,42,0.10)]"
              >
                <div className="text-sm font-semibold text-emerald-600">
                  {item.number}
                </div>

                <h3 className="mt-6 font-semibold text-lg">
                  {item.title}
                </h3>

                <p className="mt-3 text-sm text-slate-500 leading-7">
                  {item.desc}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="mt-10 text-center">
            <Link
              href="/software"
              className="inline-flex items-center justify-center rounded-full border border-[#88d21a] px-6 py-3 text-sm font-medium text-[#26351a] transition hover:bg-[#88d21a] hover:text-[#17210c]"
            >
              Explore the HOXXES Platform
            </Link>
          </div>
        </section>

        {/* OUR VISION */}
        <section className="max-w-5xl mx-auto px-6 py-16 sm:py-20 text-center">
          <div className="text-xs uppercase tracking-[0.35em] text-emerald-600">
            Our Vision
          </div>

          <h2 className="mt-4 text-3xl sm:text-4xl font-semibold tracking-tight">
            Advancing gastronomy through technology.
          </h2>

          <p className="mt-5 mx-auto max-w-2xl leading-relaxed text-slate-500">
            We aim to make restaurant operations more connected, more efficient
            and easier to manage by continuously advancing solutions for the industry we are dedicated to serving.
          </p>
        </section>

        {/* CTA */}
        <section className="relative isolate overflow-hidden bg-[#0b1209] py-24 text-center text-white sm:py-32">
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(136,210,26,0.18),transparent_62%)]" />

          <motion.div
            aria-hidden="true"
            className="absolute -left-24 top-1/2 h-80 w-80 -translate-y-1/2 rounded-full bg-[#88d21a]/10 blur-[100px]"
            animate={{ x: [0, 70, 0], opacity: [0.3, 0.65, 0.3] }}
            transition={{ duration: 10, repeat: Infinity, ease: "easeInOut" }}
          />

          <div className="absolute bottom-0 left-0 h-px w-full bg-gradient-to-r from-transparent via-[#88d21a]/60 to-transparent" />

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative mx-auto max-w-3xl px-6"
          >
            <div className="text-xs uppercase tracking-[0.35em] text-[#88d21a]">
              Let's Connect
            </div>

            <h2 className="mt-5 text-3xl md:text-4xl font-semibold tracking-tight">
              Ready to move your gastronomy business forward?
            </h2>

            <p className="mt-4 text-slate-300 leading-relaxed">
              Discover a technology ecosystem built exclusively for the
              gastronomy industry.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href="/contact-sales"
                className="rounded-full bg-[#88d21a] px-6 py-3 text-center font-medium text-[#17210c] transition hover:scale-105 hover:bg-[#76b915] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2"
              >
                Contact Sales
              </Link>
            </div>
          </motion.div>
                </section>

        {/* LOCAL ABOUT US FOOTER */}
        <AboutFooter />

      </div>
    </div>
  );
}
