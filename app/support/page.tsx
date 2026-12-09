
"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import Header from "@/components/Header";
import {
  ArrowUpRight,
  BookOpen,
  LifeBuoy,
  Mail,
  Phone,
  TicketPlus,
} from "lucide-react";

const supportChannels = [
  {
    number: "01",
    eyebrow: "SELF-SERVICE",
    title: "Guides & documentation",
    description:
      "Find practical guides, step-by-step instructions and product information to help your team get more from the HOXXES ecosystem.",
    action: "Explore documentation",
    href: "/docs",
    icon: BookOpen,
  },
  {
    number: "02",
    eyebrow: "TECHNICAL SUPPORT",
    title: "Create a support ticket",
    description:
      "Report an issue, request assistance and follow up with our team through the HOXXES support process.",
    action: "Open support tickets",
    href: "/ticket",
    icon: TicketPlus,
  },
  {
    number: "03",
    eyebrow: "DIRECT CONTACT",
    title: "Speak with our team",
    description:
      "For onboarding questions, operational guidance or anything that needs a direct conversation, get in touch with us.",
    action: "Email our team",
    href: "mailto:info@hoxxes.com",
    icon: Mail,
  },
];

export default function SupportPage() {
  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F8F5] text-slate-900">
      <Header />

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-6 pb-14 pt-16 md:pb-20 md:pt-24">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.65fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <div className="mb-6 mt-8 flex items-center justify-center gap-3 md:mt-0 md:justify-start">
              <span className="text-[10px] uppercase tracking-[0.35em] text-slate-400 sm:text-xs">
                HOXXES Support
              </span>
            </div>

            <h1 className="mx-auto max-w-4xl text-center text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl md:mx-0 md:text-left lg:text-7xl">
              Here when
              <br />
              your business <span className="text-[#78B817]">needs us.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-center text-base leading-8 text-slate-500 md:mx-0 md:text-left md:text-lg">
              Access product guidance, submit a support request or speak
              directly with our team. Choose the support channel that works
              best for your operation.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
            className="border-t border-slate-200 pt-6 text-center md:border-l md:border-t-0 md:pt-0 md:pl-6 md:text-left lg:mb-2"
          >
            <div className="mx-auto flex h-11 w-11 items-center justify-center rounded-2xl bg-[#EAF4DC] text-[#5D9215] md:mx-0">
              <LifeBuoy size={21} strokeWidth={1.7} />
            </div>

            <h2 className="mt-5 text-xl font-semibold tracking-tight">
              Support for your HOXXES ecosystem.
            </h2>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Whether you need a quick answer or technical assistance, start
              with the option that best matches your needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Support channels */}
      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="mb-8 flex flex-col justify-between gap-3 border-b border-slate-200 pb-6 sm:flex-row sm:items-end">
          <div className="text-center sm:text-left">
            <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6DAA17]">
              Support channels
            </p>

            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
              How can we help?
            </h2>
          </div>

          <p className="mx-auto max-w-md text-center text-sm leading-6 text-slate-500 sm:mx-0 sm:text-right">
            Start with documentation, send a ticket or contact our team
            directly.
          </p>
        </div>

        <div className="grid gap-4 lg:grid-cols-3">
          {supportChannels.map((item, index) => {
            const Icon = item.icon;
            const isExternal = item.href.startsWith("mailto:");
            const isFeatured = item.number === "02";

            const cardClassName = `
              group flex h-full min-h-[350px] flex-col rounded-[26px]
              border p-7 transition-all duration-500 ease-out
              sm:p-8
              ${
                isFeatured
                  ? "border-[#B7D994] bg-[#EAF4DC] shadow-[0_4px_18px_rgba(136,210,26,0.08)] hover:-translate-y-2 hover:border-[#88D21A] hover:shadow-[0_18px_40px_rgba(136,210,26,0.18)]"
                  : "border-slate-200 bg-white hover:-translate-y-1 hover:border-slate-300 hover:shadow-[0_18px_40px_rgba(15,23,42,0.07)]"
              }
            `;

            const content = (
              <>
                <div className="flex items-start justify-between">
                  <span className="text-xs font-semibold tracking-[0.18em] text-slate-400">
                    {item.number}
                  </span>

                  <span
                    className={`flex h-12 w-12 items-center justify-center rounded-2xl transition-all duration-500 ${
                      isFeatured
                        ? "bg-[#DDEFCB] text-[#5D9215] group-hover:scale-110 group-hover:bg-[#88D21A] group-hover:text-white"
                        : "bg-[#F1F5F9] text-slate-600 group-hover:bg-slate-200"
                    }`}
                  >
                    <Icon size={22} strokeWidth={1.7} />
                  </span>
                </div>

                <div className="mt-9 text-center md:text-left">
                  <p className="text-[10px] font-semibold tracking-[0.2em] text-[#6DAA17]">
                    {item.eyebrow}
                  </p>

                  <h3 className="mt-3 text-xl font-semibold tracking-tight text-slate-900 sm:text-2xl">
                    {item.title}
                  </h3>

                  <p className="mt-3 min-h-[84px] text-sm leading-7 text-slate-500">
                    {item.description}
                  </p>
                </div>

                <div className="mt-8 flex items-center justify-between border-t border-slate-200/80 pt-5 text-sm font-semibold text-slate-900">
                  <span>{item.action}</span>

                  <span
                    className={`flex h-9 w-9 items-center justify-center rounded-full border transition-all duration-300 ${
                      isFeatured
                        ? "border-[#B7D994] group-hover:border-[#88D21A] group-hover:bg-[#88D21A]"
                        : "border-slate-200 group-hover:border-[#88D21A] group-hover:bg-[#88D21A]"
                    }`}
                  >
                    <ArrowUpRight size={17} />
                  </span>
                </div>
              </>
            );

            return (
              <motion.article
                key={item.number}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{
                  duration: 0.55,
                  delay: index * 0.12,
                  ease: "easeOut",
                }}
                className="h-full"
              >
                {isExternal ? (
                  <a href={item.href} className={cardClassName}>
                    {content}
                  </a>
                ) : (
                  <Link href={item.href} className={cardClassName}>
                    {content}
                  </Link>
                )}
              </motion.article>
            );
          })}
        </div>
      </section>

      {/* Direct contact */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="grid overflow-hidden rounded-[28px] bg-[#151A12] text-white md:grid-cols-[1fr_auto] md:items-center"
        >
          <div className="p-8 text-center sm:p-10 md:text-left lg:p-14">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#A9E65A]">
              Direct assistance
            </p>

            <h2 className="mt-4 max-w-2xl text-3xl font-semibold leading-tight tracking-[-0.04em] sm:text-4xl">
              Sometimes, a conversation is the best place to start.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-7 text-slate-300">
              Contact our team if you need guidance beyond the documentation
              or ticketing system.
            </p>
          </div>

          <div className="flex flex-col items-center gap-3 border-t border-white/10 p-8 md:min-w-[300px] md:border-l md:border-t-0 sm:p-10">
            <a
              href="mailto:info@hoxxes.com"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full bg-[#88D21A] px-5 py-3 text-sm font-semibold text-[#17210C] transition hover:bg-[#78BD16]"
            >
              <Mail size={17} />
              Email our team
              <ArrowUpRight size={16} />
            </a>

            <a
              href="tel:+38348106060"
              className="inline-flex min-h-12 w-full items-center justify-center gap-2 rounded-full border border-white/20 px-5 py-3 text-sm font-medium text-white transition hover:border-[#88D21A] hover:bg-white/5"
            >
              <Phone size={16} />
              +383 48 10 60 60
            </a>

            <Link
              href="/contact-sales"
              className="mt-2 text-center text-xs font-medium text-slate-400 underline-offset-4 transition hover:text-white hover:underline"
            >
              Business enquiries
            </Link>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
