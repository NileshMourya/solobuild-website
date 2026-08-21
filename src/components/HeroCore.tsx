"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

const nodes = [
  { label: "WEB", angle: 0 },
  { label: "MOBILE", angle: 60 },
  { label: "API", angle: 120 },
  { label: "DATABASE", angle: 180 },
  { label: "CLOUD", angle: 240 },
  { label: "ANALYTICS", angle: 300 },
];

export default function HeroCore() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    // eslint-disable-next-line react-hooks/set-state-in-effect -- one-time client capability check, not a render loop
    setReduced(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const el = wrapRef.current;
    if (!el) return;
    const onMove = (e: PointerEvent) => {
      const rect = el.getBoundingClientRect();
      const px = (e.clientX - rect.left) / rect.width - 0.5;
      const py = (e.clientY - rect.top) / rect.height - 0.5;
      setTilt({ x: py * -10, y: px * 14 });
    };
    window.addEventListener("pointermove", onMove);
    return () => window.removeEventListener("pointermove", onMove);
  }, [reduced]);

  return (
    <div
      ref={wrapRef}
      className="perspective-container relative mx-auto flex h-[380px] w-full max-w-[520px] items-center justify-center sm:h-[460px]"
    >
      <motion.div
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ type: "spring", stiffness: 60, damping: 14 }}
        className="orbit-scene relative flex h-full w-full items-center justify-center"
        style={{ transformStyle: "preserve-3d" }}
      >
        {/* ambient rings */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-[300px] w-[300px] -translate-x-1/2 -translate-y-1/2 sm:h-[360px] sm:w-[360px]">
          <div className="ring-a absolute inset-0 rounded-full border border-accent/25" />
          <div className="ring-b absolute inset-6 rounded-full border border-accent-2/20" />
        </div>

        {/* core */}
        <div className="core-pulse relative z-10 grid h-28 w-28 place-items-center rounded-3xl border border-line-strong bg-gradient-to-br from-[#12162080] to-[#05060890] backdrop-blur-xl sm:h-32 sm:w-32">
          <span className="font-display text-2xl font-semibold text-ink">SB</span>
        </div>

        {/* orbiting nodes */}
        {nodes.map((node, i) => {
          const radius = 190;
          const rad = (node.angle * Math.PI) / 180;
          const x = Math.cos(rad) * radius;
          const y = Math.sin(rad) * radius * 0.42;
          const z = Math.sin(rad) * 60;
          return (
            <motion.div
              key={node.label}
              className="drift glass absolute z-20 rounded-xl px-3 py-1.5"
              style={{
                transform: `translate3d(${x}px, ${y}px, ${z}px)`,
                animationDelay: `${i * 0.4}s`,
              }}
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + i * 0.12, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
            >
              <span className="font-mono text-[10px] tracking-wider text-ink-dim">
                {node.label}
              </span>
            </motion.div>
          );
        })}
      </motion.div>

      {/* radial glow beneath */}
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(circle_at_50%_55%,rgba(79,125,255,0.16),transparent_60%)]" />
    </div>
  );
}
