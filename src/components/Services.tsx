"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { services } from "@/lib/content";

export default function Services() {
  return (
    <section id="services" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow">What We Build</p>
          <h2 className="font-display text-balance mt-4 max-w-xl text-3xl font-semibold sm:text-4xl">
            We Build More Than Websites.
          </h2>
          <p className="mt-4 max-w-lg text-ink-dim">
            From business websites to complete digital platforms, SoloBuild
            handles the technology behind your product.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => (
            <Reveal key={s.n} delay={i * 0.06}>
              <motion.div
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 260, damping: 20 }}
                className="group relative h-full overflow-hidden bg-surface p-7 sm:p-8"
              >
                <div className="pointer-events-none absolute inset-0 origin-top-left scale-0 rounded-none bg-[radial-gradient(circle_at_20%_0%,rgba(79,125,255,0.16),transparent_60%)] transition-transform duration-500 group-hover:scale-100" />
                <div className="relative flex items-start justify-between">
                  <span className="font-mono text-sm text-ink-faint transition-colors group-hover:text-accent">
                    {s.n}
                  </span>
                  <motion.span
                    initial={false}
                    className="text-ink-faint transition-all duration-300 group-hover:translate-x-1 group-hover:text-accent"
                    aria-hidden="true"
                  >
                    →
                  </motion.span>
                </div>
                <h3 className="font-display relative mt-8 text-xl font-semibold">
                  {s.title}
                </h3>
                <p className="relative mt-3 text-sm leading-relaxed text-ink-dim">
                  {s.copy}
                </p>
              </motion.div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
