"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { testimonials } from "@/lib/content";

export default function Testimonials() {
  return (
    <section className="relative border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <p className="eyebrow">Client Testimonials</p>
          <h2 className="font-display text-balance mx-auto mt-4 max-w-2xl text-3xl font-semibold sm:text-4xl">
            Built on Trust, Delivered Through Outcomes.
          </h2>
          <p className="mx-auto mt-4 max-w-xl text-ink-dim">
            SoloBuild is trusted by founders and small businesses for
            structured development, clear communication, and goal-focused
            delivery.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {testimonials.map((t, i) => (
            <Reveal key={t.name} delay={i * 0.08}>
              <motion.figure
                whileHover={{ y: -4 }}
                transition={{ type: "spring", stiffness: 240, damping: 20 }}
                className="relative h-full rounded-2xl border border-line bg-surface p-8"
              >
                <span className="font-display absolute left-7 top-4 text-6xl text-line-strong">
                  &ldquo;
                </span>
                <blockquote className="relative mt-6 text-ink-dim">
                  {t.quote}
                </blockquote>
                <figcaption className="mt-6 border-t border-line pt-5">
                  <p className="font-medium text-ink">{t.name}</p>
                  <p className="text-sm text-ink-dim">
                    {t.role} - {t.company}
                  </p>
                </figcaption>
              </motion.figure>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
