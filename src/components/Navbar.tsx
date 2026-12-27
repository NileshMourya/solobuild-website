"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { nav } from "@/lib/content";
import Image from "next/image";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);

    onScroll();

    window.addEventListener("scroll", onScroll, { passive: true });

    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";

    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-[120] transition-all duration-500 ${
          scrolled ? "py-3" : "py-5"
        }`}
      >
        <div
          className={`mx-auto flex max-w-6xl items-center justify-between rounded-full px-4 transition-all duration-500 sm:px-6 ${
            scrolled
              ? "glass mx-4 py-3 sm:mx-auto"
              : "py-2"
          }`}
        >
          {/* Logo added */}
          <a
            href="#home"
            className="flex shrink-0 items-center"
            data-cursor="Home"
          >
            <Image
              src="/logo.png"
              alt="SoloBuild"
              width={300}
              height={120}
              priority
              className="h-16 w-auto object-contain transition-all duration-500 sm:h-20"
            />
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                className="text-sm text-ink-dim transition-colors hover:text-ink"
              >
                {item.label}
              </a>
            ))}
          </nav>

          {/* Desktop CTA */}
          <a
            href="#contact"
            data-cursor="Open"
            className="btn-primary hidden rounded-full px-5 py-2.5 text-sm font-medium transition-transform hover:-translate-y-0.5 md:inline-flex"
          >
            Start a Project →
          </a>

          {/* Mobile Menu Button */}
          <button
            aria-label={open ? "Close menu" : "Open menu"}
            aria-expanded={open}
            onClick={() => setOpen((v) => !v)}
            className="relative z-[130] flex h-10 w-10 shrink-0 flex-col items-center justify-center gap-1.5 md:hidden"
          >
            <motion.span
              animate={
                open
                  ? { rotate: 45, y: 3.5 }
                  : { rotate: 0, y: 0 }
              }
              className="h-[1.5px] w-6 bg-ink"
            />

            <motion.span
              animate={
                open
                  ? { rotate: -45, y: -3.5 }
                  : { rotate: 0, y: 0 }
              }
              className="h-[1.5px] w-6 bg-ink"
            />
          </button>
        </div>
      </header>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="fixed inset-0 z-[110] flex flex-col justify-center bg-bg px-8 md:hidden"
          >
            <div className="field-grid pointer-events-none absolute inset-0" />

            <nav className="relative flex flex-col gap-2">
              {nav.map((item, i) => (
                <motion.a
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    delay: 0.08 * i,
                    duration: 0.4,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  className="font-display py-2.5 text-4xl font-semibold text-ink"
                >
                  {item.label}
                </motion.a>
              ))}

              <motion.a
                href="#contact"
                onClick={() => setOpen(false)}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5, duration: 0.4 }}
                className="btn-primary mt-8 inline-flex w-fit rounded-full px-6 py-3 text-sm font-medium"
              >
                Start a Project →
              </motion.a>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}