"use client";

import { useState, FormEvent } from "react";
import { motion } from "framer-motion";
import Header from "@/components/Header";

const inputClass =
  "w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 outline-none transition placeholder:text-slate-400 hover:border-slate-300 focus:border-[#88D21A] focus:ring-4 focus:ring-[#88D21A]/10";

const labelClass = "mb-2 block text-xs font-semibold tracking-wide text-slate-600";

export default function RequestDemoPage() {
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [error, setError] = useState("");

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSuccess(false);

    const form = new FormData(e.currentTarget);

    const data = {
      name: form.get("name"),
      company: form.get("company"),
      businessType: form.get("businessType"),
      email: form.get("email"),
      phone: form.get("phone"),
      country: form.get("country"),
      locations: form.get("locations"),
      interest: form.get("interest"),
      message: form.get("message"),
    };

    try {
      const res = await fetch("/api/request-demo", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });

      const result = await res.json().catch(() => ({}));

      if (!res.ok) {
        throw new Error(result?.error || "Your request could not be sent. Please try again.");
      }

      setSuccess(true);
      e.currentTarget.reset();
    } catch (err: unknown) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen overflow-hidden bg-[#F7F8F5] text-slate-900">
      <Header />

      {/* Intro */}
      <section className="mx-auto max-w-7xl px-6 pb-12 pt-16 md:pb-16 md:pt-24">
        <div className="grid gap-10 lg:grid-cols-[1fr_0.72fr] lg:items-end">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: "easeOut" }}
          >
            <div className="mt-8 mb-6 flex items-center justify-center gap-3 lg:mt-0 lg:justify-start">
  <span className="h-px w-8 bg-[#88D21A]" />
  <span className="text-[11px] font-semibold uppercase tracking-[0.24em] text-slate-500">
    Request a personalised demo
  </span>
</div>

            <h1 className="mx-auto max-w-3xl text-center text-5xl font-semibold leading-[1.04] tracking-[-0.055em] sm:text-6xl lg:mx-0 lg:text-left lg:text-7xl">
              A clearer way
              <br />
              to run <span className="text-[#78B817]">gastronomy.</span>
            </h1>

            <p className="mx-auto mt-7 max-w-2xl text-center text-base leading-8 text-slate-500 md:text-lg lg:mx-0 lg:text-left">
              See how the HOXXES ecosystem connects your front of house,
              kitchen and management operations — in one platform focused
              exclusively on gastronomy.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.12, ease: "easeOut" }}
            className="border-t border-slate-200 pt-6 text-center lg:mb-2 lg:border-l lg:border-t-0 lg:pt-0 lg:pl-6 lg:text-left"
          >
            <p className="text-sm leading-7 text-slate-600">
              Tell us a little about your business. Our team will arrange a
              walkthrough around your operation, requirements and growth plans.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-x-8 gap-y-4 lg:justify-start">
              <div>
                <div className="text-2xl font-semibold tracking-tight">30 min</div>
                <div className="mt-1 text-xs text-slate-500">Personalised walkthrough</div>
              </div>
              <div className="h-11 w-px bg-slate-200" />
              <div>
                <div className="text-2xl font-semibold tracking-tight">30 days</div>
                <div className="mt-1 text-xs text-slate-500">Free platform access</div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Form and supporting content */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="grid gap-6 lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.18 }}
            className="rounded-[28px] border border-slate-200/80 bg-white p-6 shadow-[0_18px_60px_rgba(15,23,42,0.045)] sm:p-9 lg:p-10"
          >
            <div className="mb-8 flex flex-col items-center justify-between gap-4 text-center sm:flex-row sm:items-start sm:text-left">
              <div>
                <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#6DAA17]">
                  Let’s get started
                </p>
                <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">
                  Tell us about your business.
                </h2>
                <p className="mt-2 text-sm leading-6 text-slate-500">
                  Complete the details below and we’ll be in touch.
                </p>
              </div>
              <span className="hidden rounded-full bg-[#F1F8E8] px-3 py-1.5 text-[11px] font-semibold text-[#527F13] sm:inline-flex">
                Demo request
              </span>
            </div>

            <form className="space-y-6" onSubmit={handleSubmit}>
              <div className="grid gap-5 sm:grid-cols-2">
                <div>
                  <label className={labelClass} htmlFor="name">Full name *</label>
                  <input id="name" name="name" required autoComplete="name" placeholder="Your full name" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="company">Business name *</label>
                  <input id="company" name="company" required autoComplete="organization" placeholder="Restaurant or company name" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="email">Work email *</label>
                  <input id="email" name="email" type="email" required autoComplete="email" placeholder="name@company.com" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="phone">Phone number</label>
                  <input id="phone" name="phone" type="tel" autoComplete="tel" placeholder="+383 ..." className={inputClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="country">Country</label>
                  <input id="country" name="country" autoComplete="country-name" placeholder="Where is your business based?" className={inputClass} />
                </div>
                <div>
                  <label className={labelClass} htmlFor="businessType">Business type *</label>
                  <select id="businessType" name="businessType" required defaultValue="" className={inputClass}>
                    <option value="" disabled>Select business type</option>
                    <option>Restaurant</option>
                    <option>Fast Food / QSR</option>
                    <option>Cafe / Coffee Shop</option>
                    <option>Bakery / Patisserie</option>
                    <option>Hotel / Hospitality</option>
                    <option>Restaurant Group</option>
                    <option>Other Gastronomy Business</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass} htmlFor="locations">Number of locations</label>
                  <select id="locations" name="locations" defaultValue="1 Location" className={inputClass}>
                    <option>1 Location</option>
                    <option>2–5 Locations</option>
                    <option>6–20 Locations</option>
                    <option>20+ Locations</option>
                  </select>
                </div>
                <div>
                  <label className={labelClass} htmlFor="interest">What are you interested in?</label>
                  <select id="interest" name="interest" defaultValue="" className={inputClass}>
                    <option value="" disabled>Select an area</option>
                    <option>Complete HOXXES Platform</option>
                    <option>POS & Order Management</option>
                    <option>Self-Service Kiosk</option>
                    <option>Digital Ordering</option>
                    <option>Kitchen & Order Displays</option>
                    <option>Software + Hardware</option>
                    <option>Multi-Location Management</option>
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClass} htmlFor="message">Anything else we should know?</label>
                <textarea
                  id="message"
                  name="message"
                  rows={4}
                  placeholder="Tell us about your current setup, challenges or what you would like to improve..."
                  className={`${inputClass} resize-y`}
                />
              </div>

              {error && (
                <p role="alert" className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
                  {error}
                </p>
              )}

              {success && (
                <p role="status" className="rounded-xl border border-[#DCECC7] bg-[#F4FAEC] px-4 py-3 text-sm text-[#456D14]">
                  Your request has been sent successfully. Our team will contact you to arrange your personalised demo and discuss access to the 30-day free trial.
                </p>
              )}

              <div className="flex flex-col gap-4 border-t border-slate-100 pt-6 sm:flex-row sm:items-center sm:justify-between">
                <p className="max-w-xs text-xs leading-5 text-slate-400">
                  By submitting this form, you agree to be contacted by the HOXXES team about your request.
                </p>
                <button
                  disabled={loading}
                  type="submit"
                  className="inline-flex min-h-12 items-center justify-center rounded-full bg-[#88D21A] px-7 py-3 text-sm font-semibold text-[#17210C] transition hover:bg-[#78BD16] focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#88D21A]/25 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {loading ? "Sending request..." : "Request your demo"}
                  
                </button>
              </div>
            </form>
          </motion.div>

          <aside className="flex flex-col gap-6">
            <div className="relative overflow-hidden rounded-[28px] bg-[#151A12] p-8 text-white sm:p-10">
              <div className="absolute -right-16 -top-16 h-56 w-56 rounded-full border border-white/10" />
              <div className="absolute -right-7 -top-7 h-36 w-36 rounded-full border border-[#88D21A]/25" />
              <div className="relative text-center sm:text-left">
                <span className="inline-flex rounded-full border border-[#88D21A]/30 bg-[#88D21A]/10 px-3 py-1.5 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#A9E65A]">
                  Your demo, your operation
                </span>
                <h3 className="mx-auto mt-7 max-w-sm text-center text-3xl font-semibold leading-tight tracking-[-0.035em] sm:text-4xl sm:text-left">
                  See how everything works together.
                </h3>
                <p className="mx-auto mt-4 max-w-md text-center text-sm leading-7 text-slate-300 sm:mx-0 sm:text-left">
                  Explore the connected workflows that bring service, kitchen
                  operations and business management into one ecosystem.
                </p>
                <div className="mt-9 space-y-5">
                  {[
                    ["01", "Personalised consultation", "Discuss your operation, goals and current setup."],
                    ["02", "Live platform walkthrough", "Explore the tools and workflows relevant to your business."],
                    ["03", "Deployment planning", "Review software, hardware and implementation requirements."],
                  ].map(([number, title, description]) => (
                    <div key={number} className="flex gap-4 border-t border-white/10 pt-5">
                      <span className="pt-0.5 text-xs font-semibold text-[#A9E65A]">{number}</span>
                      <div>
                        <h4 className="text-sm font-semibold">{title}</h4>
                        <p className="mt-1 text-xs leading-5 text-slate-400">{description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            <div className="rounded-[28px] border border-slate-200 bg-white p-8 text-center sm:text-left">
              <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-slate-400">
                Prefer a direct conversation?
              </p>
              <h3 className="mt-3 text-xl font-semibold tracking-tight">
                Talk to our team.
              </h3>
              <p className="mt-2 text-sm leading-6 text-slate-500">
                Have a specific question or want to discuss your requirements first?
              </p>
              <div className="mt-6 flex flex-wrap justify-center gap-3 sm:justify-start">
                <a
                  href="mailto:info@hoxxes.com"
                  className="inline-flex items-center rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium transition hover:border-[#88D21A] hover:bg-[#F6FBEF]"
                >
                  Email sales <span className="ml-2">↗</span>
                </a>
                <a
                  href="tel:+38348106060"
                  className="inline-flex items-center rounded-full border border-slate-200 px-5 py-2.5 text-sm font-medium transition hover:border-[#88D21A] hover:bg-[#F6FBEF]"
                >
                  Call us <span className="ml-2">↗</span>
                </a>
              </div>
            </div>
          </aside>
        </div>
      </section>
    </main>
  );
}
