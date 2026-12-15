
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { useEffect, useState } from "react";
import Header from "@/components/Header";
import { FaWindows, FaAndroid, FaApple } from "react-icons/fa";
import { ArrowUpRight, Check, MonitorDown, Sprout } from "lucide-react";

type Platform = "Windows" | "Android" | "iOS";

const platforms = [
  {
    platform: "Windows" as Platform,
    icon: FaWindows,
    title: "HOXXES POS",
    subtitle: "Windows / Web",
    description:
      "Access the HOXXES POS environment directly from your browser. No local installation is required.",
    link: "https://pos.hoxxes.app/#/login",
    action: "Open HOXXES POS",
    detail: "Browser access",
  },
  {
    platform: "Android" as Platform,
    icon: FaAndroid,
    title: "HOXXES Android Suite",
    subtitle: "Android applications",
    description:
      "Access the Android applications for POS, kitchen display, kiosk and mobile workflows.",
    link: "/apk",
    action: "Browse Android apps",
    detail: "Application downloads",
    count: "8 Android applications",
  },
  {
    platform: "iOS" as Platform,
    icon: FaApple,
    title: "HOXXES iOS POS",
    subtitle: "iPhone / iPad",
    description:
      "Find the HOXXES POS app for supported Apple devices through the App Store.",
    link: "https://apps.apple.com/cn/app/cloudpos-us/id6746558380?l=en-GB",
    action: "View on App Store",
    detail: "App Store",
  },
];

function detectOS(): Platform {
  if (typeof window === "undefined") return "Windows";

  const ua = window.navigator.userAgent;

  if (/android/i.test(ua)) return "Android";
  if (/iPhone|iPad|iPod/i.test(ua)) return "iOS";

  return "Windows";
}

export default function DownloadCenter() {
  const [os, setOs] = useState<Platform>("Windows");

  useEffect(() => {
    setOs(detectOS());
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F8F5] text-slate-900">
      <div className="relative z-50">
        <Header />
      </div>

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-5 pb-14 pt-16 text-center md:px-6 md:pb-20 md:pt-24 md:text-left">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.65fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <div className="mb-6 mt-6 flex items-center justify-center gap-3 md:mt-0 md:justify-start">
              <span className="text-[10px] tracking-[0.35em] text-slate-400 uppercase sm:text-xs">
                HOXXES Download Center
              </span>
            </div>

            <h1 className="mx-auto max-w-4xl text-4xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:text-7xl md:mx-0">
              The right app
              <br />
              for every <span className="text-[#78B817]">device.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-base leading-8 text-slate-500 md:mx-0 md:text-lg">
              Access HOXXES applications for Windows, Android and Apple devices.
              Choose your platform below to continue.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
            className="border-t border-slate-200 pt-6 text-center sm:border-l sm:border-t-0 sm:pt-0 sm:pl-6 sm:text-left lg:mb-2"
          >
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
              Detected device
            </p>

            <div className="mt-4 flex items-center justify-center gap-4 sm:justify-start">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EAF4DC] text-[#5D9215]">
                {os === "Windows" && <FaWindows size={23} />}
                {os === "Android" && <FaAndroid size={23} />}
                {os === "iOS" && <FaApple size={23} />}
              </div>

              <div>
                <p className="text-lg font-semibold">{os}</p>
                <p className="mt-0.5 text-xs text-slate-500">
                  Your device platform
                </p>
              </div>

              <span className="ml-auto inline-flex items-center gap-1.5 rounded-full bg-white px-3 py-1.5 text-[10px] font-semibold uppercase tracking-wide text-[#5D9215] ring-1 ring-slate-200">
                <Check size={12} />
                Detected
              </span>
            </div>

            <p className="mt-4 text-xs leading-5 text-slate-400">
              Select the relevant platform below. Device detection is a guide;
              availability depends on the application.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Platform options */}
      <section className="mx-auto max-w-7xl px-5 pb-20 md:px-6">
        <div className="mb-8 flex flex-col items-center justify-between gap-3 border-b border-slate-200 pb-6 text-center sm:flex-row sm:items-end sm:text-left">
          <div>
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6DAA17]">
              Available platforms
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              Choose your platform.
            </h2>
          </div>

          <p className="max-w-md text-sm leading-6 text-slate-500 sm:text-right">
            Each option takes you to the relevant HOXXES application or download page.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {platforms.map((item, index) => {
            const Icon = item.icon;
            const isExternal = item.link.startsWith("http");
            const isAndroid = item.platform === "Android";

            const content = (
              <>
                <div className="flex w-full items-start justify-between">
  <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#F0F7E7] text-[#5D9215]">
    <Icon size={27} />
  </div>

  {item.platform === "Android" ? (
    <span className="inline-flex items-center gap-1.5 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#648E2C]">
      <Sprout size={15} strokeWidth={1.8} />
      8 Android applications
    </span>
  ) : (
    <span className="text-[10px] font-semibold uppercase tracking-[0.16em] text-slate-400">
      {item.detail}
    </span>
  )}
</div>

                {/* Platform information */}
                <div className="mt-9 w-full">
                  <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#6DAA17]">
                    {item.subtitle}
                  </p>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 min-h-[84px] text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>

                 
                </div>

                {/* Action */}
                <div
                  className={`mt-auto flex w-full items-center justify-between border-t pt-5 text-sm font-semibold ${
                    isAndroid
                      ? "border-[#E2EDD3] text-[#4E8110]"
                      : "border-slate-100 text-slate-900"
                  }`}
                >
                  <span>{item.action}</span>

                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition ${
                      isAndroid
                        ? "border-[#88D21A] bg-[#88D21A] text-[#263A13] group-hover:bg-[#78B817]"
                        : "border-slate-200 group-hover:border-[#88D21A] group-hover:bg-[#88D21A]"
                    }`}
                  >
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </>
            );

            const className = `group relative flex h-full min-h-[340px] flex-col items-center rounded-[26px] border p-7 text-center transition duration-300 hover:-translate-y-1 sm:items-start sm:p-8 sm:text-left ${
              isAndroid
                ? "border-[#DCEBCB] bg-[#FBFDF8] shadow-[0_6px_24px_rgba(136,210,26,0.06)] hover:border-[#B7D994] hover:shadow-[0_18px_45px_rgba(136,210,26,0.12)]"
                : "border-slate-200 bg-white hover:border-[#B7D994] hover:shadow-[0_18px_45px_rgba(15,23,42,0.07)]"
            }`;

            return (
              <motion.article
                key={item.platform}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: 0.45, delay: index * 0.08 }}
                className="h-full"
              >
                {isExternal ? (
                  <a href={item.link} className={className}>
                    {content}
                  </a>
                ) : (
                  <Link href={item.link} className={className}>
                    {content}
                  </Link>
                )}
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Closing section */}
      <section className="mx-auto max-w-7xl px-5 pb-24 md:px-6">
        <div className="grid overflow-hidden rounded-[28px] bg-[#151A12] text-center text-white md:grid-cols-[1fr_auto] md:items-center md:text-left">
          <div className="flex flex-col items-center p-8 sm:p-10 lg:items-start lg:p-14">
            <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-[#88D21A]/15 text-[#A9E65A]">
              <MonitorDown size={21} strokeWidth={1.7} />
            </div>

            <p className="mt-6 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A9E65A]">
              One connected ecosystem
            </p>

            <h2 className="mt-3 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
              Everything your operation needs, connected.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
              Explore the HOXXES software ecosystem and the hardware options
              designed to support your gastronomy operation.
            </p>
          </div>

          <div className="flex flex-col items-center gap-4 border-t border-white/10 p-8 md:min-w-[260px] md:items-stretch md:border-l md:border-t-0 sm:p-10">
            <Link
              href="/software"
              className="inline-flex w-full items-center justify-between gap-5 border-b border-[#88D21A] pb-3 text-sm font-semibold text-white transition hover:text-[#A9E65A]"
            >
              Explore software <ArrowUpRight size={17} />
            </Link>

            <Link
              href="/hardware"
              className="inline-flex w-full items-center justify-between gap-5 border-b border-white/20 pb-3 text-sm font-semibold text-white transition hover:border-[#88D21A] hover:text-[#A9E65A]"
            >
              Explore hardware <ArrowUpRight size={17} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
