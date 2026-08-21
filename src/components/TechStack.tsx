"use client";

import Reveal from "./Reveal";
import { techStack } from "@/lib/content";

export default function TechStack() {
  const loop = [...techStack, ...techStack];

  return (
    <section className="relative border-y border-line py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <p className="eyebrow">Under the Hood</p>
          <h2 className="font-display mt-4 text-2xl font-semibold sm:text-3xl">
            Built With Modern Technology.
          </h2>
        </Reveal>
      </div>

      <div className="relative mt-12 overflow-hidden">
        <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-gradient-to-r from-bg to-transparent sm:w-32" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-gradient-to-l from-bg to-transparent sm:w-32" />
        <div className="marquee-track flex w-max gap-4">
          {loop.map((tech, i) => (
            <div
              key={`${tech}-${i}`}
              className="group flex shrink-0 items-center gap-2 rounded-full border border-line px-6 py-3 text-sm text-ink-dim transition-all duration-300 hover:border-accent/50 hover:text-ink"
            >
              <span className="h-1.5 w-1.5 rounded-full bg-ink-faint transition-colors group-hover:bg-accent" />
              <span className="font-mono">{tech}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
