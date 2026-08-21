"use client";

import { motion } from "framer-motion";
import HeroCore from "./HeroCore";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pb-16 pt-36 sm:pt-44">
      <div className="field-grid pointer-events-none absolute inset-0" />
      <div className="noise pointer-events-none absolute inset-0" />
      <div
        className="pointer-events-none absolute -top-40 left-1/2 h-[520px] w-[900px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{ background: "radial-gradient(closest-side, rgba(79,125,255,0.16), transparent)" }}
      />

      <div className="relative mx-auto max-w-6xl px-6">
        <div className="mx-auto max-w-3xl text-center">
          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="eyebrow"
          >
            SoloBuild — Digital Product Studio
          </motion.p>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="font-display text-balance mt-6 text-4xl font-semibold leading-[1.08] sm:text-6xl"
          >
            We Build{" "}
            <span className="grad-text">Digital Products</span> That Move
            Businesses Forward.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="text-balance mx-auto mt-6 max-w-xl text-base text-ink-dim sm:text-lg"
          >
            SoloBuild designs and develops high-performance websites, web
            applications, mobile apps, dashboards and custom software for
            businesses, startups and founders.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.34, ease: [0.16, 1, 0.3, 1] }}
            className="mt-9 flex flex-wrap items-center justify-center gap-4"
          >
            <a
              href="#contact"
              data-cursor="Open"
              className="btn-primary rounded-full px-7 py-3.5 text-sm font-medium transition-transform hover:-translate-y-0.5"
            >
              Start a Project →
            </a>
            <a
              href="#projects"
              data-cursor="View"
              className="rounded-full border border-line-strong px-7 py-3.5 text-sm font-medium text-ink transition-colors hover:border-accent/60 hover:text-accent"
            >
              Explore Our Work
            </a>
          </motion.div>

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.5 }}
            className="eyebrow mt-8"
          >
            Web • Mobile • Full Stack • APIs • Custom Software
          </motion.p>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        >
          <HeroCore />
        </motion.div>
      </div>
    </section>
  );
}
