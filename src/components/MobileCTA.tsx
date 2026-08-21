"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function MobileCTA() {
  const [show, setShow] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("home");
    const onScroll = () => {
      const threshold = hero ? hero.offsetHeight * 0.85 : 480;
      setShow(window.scrollY > threshold);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ y: 80, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 80, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[140] p-3 sm:hidden"
        >
          <a
            href="#contact"
            className="flex items-center justify-center gap-2 rounded-full bg-ink py-3.5 text-center font-medium text-bg shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
          >
            Let&rsquo;s Build Your Idea
            <span aria-hidden="true">→</span>
          </a>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
