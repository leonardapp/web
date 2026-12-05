"use client";

import Link from "next/link";
import Header from "@/components/Header";

const salesSolutions = [
  {
    number: "01",
    title: "HOXXES Platform",
    description:
      "Explore the connected software ecosystem for managing restaurant operations across your business.",
  },
  {
    number: "02",
    title: "POS & Hardware",
    description:
      "Plan the right combination of POS devices, self-service kiosks and operational hardware.",
  },
  {
    number: "03",
    title: "Multi-location Operations",
    description:
      "Discuss a consistent setup for restaurant groups, multiple locations and growing operations.",
  },
  {
    number: "04",
    title: "Integrations",
    description:
      "Review your integration requirements and the workflows your business needs to connect.",
  },
];

export default function ContactSalesPage() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-[#f5f6f3] text-[#20251f]">
      <Header />

      <main>
        {/* HERO */}
        <section className="relative isolate overflow-hidden bg-[#171b17] px-6 pb-20 pt-24 text-white sm:pb-28 sm:pt-32 lg:pb-32">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-32 top-0 h-[440px] w-[440px] rounded-full border border-white/[0.07] sm:h-[620px] sm:w-[620px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 top-16 h-[310px] w-[310px] rounded-full border border-white/[0.07] sm:h-[470px] sm:w-[470px]"
          />

          <div className="relative mx-auto max-w-6xl">
            <div className="mx-auto max-w-4xl text-center sm:mx-0 sm:text-left">
              <div className="flex items-center justify-center gap-3 text-center text-[11px] font-medium uppercase tracking-[0.28em] text-[#a7b39d] sm:justify-start sm:text-left">
                <span className="h-px w-8 bg-[#88d21a]" />
                Contact Sales
              </div>

              <h1 className="mx-auto mt-7 max-w-4xl text-center text-4xl font-medium leading-[1.08] tracking-[-0.045em] sm:mx-0 sm:text-left sm:text-5xl md:text-6xl lg:text-7xl">
                Let’s build the right
                <span className="block text-[#a7b39d]">HOXXES setup for you.</span>
              </h1>

              <div className="mt-8 grid justify-items-center gap-8 border-t border-white/15 pt-7 text-center sm:grid-cols-[1fr_auto] sm:items-end sm:justify-items-start sm:text-left">
                <p className="mx-auto max-w-2xl text-center text-base leading-8 text-white/65 sm:mx-0 sm:text-left sm:text-lg">
                  Talk with our team about your restaurant operations, technology
                  requirements and plans for growth. We’ll help you identify the
                  right combination of HOXXES solutions.
                </p>

                <a
                  href="mailto:info@hoxxes.com"
                  className="inline-flex w-fit items-center justify-center gap-3 border-b border-[#88d21a]/70 pb-2 text-center text-sm font-medium text-white transition hover:border-[#88d21a] hover:text-[#c8e6a4] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-4 focus-visible:ring-offset-[#171b17]"
                >
                  Contact our sales team
                  <span aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </section>

        {/* CONSULTATION + CONTACT */}
        <section className="px-6 py-20 sm:py-28">
          <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20">
            <div className="mx-auto max-w-2xl text-center md:mx-0 md:text-left">
              <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#71806a]">
                Start a conversation
              </div>
              <h2 className="mt-5 text-center text-3xl font-medium leading-tight tracking-[-0.035em] sm:text-4xl lg:text-left">
                One conversation.
                <br />
                A clearer path forward.
              </h2>
              <p className="mx-auto mt-6 max-w-2xl text-center text-base leading-8 text-[#687067] lg:mx-0 lg:text-left">
                Whether you are opening a new restaurant, upgrading an existing
                operation or coordinating several locations, our team can help
                you plan your next step with HOXXES.
              </p>

              <div className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row">
                <a
                  href="mailto:info@hoxxes.com"
                  className="inline-flex w-full items-center justify-center rounded-full bg-[#88d21a] px-6 py-3 text-center text-sm font-medium text-[#17210c] transition hover:bg-[#76b915] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2 sm:w-auto"
                >
                  Email Sales
                </a>
                <Link
                  href="/request-demo"
                  className="inline-flex w-full items-center justify-center rounded-full border border-[#88d21a] px-6 py-3 text-center text-sm font-medium text-[#26351a] transition hover:bg-[#88d21a] hover:text-[#17210c] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-2 sm:w-auto"
                >
                  Request Demo
                </Link>
              </div>
            </div>

            <div className="border-t border-[#d9ded5] text-center lg:border-l lg:border-t-0 lg:pl-12 lg:text-left">
              <div className="grid justify-items-center gap-8 py-8 lg:justify-items-start lg:py-2">
                <div>
                  <div className="text-center text-[10px] font-semibold uppercase tracking-[0.24em] text-[#879181] lg:text-left">
                    Email
                  </div>
                  <a
                    href="mailto:info@hoxxes.com"
                    className="mt-3 inline-block text-center text-xl font-medium tracking-tight text-[#20251f] transition hover:text-[#668d2b] lg:text-left"
                  >
                    info@hoxxes.com
                  </a>
                  <p className="mx-auto mt-2 max-w-sm text-center text-sm leading-6 text-[#778075] lg:mx-0 lg:text-left">
                    For sales enquiries and business discussions.
                  </p>
                </div>

                <div className="h-px bg-[#dfe3dc]" />

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#879181]">
                    Phone
                  </div>
                  <a
                    href="tel:+38348106060"
                    className="mt-3 inline-block text-xl font-medium tracking-tight text-[#20251f] transition hover:text-[#668d2b]"
                  >
                    +383 48 10 60 60
                  </a>
                  <p className="mt-2 text-sm leading-6 text-[#778075]">
                    Speak directly with our team.
                  </p>
                </div>

                <div className="h-px bg-[#dfe3dc]" />

                <div>
                  <div className="text-[10px] font-semibold uppercase tracking-[0.24em] text-[#879181]">
                    Product demonstration
                  </div>
                  <Link
                    href="/request-demo"
                    className="mt-3 inline-flex items-center justify-center gap-2 text-center text-base font-medium text-[#20251f] transition hover:text-[#668d2b] lg:justify-start lg:text-left"
                  >
                    Arrange a HOXXES demo
                    <span aria-hidden="true">↗</span>
                  </Link>
                  <p className="mt-2 text-sm leading-6 text-[#778075]">
                    See how the platform can support your restaurant.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* SALES TOPICS */}
        <section className="border-y border-[#e1e5de] bg-white px-6 py-20 sm:py-24">
          <div className="mx-auto max-w-6xl">
            <div className="grid gap-8 text-center md:grid-cols-[0.8fr_1.2fr] md:gap-16 md:text-left">
              <div>
                <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#71806a]">
                  What we can discuss
                </div>
                <h2 className="mx-auto mt-5 max-w-sm text-center text-3xl font-medium leading-tight tracking-[-0.035em] sm:text-4xl md:mx-0 md:text-left">
                  Technology aligned with your operation.
                </h2>
              </div>

              <div className="grid sm:grid-cols-2">
                {salesSolutions.map((item, index) => (
                  <article
                    key={item.number}
                    className={`border-t border-[#e1e5de] py-7 text-center sm:px-6 sm:text-left ${
                      index % 2 === 0 ? "sm:pl-0" : "sm:border-l"
                    }`}
                  >
                    <div className="text-center text-xs font-medium tabular-nums text-[#91a087] sm:text-left">
                      {item.number}
                    </div>
                    <h3 className="mt-4 text-center text-lg font-semibold tracking-tight sm:text-left">
                      {item.title}
                    </h3>
                    <p className="mx-auto mt-3 max-w-sm text-center text-sm leading-7 text-[#737c70] sm:mx-0 sm:text-left">
                      {item.description}
                    </p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CLOSING CTA */}
        <section className="px-6 py-20 sm:py-28">
          <div className="mx-auto flex max-w-6xl flex-col items-center gap-8 border-b border-[#d9ded5] pb-12 text-center sm:pb-16 md:flex-row md:items-end md:justify-between md:text-left">
            <div className="max-w-2xl">
              <div className="text-[11px] font-semibold uppercase tracking-[0.25em] text-[#71806a]">
                Your next step
              </div>
              <h2 className="mt-5 text-center text-3xl font-medium leading-tight tracking-[-0.04em] sm:text-4xl md:text-left md:text-5xl">
                Ready to move your restaurant forward?
              </h2>
              <p className="mx-auto mt-5 max-w-xl text-center text-base leading-8 text-[#687067] md:mx-0 md:text-left">
                Tell us about your business and what you want to achieve. Let’s
                explore how HOXXES can fit into your operation.
              </p>
            </div>

            <Link
              href="/request-demo"
              className="inline-flex w-fit shrink-0 items-center justify-center gap-4 border-b border-[#88d21a] pb-3 text-center text-sm font-semibold text-[#20251f] transition hover:gap-6 hover:text-[#668d2b] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#88d21a] focus-visible:ring-offset-4"
            >
              Request a consultation
              <span aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </main>

      {/* GLOBAL FOOTER HANDLED IN LAYOUT */}
    </div>
  );
}
