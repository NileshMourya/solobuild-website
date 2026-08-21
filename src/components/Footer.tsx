import { contact, nav } from "@/lib/content";

const serviceLinks = [
  "Web Development",
  "Mobile Apps",
  "Web Applications",
  "API Development",
  "Custom Software",
];

export default function Footer() {
  return (
    <footer className="relative border-t border-line pt-16">
      <div className="field-grid pointer-events-none absolute inset-0 opacity-40" />
      <div className="relative mx-auto max-w-6xl px-6 pb-10">
        <div className="grid grid-cols-1 gap-12 sm:grid-cols-2 lg:grid-cols-4">
          <div className="lg:col-span-2">
            <p className="font-display text-xl font-semibold">
              Solo<span className="text-accent">Build</span>
            </p>
            <p className="mt-4 max-w-xs text-sm text-ink-dim">
              Building digital products for the modern business.
            </p>
          </div>

          <div>
            <p className="eyebrow">Navigation</p>
            <ul className="mt-4 space-y-2.5">
              {nav.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="text-sm text-ink-dim transition-colors hover:text-ink"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className="eyebrow">Services</p>
            <ul className="mt-4 space-y-2.5">
              {serviceLinks.map((s) => (
                <li key={s} className="text-sm text-ink-dim">
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-line pt-8 sm:flex-row">
          <p className="text-xs text-ink-faint">
            © 2026 SoloBuild. All rights reserved.
          </p>
          <div className="flex gap-5 text-xs text-ink-dim">
            <a href={contact.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              LinkedIn
            </a>
            <a href={contact.whatsappHref} target="_blank" rel="noopener noreferrer" className="hover:text-ink">
              WhatsApp
            </a>
            <a href={`mailto:${contact.email}`} className="hover:text-ink">
              Email
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
