
"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";

const devices = [
  {
    id: "kiosk",
    number: "01",
    category: "SELF-SERVICE KIOSKS",
    name: "Kiosk Slim",
    subtitle: "32-inch Android Self-Service Kiosk",
    description:
      "Give guests the freedom to browse, customize and place orders through a seamless self-service experience.",
    image: "https://hoxxes.app/images/kiosk1.png",
    href: "/devices?category=Kiosks#products",
    availability: "In stock",
    available: true,
  },
  {
    id: "dual-pos",
    number: "02",
    category: "POS SYSTEMS",
    name: "Dual POS Terminal",
    subtitle: "15.6-inch + 11.6-inch Android Dual-Screen POS",
    description:
      "A professional dual-screen POS system connecting your team and customers through one integrated experience.",
    image: "https://hoxxes.app/images/POS.png",
    href: "/devices?category=POS%20Systems#products",
    availability: "Currently unavailable · Up to 2 Months",
    available: false,
  },
  {
    id: "pos",
    number: "03",
    category: "POS SYSTEMS",
    name: "POS Terminal",
    subtitle: "15.6-inch Android Single-Screen POS",
    description:
      "A compact and professional Android POS terminal designed for efficient restaurant operations.",
    image: "https://hoxxes.app/images/pos-single1.png",
    href: "/devices?category=POS%20Systems#products",
    availability: "Currently unavailable · Up to 2 Months",
    available: false,
  },
  {
    id: "kds",
    number: "04",
    category: "KITCHEN & DISPLAY",
    name: "Kitchen Display System",
    subtitle: "21.5-inch Android Kitchen Display",
    description:
      "Bring orders directly to your kitchen team with a clear digital display built for professional kitchen workflows.",
    image: "https://hoxxes.app/images/kds-allnet.png",
    href: "/devices?category=Kitchen%20%26%20Display#products",
    availability: "Currently unavailable · Up to 2 Months",
    available: false,
  },
];

const transition = {
  duration: 0.55,
  ease: [0.22, 1, 0.36, 1],
};

export default function DevicesSection() {
  const [active, setActive] = useState(0);
  const reduceMotion = useReducedMotion();

  const activeDevice = devices[active];

  const animation = reduceMotion
    ? { duration: 0 }
    : transition;

  return (
    <section
      id="devices"
      aria-labelledby="devices-title"
      className="relative isolate overflow-hidden bg-[#f8faf6] py-12 sm:py-24 lg:py-32"
    >
      {/* BACKGROUND */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-0 -z-10 h-[450px] w-[450px] rounded-full bg-[#88d21a]/[0.07] blur-[110px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-40 bottom-0 -z-10 h-[400px] w-[400px] rounded-full bg-[#88d21a]/[0.05] blur-[100px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* SECTION HEADER */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 22 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={animation}
          className="mb-7 grid gap-3 sm:mb-14 sm:gap-6 lg:grid-cols-[1.2fr_0.8fr] lg:items-end"
        >
          <div className="text-center lg:text-left">
            <p className="mb-3 text-[9px] font-bold uppercase tracking-[0.3em] text-[#52820f] sm:mb-4 sm:text-xs">
              HOXXES Devices
            </p>

            <h2
              id="devices-title"
              className="max-w-3xl text-[2.15rem] font-semibold leading-[1.04] tracking-tight text-[#17210c] sm:text-5xl lg:text-5xl"
            >
              Technology beyond
              <span className="block text-[#88b82b]">
                software.
              </span>
            </h2>
          </div>

          <p className="max-w-md text-xs leading-6 text-slate-500 sm:text-base sm:leading-7">
            Professional devices designed to work seamlessly with
            HOXXES — connecting every part of your restaurant,
            from the guest to the kitchen.
          </p>
        </motion.div>

        {/* FEATURED PRODUCT */}
        <motion.div
          initial={reduceMotion ? false : { opacity: 0, y: 25 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ ...animation, delay: 0.08 }}
          className="relative overflow-hidden rounded-[24px] border border-[#e5ebdf] bg-white shadow-[0_25px_80px_rgba(23,33,12,0.045)] sm:rounded-[32px]"
        >
          <div className="grid grid-cols-[0.9fr_1.1fr] sm:grid-cols-1 lg:min-h-[440px] lg:grid-cols-[0.85fr_1.15fr]">

            {/* PRODUCT INFORMATION */}
            <div className="relative z-10 order-2 flex min-w-0 flex-col justify-center p-3 sm:order-1 sm:p-10 lg:p-12">

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDevice.id + "-info"}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, y: 12 }
                  }
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    reduceMotion
                      ? undefined
                      : { opacity: 0, y: -8 }
                  }
                  transition={animation}
                >
                  <div className="mb-2 flex flex-col items-start gap-1.5 sm:mb-7 sm:flex-row sm:flex-wrap sm:items-center sm:gap-3">
                    <span className="rounded-full border border-[#e5ebdf] bg-[#f8faf6] px-2 py-1 text-[7px] font-bold tracking-[0.12em] text-[#52820f] sm:px-3 sm:py-2 sm:text-[10px] sm:tracking-[0.2em]">
                      {activeDevice.category}
                    </span>

                    <span className="flex items-center gap-1.5 text-[8px] font-medium leading-4 text-slate-500 sm:gap-2 sm:text-[10px]">
                      <span
                        className={`h-2 w-2 rounded-full ${
                          activeDevice.available
                            ? "bg-[#88d21a]"
                            : "bg-amber-500"
                        }`}
                      />
                      {activeDevice.availability}
                    </span>
                  </div>

                  <p className="mb-1.5 text-[8px] font-semibold tracking-[0.16em] text-slate-300 sm:mb-3 sm:text-xs sm:tracking-[0.2em]">
                    DEVICE {activeDevice.number}
                  </p>

                  <h3 className="text-[1.15rem] font-semibold leading-[1.12] tracking-tight text-[#17210c] sm:max-w-lg sm:text-3xl sm:leading-tight lg:text-4xl">
                    {activeDevice.name}
                  </h3>

                  <p className="mt-1.5 text-[9px] font-medium leading-4 text-slate-500 sm:mt-3 sm:text-base sm:leading-normal">
                    {activeDevice.subtitle}
                  </p>

                  <p className="mt-2 line-clamp-3 text-[9px] leading-[1.45] text-slate-500 sm:mt-5 sm:line-clamp-none sm:max-w-md sm:text-sm sm:leading-7">
                    {activeDevice.description}
                  </p>

                  <div className="mt-3 sm:mt-8">
                    <Link
                      href={activeDevice.href}
                      className="inline-flex min-h-8 items-center justify-center gap-1.5 rounded-full bg-[#88d21a] px-3 text-[9px] font-bold text-[#17210c] transition duration-300 hover:-translate-y-0.5 hover:bg-[#9be52b] hover:shadow-lg focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#52820f] sm:min-h-12 sm:gap-3 sm:px-7 sm:text-sm"
                    >
                      Explore device
                      <span aria-hidden="true">↗</span>
                    </Link>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            {/* PRODUCT IMAGE */}
            <div className="relative order-1 flex min-h-[190px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#fbfcf9] via-[#f7f9f4] to-[#edf2e8] px-2 py-4 sm:order-2 sm:min-h-[360px] sm:px-10 sm:py-8 lg:min-h-[440px]">

              <div
                aria-hidden="true"
                className="absolute left-1/2 top-1/2 h-[150px] w-[150px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/80 blur-2xl sm:h-[340px] sm:w-[340px]"
              />

              <div
                aria-hidden="true"
                className="absolute bottom-10 left-1/2 h-px w-3/4 -translate-x-1/2 bg-gradient-to-r from-transparent via-[#dce5d5] to-transparent"
              />

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDevice.id + "-image"}
                  initial={
                    reduceMotion
                      ? false
                      : { opacity: 0, scale: 0.94, y: 10 }
                  }
                  animate={{
                    opacity: 1,
                    scale: 1,
                    y: 0,
                  }}
                  exit={
                    reduceMotion
                      ? undefined
                      : { opacity: 0, scale: 0.96 }
                  }
                  transition={animation}
                  className="relative z-10 flex h-[165px] w-full items-center justify-center sm:h-[330px] lg:h-[380px]"
                >
                  <img
                    src={activeDevice.image}
                    alt={activeDevice.name}
                    className="h-full w-full object-contain drop-shadow-[0_18px_20px_rgba(20,30,15,0.10)]"
                  />
                </motion.div>
              </AnimatePresence>

              <div className="absolute bottom-5 right-5 hidden text-[9px] font-semibold uppercase tracking-[0.25em] text-slate-300 sm:block">
                HOXXES COLLECTION
              </div>
            </div>
          </div>
        </motion.div>

       
        {/* PRODUCT SELECTOR */}
        <div className="mt-3 grid grid-cols-2 gap-2.5 sm:mt-7 sm:grid-cols-2 sm:gap-4 lg:grid-cols-4">
          {devices.map((device, index) => {
            const selected = active === index;

            return (
              <button
                key={device.id}
                type="button"
                onClick={() => {
                  const isMobile = window.matchMedia(
                    "(hover: none) and (pointer: coarse)"
                  ).matches;

                  if (isMobile) {
                    if (selected) {
                      window.location.href = device.href;
                    } else {
                      setActive(index);
                    }
                  } else {
                    window.location.href = device.href;
                  }
                }}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse") setActive(index);
                }}
                onFocus={(event) => {
                  if (event.currentTarget.matches(":focus-visible")) setActive(index);
                }}
                aria-pressed={selected}
                aria-label={
                  selected
                    ? `Explore ${device.name}`
                    : `Select ${device.name}`
                }
                className={`group relative flex min-h-[125px] w-full flex-col overflow-hidden rounded-xl border p-3 text-left transition-all duration-300 sm:min-h-[190px] sm:rounded-2xl sm:p-5 ${
                  selected
                    ? "border-[#b8d98e] bg-white shadow-[0_12px_35px_rgba(23,33,12,0.06)]"
                    : "border-[#e5ebdf] bg-white/60 hover:border-[#c8dcb1] hover:bg-white"
                }`}
              >
                {/* ACTIVE INDICATOR */}
                <motion.span
                  initial={false}
                  animate={{
                    scaleX: selected ? 1 : 0,
                    opacity: selected ? 1 : 0,
                  }}
                  transition={animation}
                  className="absolute inset-x-0 top-0 h-[3px] origin-left bg-[#88d21a]"
                />

                <div className="mb-2 flex items-center justify-between sm:mb-3">
                  <span
                    className={`text-[9px] font-bold tracking-[0.2em] sm:text-[10px] ${
                      selected
                        ? "text-[#52820f]"
                        : "text-slate-300"
                    }`}
                  >
                    {device.number}
                  </span>

                  <span
                    className={`text-lg transition-all duration-300 ${
                      selected
                        ? "translate-x-0 text-[#52820f]"
                        : "-translate-x-1 text-slate-300 group-hover:translate-x-0 group-hover:text-[#52820f]"
                    }`}
                    aria-hidden="true"
                  >
                    ↗
                  </span>
                </div>

                <div className="mt-auto">
                  <h4
                    className={`text-xs font-semibold leading-4 sm:text-base sm:leading-5 ${
                      selected
                        ? "text-[#17210c]"
                        : "text-slate-600"
                    }`}
                  >
                    {device.name}
                  </h4>

                  <p className="mt-1.5 text-[9px] leading-4 text-slate-400 sm:mt-2 sm:text-xs sm:leading-5">
                    {device.subtitle}
                  </p>
                </div>
              </button>
            );
          })}
        </div>


        {/* BOTTOM LABEL */}
        <div className="mt-6 flex items-center justify-center gap-3 sm:mt-10">
          <span className="h-px w-8 bg-[#dce5d5]" />

          <span className="text-[8px] font-semibold uppercase tracking-[0.22em] text-[#819078] sm:text-[10px]">
            One connected ecosystem
          </span>

          <span className="h-px w-8 bg-[#dce5d5]" />
        </div>

      </div>
    </section>
  );
}
