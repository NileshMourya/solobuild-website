"use client";

import Reveal from "./Reveal";
import Counter from "./Counter";
import { whySolobuild, stats } from "@/lib/content";

export default function WhySoloBuild() {
  return (
    <section className="relative border-t border-line py-24 sm:py-32">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal>
          <p className="eyebrow">Why SoloBuild</p>
          <h2 className="font-display text-balance mt-4 max-w-xl text-3xl font-semibold sm:text-4xl">
            Why Build With SoloBuild?
          </h2>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-x-12">
          {whySolobuild.map((item, i) => (
            <Reveal key={item.title} delay={i * 0.05}>
              <div className="border-l border-line pl-5">
                <h3 className="font-display text-lg font-semibold">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-dim">
                  {item.copy}
                </p>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="glass mt-20 grid grid-cols-2 gap-8 rounded-2xl p-8 sm:grid-cols-4 sm:p-10">
            {stats.map((s) => (
              <div key={s.label}>
                <Counter value={s.value} />
                <p className="mt-2 text-xs text-ink-dim sm:text-sm">{s.label}</p>
              </div>
            ))}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
