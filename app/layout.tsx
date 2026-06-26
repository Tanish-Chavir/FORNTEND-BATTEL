import type { Metadata, Viewport } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

// ─── Fonts ─────────────────────────────────────────────────────────────────────
const inter = Inter({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
  preload: true,
});

const outfit = Outfit({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-display",
  preload: true,
});

// ─── Viewport (separate export — Next.js 14+ requirement) ─────────────────────
export const viewport: Viewport = {
  themeColor: "#8c815c",          // gold — matches brand accent
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,                // allow zoom for accessibility
};

// ─── Metadata ─────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL("https://launchpad.io"),
  title: {
    default: "Launchpad — AI Automation Platform Built for Scale",
    template: "%s | Launchpad",
  },
  description:
    "Launchpad automates repetitive workflows with AI, delivers real-time analytics, and scales to millions of runs. Trusted by 12,000+ teams. Start free, no credit card required.",
  keywords: [
    "AI automation platform",
    "workflow automation",
    "SaaS platform",
    "no-code automation",
    "AI workflows",
    "business automation",
    "developer tools",
    "enterprise automation",
  ],
  authors: [{ name: "Launchpad, Inc.", url: "https://launchpad.io" }],
  creator: "Launchpad, Inc.",
  publisher: "Launchpad, Inc.",
  alternates: {
    canonical: "https://launchpad.io",
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://launchpad.io",
    siteName: "Launchpad",
    title: "Launchpad — AI Automation Platform Built for Scale",
    description:
      "Automate busywork with AI. Build multi-step workflows, monitor real-time analytics, and scale to millions of runs. Trusted by 12,000+ teams worldwide.",
    images: [
      {
        url: "/og-image.png",         // 1200×630
        width: 1200,
        height: 630,
        alt: "Launchpad AI automation dashboard — workflow builder and real-time analytics",
        type: "image/png",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    site: "@launchpadhq",
    creator: "@launchpadhq",
    title: "Launchpad — AI Automation Platform Built for Scale",
    description:
      "Automate busywork with AI. Build multi-step workflows in minutes, not months.",
    images: [
      {
        url: "/og-image.png",
        alt: "Launchpad AI automation dashboard",
      },
    ],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
    apple: [
      { url: "/apple-touch-icon.png", sizes: "180x180" },
    ],
  },
  manifest: "/manifest.json",
  applicationName: "Launchpad",
  category: "business",
};

// ─── JSON-LD Structured Data ──────────────────────────────────────────────────
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Launchpad",
  applicationCategory: "BusinessApplication",
  operatingSystem: "Web",
  description:
    "AI automation platform that helps teams eliminate repetitive workflows, surface real-time insights, and scale to millions of automation runs.",
  url: "https://launchpad.io",
  offers: [
    {
      "@type": "Offer",
      name: "Basic",
      price: "0",
      priceCurrency: "USD",
      description: "Free plan for solo builders",
    },
    {
      "@type": "Offer",
      name: "Pro",
      price: "49",
      priceCurrency: "USD",
      description: "For growing teams — unlimited workflows",
    },
    {
      "@type": "Offer",
      name: "Enterprise",
      price: "199",
      priceCurrency: "USD",
      description: "Dedicated support and controls for large organizations",
    },
  ],
  aggregateRating: {
    "@type": "AggregateRating",
    ratingValue: "4.9",
    reviewCount: "2400",
    bestRating: "5",
    worstRating: "1",
  },
};

// ─── Root Layout ──────────────────────────────────────────────────────────────
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${outfit.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-screen bg-[#070707] font-sans text-[#f4efe6] antialiased">
        {/* Skip-to-content link */}
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[9999] focus:rounded focus:bg-[#8c815c] focus:px-4 focus:py-2 focus:text-xs focus:font-black focus:uppercase focus:tracking-widest focus:text-[#f4efe6] focus:shadow-lg focus:outline-none"
        >
          Skip to main content
        </a>

        {children}
      </body>
    </html>
  );
}
