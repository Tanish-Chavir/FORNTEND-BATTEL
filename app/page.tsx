/**
 * app/page.tsx — Home page
 *
 * Performance strategy — fast Time to Interactive (TTI):
 * ──────────────────────────────────────────────────────
 * Above the fold (Hero + Navbar + Loader):
 *   Imported synchronously — critical for LCP (Largest Contentful Paint).
 *   These components are server-rendered and hydrated immediately.
 *
 * Below the fold (Features, Pricing, Testimonials, Footer):
 *   Imported with next/dynamic (React.lazy wrapper) + { ssr: true }.
 *   - ssr: true  → Still server-rendered (important for SEO & crawlability).
 *   - loading: () → Lightweight dark placeholder shown during JS hydration gap.
 *                   Prevents layout shift (CLS) by reserving height.
 */

import dynamic from "next/dynamic";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import PageLoader from "@/components/PageLoader";
import MarqueeSection from "@/components/MarqueeSection";

// ── Dark Placeholder Skeleton (prevents CLS) ──────────────────────────────────
function SectionSkeleton({ height = "h-64" }: { height?: string }) {
  return (
    <div
      className={`${height} w-full animate-pulse bg-[#0c0c0c] border-b border-[#222222]`}
      aria-hidden="true"
    />
  );
}

// ── Dynamically imported — code-split, SSR preserved ──────────────────────────
const FeaturesSection = dynamic(
  () => import("@/components/FeaturesSection"),
  {
    ssr: true,
    loading: () => <SectionSkeleton height="h-[640px]" />,
  }
);

const PricingSection = dynamic(
  () => import("@/components/PricingSection"),
  {
    ssr: true,
    loading: () => <SectionSkeleton height="h-[560px]" />,
  }
);

const TestimonialsSection = dynamic(
  () => import("@/components/TestimonialsSection"),
  {
    ssr: true,
    loading: () => <SectionSkeleton height="h-96" />,
  }
);

const Footer = dynamic(
  () => import("@/components/Footer"),
  {
    ssr: true,
    loading: () => <SectionSkeleton height="h-64" />,
  }
);

// ─── Page ──────────────────────────────────────────────────────────────────────
export default function Home() {
  return (
    <>
      {/* ── Initial Load Wipe & Scroll Reveals ── */}
      <PageLoader />

      {/* ── Header Navbar ── */}
      <Navbar />

      {/* ── Main content area ── */}
      <main id="main-content" tabIndex={-1} className="relative overflow-hidden">
        {/* Structural vertical guidelines in the background */}
        <div className="absolute left-1/2 top-0 bottom-0 w-px bg-[#222222]/15 -translate-x-1/2 pointer-events-none hidden lg:block -z-10" />
        <div className="absolute left-1/4 top-0 bottom-0 w-px bg-[#222222]/5 -translate-x-1/2 pointer-events-none hidden lg:block -z-10" />
        <div className="absolute left-3/4 top-0 bottom-0 w-px bg-[#222222]/5 -translate-x-1/2 pointer-events-none hidden lg:block -z-10" />

        {/* Above-the-fold */}
        <HeroSection />

        {/* Infinite marquee ticker divider */}
        <MarqueeSection />

        {/* Below-the-fold */}
        <FeaturesSection />
        <PricingSection />
        <TestimonialsSection />
      </main>

      {/* ── Footer ── */}
      <Footer />
    </>
  );
}
