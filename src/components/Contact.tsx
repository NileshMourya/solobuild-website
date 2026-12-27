"use client";

import { useState, type FormEvent } from "react";
import { motion, AnimatePresence } from "framer-motion";
import Reveal from "./Reveal";
import { contact, projectTypes } from "@/lib/content";

const fieldClass =
  "peer w-full rounded-lg border border-line-strong bg-surface px-4 pb-2.5 pt-5 text-sm text-ink outline-none transition-colors focus:border-accent";
const labelClass =
  "pointer-events-none absolute left-4 top-4 text-sm text-ink-dim transition-all duration-200 peer-focus:top-2 peer-focus:text-xs peer-focus:text-accent peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-xs";

export default function Contact() {
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = new FormData(e.currentTarget);
    const name = form.get("name");
    const email = form.get("email");
    const phone = form.get("phone");
    const type = form.get("type");
    const budget = form.get("budget");
    const description = form.get("description");

    const body = [
      `Name: ${name}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Project Type: ${type}`,
      `Budget: ${budget}`,
      "",
      "Project Description:",
      description,
    ].join("\n");

    const mailto = `mailto:${contact.email}?subject=${encodeURIComponent(
      `New Project Inquiry - ${name}`
    )}&body=${encodeURIComponent(body)}`;

    window.location.href = mailto;
    setSent(true);
  }

  return (
    <section id="contact" className="relative border-t border-line py-24 sm:py-32">
      <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_60%_50%_at_50%_0%,rgba(79,125,255,0.1),transparent)]" />
      <div className="mx-auto max-w-6xl px-6">
        <Reveal className="text-center">
          <p className="eyebrow">Contact</p>
          <h2 className="font-display text-balance mx-auto mt-4 max-w-xl text-3xl font-semibold sm:text-4xl">
            Have an Idea? Let&rsquo;s Build It.
          </h2>
          <p className="mt-4 text-ink-dim">
            Tell us what you&rsquo;re building. We&rsquo;ll figure out the
            technology.
          </p>
        </Reveal>

        <div className="mt-14 grid grid-cols-1 gap-12 lg:grid-cols-5">
          <Reveal delay={0.05} className="lg:col-span-3">
            <div className="relative rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <AnimatePresence mode="wait">
                {sent ? (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="flex min-h-[360px] flex-col items-center justify-center text-center"
                  >
                    <motion.div
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      transition={{ type: "spring", stiffness: 260, damping: 16, delay: 0.1 }}
                      className="grid h-14 w-14 place-items-center rounded-full bg-accent-soft text-accent"
                    >
                      <svg viewBox="0 0 20 20" fill="none" className="h-7 w-7">
                        <path
                          d="M4 10.5l3.5 3.5L16 6"
                          stroke="currentColor"
                          strokeWidth="2"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                      </svg>
                    </motion.div>
                    <p className="font-display mt-5 text-xl font-semibold">
                      Opening Your Email App
                    </p>
                    <p className="mt-2 max-w-xs text-sm text-ink-dim">
                      Your message is ready to send to {contact.email}. If
                      nothing opened, email us directly.
                    </p>
                    <button
                      onClick={() => setSent(false)}
                      className="mt-6 text-sm text-accent hover:underline"
                    >
                      ← Back to form
                    </button>
                  </motion.div>
                ) : (
                  <motion.form
                    key="form"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    onSubmit={handleSubmit}
                    className="grid grid-cols-1 gap-5 sm:grid-cols-2"
                  >
                    <div className="relative">
                      <input
                        required
                        name="name"
                        id="name"
                        placeholder=" "
                        className={fieldClass}
                      />
                      <label htmlFor="name" className={labelClass}>
                        Name
                      </label>
                    </div>
                    <div className="relative">
                      <input
                        required
                        type="email"
                        name="email"
                        id="email"
                        placeholder=" "
                        className={fieldClass}
                      />
                      <label htmlFor="email" className={labelClass}>
                        Email
                      </label>
                    </div>
                    <div className="relative">
                      <input
                        name="phone"
                        id="phone"
                        placeholder=" "
                        className={fieldClass}
                      />
                      <label htmlFor="phone" className={labelClass}>
                        Phone
                      </label>
                    </div>
                    <div className="relative">
                      <select
                        required
                        name="type"
                        id="type"
                        defaultValue=""
                        className={`${fieldClass} appearance-none`}
                      >
                        <option value="" disabled hidden />
                        {projectTypes.map((t) => (
                          <option key={t} value={t} className="bg-surface">
                            {t}
                          </option>
                        ))}
                      </select>
                      <label htmlFor="type" className="absolute left-4 top-2 text-xs text-accent">
                        Project Type
                      </label>
                    </div>
                    <div className="relative sm:col-span-2">
                      <input
                        name="budget"
                        id="budget"
                        placeholder=" "
                        className={fieldClass}
                      />
                      <label htmlFor="budget" className={labelClass}>
                        Budget (optional)
                      </label>
                    </div>
                    <div className="relative sm:col-span-2">
                      <textarea
                        required
                        name="description"
                        id="description"
                        placeholder=" "
                        rows={4}
                        className={`${fieldClass} resize-none`}
                      />
                      <label htmlFor="description" className={labelClass}>
                        Project Description
                      </label>
                    </div>
                    <button
                      type="submit"
                      data-cursor="Open"
                      className="btn-primary mt-1 inline-flex items-center justify-center gap-2 rounded-full px-7 py-3.5 text-sm font-medium transition-transform hover:-translate-y-0.5 sm:col-span-2"
                    >
                      Start My Project →
                    </button>
                  </motion.form>
                )}
              </AnimatePresence>
            </div>
          </Reveal>

          <Reveal delay={0.15} className="lg:col-span-2">
            <div className="flex h-full flex-col justify-between gap-8 rounded-2xl border border-line bg-surface p-6 sm:p-8">
              <div className="space-y-6">
                <div>
                  <p className="eyebrow">Location</p>
                  <p className="mt-1 text-ink">{contact.location}</p>
                </div>
                <div>
                  <p className="eyebrow">Email</p>
                  <a
                    href={`mailto:${contact.email}`}
                    className="mt-1 block text-ink transition-colors hover:text-accent"
                  >
                    {contact.email}
                  </a>
                </div>
                <div>
                  <p className="eyebrow">Phone</p>
                  <a
                    href={contact.phoneHref}
                    className="mt-1 block text-ink transition-colors hover:text-accent"
                  >
                    {contact.phone}
                  </a>
                </div>
              </div>

              <div className="flex flex-wrap gap-3">
                <a
                  href={contact.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line-strong px-4 py-2 text-xs text-ink-dim transition-colors hover:border-accent/60 hover:text-accent"
                >
                  LinkedIn
                </a>
                <a
                  href={contact.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-full border border-line-strong px-4 py-2 text-xs text-ink-dim transition-colors hover:border-accent/60 hover:text-accent"
                >
                  WhatsApp
                </a>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
