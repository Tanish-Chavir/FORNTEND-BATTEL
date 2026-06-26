/**
 * Footer.tsx — Server Component
 *
 * SEO / Accessibility improvements:
 * - <footer> has implicit role="contentinfo" — exposed as a landmark
 * - Social link SVGs are aria-hidden (the Link's aria-label carries meaning)
 * - Copyright year is a build-time constant (not runtime new Date())
 *   → avoids hydration mismatch and eliminates a runtime computation
 * - Footer nav columns use <nav> with distinct aria-labels per category
 * - Link text is descriptive — crawlers can follow and index all links
 *
 * Performance:
 * - Pure server component — zero client JS
 * - Copyright year extracted to module scope — computed once at build time
 */

import Link from "next/link";
import { FOOTER_LINKS } from "@/lib/constants";

// Build-time constant — avoids hydration mismatch from server/client Date skew
const CURRENT_YEAR = new Date().getFullYear();

const SOCIAL_LINKS = [
  {
    label: "Follow Launchpad on X (Twitter)",
    href: "https://twitter.com/launchpadhq",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4.5 w-4.5"
        aria-hidden="true"
      >
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    ),
  },
  {
    label: "View Launchpad source on GitHub",
    href: "https://github.com/launchpadhq",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4.5 w-4.5"
        aria-hidden="true"
      >
        <path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" />
      </svg>
    ),
  },
  {
    label: "Connect with Launchpad on LinkedIn",
    href: "https://linkedin.com/company/launchpadhq",
    icon: (
      <svg
        viewBox="0 0 24 24"
        fill="currentColor"
        className="h-4.5 w-4.5"
        aria-hidden="true"
      >
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    ),
  },
] as const;

export default function Footer() {
  return (
    <footer
      className="border-t border-[#222222] bg-[#070707]"
      aria-label="Launchpad site footer"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">

        {/* ── Top: Logo + Link columns ── */}
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">

          {/* Brand column */}
          <div className="sm:col-span-2">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 rounded focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8c815c] focus-visible:ring-offset-2 group"
              aria-label="Launchpad — go to homepage"
            >
              <span
                className="flex h-8 w-8 items-center justify-center rounded bg-[#8c815c] text-sm font-bold text-[#f4efe6] select-none transition-transform duration-300 group-hover:-rotate-6"
                aria-hidden="true"
              >
                L
              </span>
              <span className="text-lg font-black tracking-widest text-[#f4efe6] uppercase">
                Launchpad
              </span>
            </Link>

            <p className="mt-4 max-w-xs text-xs uppercase tracking-wider leading-relaxed text-[#9a9488]/60">
              The all-in-one AI automation platform for teams that want to build,
              ship, and scale without the complexity.
            </p>

            {/* Social links */}
            <nav
              className="mt-6 flex gap-4"
              aria-label="Launchpad social media profiles"
            >
              {SOCIAL_LINKS.map((social) => (
                <Link
                  key={social.label}
                  href={social.href}
                  aria-label={social.label}
                  rel="noopener noreferrer"
                  target="_blank"
                  className="flex h-9 w-9 items-center justify-center rounded border border-[#222222] text-[#9a9488]/40 transition-colors duration-200 hover:border-[#8c815c] hover:text-[#8c815c] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#8c815c]"
                >
                  {social.icon}
                </Link>
              ))}
            </nav>
          </div>

          {/* ── Link columns ── */}
          {Object.entries(FOOTER_LINKS).map(([category, links]) => (
            <nav key={category} aria-label={`${category} links`}>
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8c815c]">
                {category}
              </h3>
              <ul className="mt-4 space-y-2.5" role="list">
                {links.map((link) => (
                  <li key={link}>
                    <Link
                      href="#"
                      className="text-xs uppercase tracking-wider font-bold text-[#9a9488]/50 transition-colors duration-200 hover:text-[#f4efe6] focus:outline-none focus-visible:rounded focus-visible:ring-2 focus-visible:ring-[#8c815c]"
                    >
                      {link}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        {/* ── Bottom bar ── */}
        <div className="mt-16 flex flex-col items-center justify-between gap-4 border-t border-[#222222] pt-8 sm:flex-row">
          <p className="text-[10px] font-black uppercase tracking-widest text-[#9a9488]/30">
            <span aria-label={`Copyright ${CURRENT_YEAR} Launchpad, Inc.`}>
              &copy; {CURRENT_YEAR} Launchpad, Inc.
            </span>{" "}
            All rights reserved.
          </p>
          <p className="text-[10px] font-black uppercase tracking-widest text-[#9a9488]/30" aria-label="Made with love for builders everywhere">
            Made with{" "}
            <span aria-hidden="true" className="text-[#8c815c]">⚙</span>{" "}
            for builders everywhere.
          </p>
        </div>
      </div>
    </footer>
  );
}
