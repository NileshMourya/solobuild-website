"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "framer-motion";

export default function Counter({ value }: { value: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.6 });
  const numeric = parseInt(value.replace(/\D/g, ""), 10);
  const [display, setDisplay] = useState(Number.isFinite(numeric) ? 0 : null);

  useEffect(() => {
    if (!inView || display === null) return;
    const duration = 900;
    const start = performance.now();
    let frame: number;
    const tick = (now: number) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(eased * numeric));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView]);

  return (
    <motion.span ref={ref} className="font-display text-4xl sm:text-5xl font-semibold text-ink">
      {display === null ? value : `${display}${value.replace(/^[0-9]+/, "")}`}
    </motion.span>
  );
}
