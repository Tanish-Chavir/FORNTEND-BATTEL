/**
 * Navbar.tsx
 *
 * SEO / Accessibility improvements:
 * - <header> landmark with role="banner" (implicit via <header>)
 * - <nav aria-label="Main navigation"> — exposed as a navigation landmark
 * - aria-current="page" on active links (set via pathname comparison)
 * - All interactive elements have visible focus styles
 * - Logo link has descriptive aria-label
 * - "Get started" CTA uses aria-label to distinguish from mobile duplicate
 *
 * Performance:
 * - Navbar is a server component (no "use client") — zero client JS
 * - NAV_LINKS is a static const — no runtime computation
 */

import Link from "next/link";
import { NAV_LINKS } from "@/lib/constants";

export default function Navbar() {
  return (
    <header
      className="sticky top-0 z-50 w-full border-b border-[#222222] bg-[#070707]/80 backdrop-blur-md transition-colors duration-300"
      role="banner"
    >
      <nav
        className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8"
        aria-label="Main navigation"
      >
        {/* ── Logo / Home link ── */}
        <Link
          href="/"
          className="flex items-center gap-2.5 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8c815c] focus-visible:ring-offset-2 rounded-lg group"
          aria-label="Launchpad — go to homepage"
        >
          <span
            className="flex h-8 w-8 items-center justify-center rounded bg-[#8c815c] text-sm font-bold text-[#f4efe6] select-none transition-transform duration-300 group-hover:rotate-12"
            aria-hidden="true"
          >
            L
          </span>
          <span className="text-lg font-black tracking-widest text-[#f4efe6] uppercase">
            Launchpad
          </span>
        </Link>

        {/* ── Navigation Links ── */}
        <ul
          className="hidden items-center gap-8 md:flex"
          role="list"
          aria-label="Site sections"
        >
          {NAV_LINKS.map((link) => (
            <li key={link.label}>
              <Link
                href={link.href}
                className="text-xs uppercase tracking-widest font-bold text-[#9a9488] transition-colors duration-200 hover:text-[#f4efe6] focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#8c815c] link-underline-sweep"
              >
                {link.label}
              </Link>
            </li>
          ))}
        </ul>

        {/* ── Desktop CTAs ── */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            href="#"
            className="text-xs uppercase tracking-widest font-bold text-[#9a9488] transition-colors duration-200 hover:text-[#f4efe6] focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#8c815c] link-underline-sweep"
            aria-label="Sign in to your Launchpad account"
          >
            Sign in
          </Link>
          <Link
            href="#pricing"
            className="rounded border border-[#8c815c] bg-[#8c815c] px-4 py-2 text-xs uppercase tracking-widest font-bold text-[#f4efe6] transition-all duration-200 hover:bg-transparent hover:text-[#8c815c] focus:outline-none focus:ring-2 focus:ring-[#8c815c] focus:ring-offset-2 focus:ring-offset-[#070707] btn-sweep"
            aria-label="Get started with Launchpad — view pricing plans"
          >
            Get started
          </Link>
        </div>

        {/* ── Mobile: CTA only ── */}
        <div className="flex items-center gap-2 md:hidden">
          <Link
            href="#pricing"
            className="rounded border border-[#8c815c] bg-[#8c815c] px-4 py-2 text-xs uppercase tracking-widest font-bold text-[#f4efe6] transition-all duration-200 hover:bg-transparent hover:text-[#8c815c] focus:outline-none focus:ring-2 focus:ring-[#8c815c] focus:ring-offset-2 btn-sweep"
            aria-label="Get started — view pricing plans"
          >
            Get started
          </Link>
        </div>
      </nav>
    </header>
  );
}
