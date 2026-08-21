"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { pricing } from "@/lib/content";

export default function Pricing() {
  return (
    <section id="pricing" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <p className="eyebrow">Pricing</p>
          <h2 className="font-display text-balance mx-auto mt-4 max-w-xl text-3xl font-semibold sm:text-4xl">
            Simple Pricing. Clear Deliverables.
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-3">
          {pricing.map((plan, i) => (
            <Reveal key={plan.name} delay={i * 0.08}>
              <motion.div
                whileHover={{ y: -6 }}
                transition={{ type: "spring", stiffness: 240, damping: 20 }}
                className={`relative flex h-full flex-col rounded-2xl p-8 ${
                  plan.highlight
                    ? "glass border border-accent/40 shadow-[0_0_60px_-15px_rgba(79,125,255,0.5)]"
                    : "border border-line bg-surface"
                }`}
              >
                {plan.highlight && (
                  <span className="eyebrow absolute -top-3 left-8 rounded-full border border-accent/40 bg-bg px-3 py-1 text-accent">
                    Recommended
                  </span>
                )}
                <h3 className="font-display text-xl font-semibold">{plan.name}</h3>
                <p className="font-display mt-3 text-4xl font-semibold">
                  {plan.price}
                </p>
                <ul className="mt-7 flex flex-1 flex-col gap-3">
                  {plan.features.map((f) => (
                    <li key={f} className="flex items-start gap-2.5 text-sm text-ink-dim">
                      <svg
                        viewBox="0 0 20 20"
                        fill="none"
                        className="mt-0.5 h-4 w-4 shrink-0 text-accent"
                        aria-hidden="true"
                      >
                        <path
                          d="M4 10.5l3.5 3.5L16 6"
                          stroke="currentColor"
                          strokeWidth="1.8"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href="#contact"
                  data-cursor="Open"
                  className={`mt-8 inline-flex items-center justify-center rounded-full px-6 py-3 text-sm font-medium transition-transform hover:-translate-y-0.5 ${
                    plan.highlight
                      ? "btn-primary"
                      : "border border-line-strong text-ink hover:border-accent/60 hover:text-accent"
                  }`}
                >
                  Choose Plan
                </a>
              </motion.div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.15}>
          <p className="mt-10 text-center text-sm text-ink-dim">
            Need a custom application?{" "}
            <a href="#contact" className="text-accent hover:underline">
              Let&rsquo;s discuss your project →
            </a>
          </p>
        </Reveal>
      </div>
    </section>
  );
}
