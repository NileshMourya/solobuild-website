import type { Metadata } from "next";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import WhatsAppButton from "@/components/WhatsAppButton";
import MobileCTA from "@/components/MobileCTA";

// Font loading note:
// This sandbox has no outbound access to fonts.googleapis.com, so the
// build here uses system font stacks defined in globals.css (--font-display,
// --font-sans, --font-mono) instead of next/font/google. On a machine with
// normal internet access (Vercel, your own laptop, CI), swap the three
// `var(--font-*)` fallback stacks in globals.css for the real Space
// Grotesk / Inter / JetBrains Mono via next/font/google — see the commented
// example at the bottom of globals.css.

const siteUrl = "https://www.solobuild.in";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: "SoloBuild — Web, Mobile & Custom Software Development",
  description:
    "SoloBuild builds modern websites, web applications, mobile apps and custom software for businesses, startups and founders.",
  keywords: [
    "SoloBuild",
    "web development",
    "mobile app development",
    "React Native developer",
    "Next.js developer",
    "custom software development India",
    "full stack developer Mumbai",
  ],
  authors: [{ name: "Nilesh Mourya" }],
  alternates: { canonical: siteUrl },
  openGraph: {
    title: "SoloBuild — Web, Mobile & Custom Software Development",
    description:
      "SoloBuild designs and develops high-performance websites, web applications, mobile apps, dashboards and custom software.",
    url: siteUrl,
    siteName: "SoloBuild",
    images: [{ url: "/og-image.png", width: 1200, height: 630, alt: "SoloBuild" }],
    locale: "en_IN",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "SoloBuild — Web, Mobile & Custom Software Development",
    description:
      "SoloBuild designs and develops high-performance websites, web applications, mobile apps and custom software.",
    images: ["/og-image.png"],
  },
  icons: {
    icon: "/favicon.ico",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ProfessionalService",
    name: "SoloBuild",
    url: siteUrl,
    email: "nileshmourya1204@gmail.com",
    telephone: "+91-9322701690",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Mumbai",
      addressRegion: "Maharashtra",
      addressCountry: "IN",
    },
    sameAs: ["https://www.linkedin.com/in/nilesh-mourya-16006027b/"],
    description:
      "SoloBuild builds websites, web applications, mobile apps, dashboards and custom software for businesses, startups and founders.",
  };

  return (
    <html lang="en">
      <body className="antialiased bg-bg text-ink font-sans">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        <a
          href="#main"
          className="fixed left-4 top-4 z-[300] -translate-y-24 focus:translate-y-0 transition-transform rounded-full bg-ink text-bg px-4 py-2 text-sm font-medium"
        >
          Skip to content
        </a>
        <CustomCursor />
        {children}
        <WhatsAppButton />
        <MobileCTA />
      </body>
    </html>
  );
}
