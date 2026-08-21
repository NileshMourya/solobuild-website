"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import Reveal from "./Reveal";
import { process } from "@/lib/content";

export default function Process() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.75", "end 0.4"],
  });
  const scaleY = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="process" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow">How We Build</p>
          <h2 className="font-display text-balance mt-4 max-w-xl text-3xl font-semibold sm:text-4xl">
            From Idea to Launch.
          </h2>
        </Reveal>

        <div ref={ref} className="relative mt-16">
          <div className="absolute left-[15px] top-2 bottom-2 w-px bg-line sm:left-1/2" />
          <motion.div
            style={{ scaleY }}
            className="absolute left-[15px] top-2 bottom-2 w-px origin-top bg-gradient-to-b from-accent to-accent-2 sm:left-1/2"
          />

          <div className="flex flex-col gap-12">
            {process.map((step, i) => (
              <Reveal key={step.n} delay={i * 0.05}>
                <div
                  className={`relative flex gap-6 sm:grid sm:grid-cols-2 sm:gap-16 ${
                    i % 2 === 1 ? "" : ""
                  }`}
                >
                  <span className="absolute left-0 top-0 z-10 grid h-8 w-8 place-items-center rounded-full border border-accent/50 bg-bg font-mono text-[11px] text-accent sm:left-1/2 sm:-translate-x-1/2">
                    {step.n}
                  </span>

                  <div
                    className={`pl-14 sm:pl-0 ${
                      i % 2 === 0
                        ? "sm:col-start-1 sm:pr-16 sm:text-right"
                        : "sm:col-start-2 sm:pl-16"
                    }`}
                  >
                    <h3 className="font-display text-xl font-semibold">
                      {step.title}
                    </h3>
                    <p className="mt-2 max-w-sm text-sm text-ink-dim sm:ml-auto">
                      {step.copy}
                    </p>
                  </div>
                  <div className="hidden sm:block" />
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
