"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Loader() {
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const t = setTimeout(() => setLoading(false), reduced ? 0 : 900);
    return () => clearTimeout(t);
  }, []);

  return (
    <AnimatePresence>
      {loading && (
        <motion.div
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, filter: "blur(6px)" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          className="fixed inset-0 z-[300] grid place-items-center bg-bg"
        >
          <div className="flex flex-col items-center gap-4">
            <p className="font-display text-2xl font-semibold tracking-tight">
              Solo<span className="text-accent">Build</span>
            </p>
            <div className="h-px w-32 overflow-hidden bg-line">
              <motion.div
                initial={{ x: "-100%" }}
                animate={{ x: "0%" }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="h-full w-full bg-gradient-to-r from-accent to-accent-2"
              />
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
