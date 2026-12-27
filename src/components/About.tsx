"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";

const labels = ["React", "Next.js", "Node.js", "React Native", "API", "MongoDB"];

export default function About() {
  return (
    <section id="about" className="relative border-t border-line py-24 sm:py-32">
      <div className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-16 px-6 lg:grid-cols-2">
        <Reveal>
          <p className="eyebrow">About</p>
          <h2 className="font-display text-balance mt-4 text-3xl font-semibold sm:text-4xl">
            The Developer Behind SoloBuild
          </h2>
          <p className="mt-6 text-ink-dim">
            I&rsquo;m a full-stack web and mobile app developer focused on
            building production-ready digital products using React, Next.js,
            React Native, Node.js and modern web technologies.
          </p>
          <p className="mt-4 text-ink-dim">
            I work closely with founders and businesses to design, build and
            ship secure, scalable products - with a strong focus on clean
            architecture, performance and real business outcomes.
          </p>
          <ul className="mt-8 grid grid-cols-2 gap-3 text-sm text-ink-dim">
            {[
              "Real-world project experience",
              "Full-stack development",
              "UI/UX focus",
              "Performance-first builds",
              "Clean architecture",
              "Business-focused solutions",
            ].map((item) => (
              <li key={item} className="flex items-center gap-2">
                <span className="h-1 w-1 rounded-full bg-accent" />
                {item}
              </li>
            ))}
          </ul>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="perspective-container relative mx-auto h-[340px] w-full max-w-md">
            <motion.div
              initial={{ rotateY: -8, rotateX: 6 }}
              whileInView={{ rotateY: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
              style={{ transformStyle: "preserve-3d" }}
              className="relative h-full w-full"
            >
              <div className="glass absolute left-1/2 top-1/2 h-52 w-72 -translate-x-1/2 -translate-y-1/2 rounded-2xl p-5 shadow-[0_40px_100px_-30px_rgba(0,0,0,0.8)]">
                <div className="flex gap-1.5">
                  <span className="h-2 w-2 rounded-full bg-[#ff5f57]" />
                  <span className="h-2 w-2 rounded-full bg-[#febc2e]" />
                  <span className="h-2 w-2 rounded-full bg-[#28c840]" />
                </div>
                <div className="mt-5 space-y-2">
                  <div className="h-2 w-4/5 rounded-full bg-line-strong" />
                  <div className="h-2 w-3/5 rounded-full bg-line-strong" />
                  <div className="h-2 w-2/3 rounded-full bg-accent-soft" />
                  <div className="h-2 w-1/2 rounded-full bg-line-strong" />
                </div>
              </div>

              {labels.map((label, i) => {
                const positions = [
                  "left-2 top-4",
                  "right-0 top-10",
                  "left-0 bottom-16",
                  "right-4 bottom-6",
                  "left-1/2 -top-2 -translate-x-1/2",
                  "right-1/3 bottom-0",
                ];
                return (
                  <motion.div
                    key={label}
                    className={`drift glass absolute rounded-lg px-3 py-1.5 ${positions[i]}`}
                    style={{ animationDelay: `${i * 0.5}s`, transform: "translateZ(40px)" }}
                    initial={{ opacity: 0 }}
                    whileInView={{ opacity: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + i * 0.08, duration: 0.5 }}
                  >
                    <span className="font-mono text-[10px] text-ink-dim">{label}</span>
                  </motion.div>
                );
              })}
            </motion.div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
