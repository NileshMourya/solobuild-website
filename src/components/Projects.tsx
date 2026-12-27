"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import { projects } from "@/lib/content";

function BrowserFrame({ name }: { name: string }) {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-xl border border-line-strong bg-surface-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)]">
      <div className="flex items-center gap-2 border-b border-line bg-surface px-4 py-3">
        <span className="h-2.5 w-2.5 rounded-full bg-[#ff5f57]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#febc2e]" />
        <span className="h-2.5 w-2.5 rounded-full bg-[#28c840]" />
        <div className="ml-3 flex-1 truncate rounded-md bg-bg/70 px-3 py-1 font-mono text-[11px] text-ink-faint">
          {name}
        </div>
      </div>
      <div className="relative aspect-[16/10] w-full bg-[linear-gradient(135deg,#0c0e13,#161a24)] p-6">
        <div className="field-grid absolute inset-0 opacity-40" />
        <div className="relative flex h-full flex-col justify-between">
          <div className="flex gap-2">
            <div className="h-2 w-16 rounded-full bg-line-strong" />
            <div className="h-2 w-10 rounded-full bg-line-strong" />
            <div className="h-2 w-10 rounded-full bg-line-strong" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="col-span-2 h-24 rounded-lg border border-line bg-accent-soft" />
            <div className="h-24 rounded-lg border border-line bg-white/5" />
          </div>
          <div className="grid grid-cols-3 gap-3">
            <div className="h-14 rounded-lg border border-line bg-white/5" />
            <div className="h-14 rounded-lg border border-line bg-white/5" />
            <div className="h-14 rounded-lg border border-line bg-white/5" />
          </div>
        </div>
      </div>
    </div>
  );
}

function PhoneFrame({ name }: { name: string }) {
  return (
    <div className="relative mx-auto h-[320px] w-[170px] rounded-[2rem] border-[6px] border-surface-2 bg-surface-2 shadow-[0_30px_80px_-20px_rgba(0,0,0,0.7)] sm:h-[380px] sm:w-[200px]">
      <div className="absolute left-1/2 top-1.5 z-10 h-4 w-16 -translate-x-1/2 rounded-full bg-bg" />
      <div className="relative h-full w-full overflow-hidden rounded-[1.6rem] bg-[linear-gradient(160deg,#0c0e13,#171b26)] p-3">
        <div className="field-grid absolute inset-0 opacity-30" />
        <div className="relative flex h-full flex-col gap-2 pt-6">
          <p className="truncate text-center font-mono text-[9px] text-ink-faint">{name}</p>
          <div className="h-20 rounded-lg border border-line bg-accent-soft" />
          <div className="h-8 rounded-lg border border-line bg-white/5" />
          <div className="h-8 rounded-lg border border-line bg-white/5" />
          <div className="mt-auto grid grid-cols-4 gap-2 pb-1">
            {[0, 1, 2, 3].map((i) => (
              <div key={i} className="h-6 rounded-md border border-line bg-white/5" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="relative py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow">Selected Work</p>
          <h2 className="font-display text-balance mt-4 max-w-xl text-3xl font-semibold sm:text-4xl">
            Real Products. Real Business Requirements.
          </h2>
          <p className="mt-4 max-w-lg text-ink-dim">
            Built to perform - every project below is live and shipped for a
            real client.
          </p>
        </Reveal>

        <div className="mt-16 flex flex-col gap-24 sm:gap-32">
          {projects.map((p, i) => (
            <Reveal key={p.name} delay={0.05}>
              <a
                href={p.href}
                target="_blank"
                rel="noopener noreferrer"
                data-cursor="View"
                className={`group grid items-center gap-10 lg:grid-cols-2 lg:gap-16 ${
                  i % 2 === 1 ? "lg:[&>*:first-child]:order-2" : ""
                }`}
              >
                <div>
                  <span className="font-mono text-xs text-ink-faint">
                    PROJECT {p.n}
                  </span>
                  <h3 className="font-display mt-3 text-3xl font-semibold sm:text-4xl">
                    {p.name}
                  </h3>
                  <p className="eyebrow mt-2 normal-case tracking-normal text-accent">
                    {p.tag}
                  </p>
                  <p className="mt-5 max-w-md text-ink-dim">{p.desc}</p>
                  <p className="mt-4 font-mono text-xs text-ink-faint">
                    {p.stack}
                  </p>
                  <span className="mt-7 inline-flex items-center gap-2 text-sm font-medium text-ink transition-colors group-hover:text-accent">
                    View Case Study
                    <motion.span
                      className="inline-block"
                      initial={false}
                      animate={{ x: 0 }}
                      whileHover={{ x: 4 }}
                    >
                      →
                    </motion.span>
                  </span>
                </div>

                <motion.div
                  whileHover={{ scale: 1.02 }}
                  transition={{ type: "spring", stiffness: 220, damping: 20 }}
                  className="flex justify-center"
                >
                  {p.frame === "phone" ? (
                    <PhoneFrame name={p.name} />
                  ) : (
                    <BrowserFrame name={new URL(p.href).hostname} />
                  )}
                </motion.div>
              </a>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
