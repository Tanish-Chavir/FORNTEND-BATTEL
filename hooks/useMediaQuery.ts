"use client";

/**
 * useMediaQuery
 * ─────────────
 * A generic, SSR-safe hook that evaluates a CSS media query string and
 * reactively updates whenever the viewport crosses the breakpoint.
 *
 * SSR behaviour
 * ─────────────
 * `window` does not exist on the server. We initialize `matches` to `false`
 * so the server-rendered HTML is always consistent (no hydration mismatch).
 * The real value is set synchronously inside `useEffect`, which runs only in
 * the browser after hydration.
 *
 * Resize tracking
 * ───────────────
 * We attach a `MediaQueryList` "change" event listener — far cheaper than a
 * `resize` listener because the browser only fires when the query *crosses*
 * the threshold, not on every pixel change.
 *
 * Cleanup
 * ───────
 * The listener is removed when the component unmounts (or the query changes),
 * preventing memory leaks.
 *
 * @param query  A valid CSS media query string, e.g. "(max-width: 767px)"
 * @returns      `true` while the query matches, `false` otherwise.
 *               Always `false` during SSR / before hydration.
 *
 * @example
 *   const isMobile = useMediaQuery("(max-width: 767px)");
 *   const prefersDark = useMediaQuery("(prefers-color-scheme: dark)");
 */

import { useState, useEffect } from "react";

export function useMediaQuery(query: string): boolean {
  // Start with `false` — must match what the server renders.
  const [matches, setMatches] = useState<boolean>(false);

  useEffect(() => {
    // Guard: window may still be undefined in some edge environments.
    if (typeof window === "undefined") return;

    const mediaQueryList = window.matchMedia(query);

    // Immediately sync to the current viewport state.
    setMatches(mediaQueryList.matches);

    // Handler fired only when the query crosses its boundary.
    const handleChange = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    // Use the modern addEventListener API (supported in all modern browsers).
    // Older Safari used addListener(), but that's been deprecated since 2019.
    mediaQueryList.addEventListener("change", handleChange);

    // Cleanup: remove listener when query prop changes or component unmounts.
    return () => {
      mediaQueryList.removeEventListener("change", handleChange);
    };
  }, [query]); // Re-run if the query string changes.

  return matches;
}

/**
 * useIsMobile
 * ───────────
 * Convenience wrapper — returns `true` when the viewport width is below 768px
 * (the standard mobile/tablet breakpoint matching Tailwind's `md:` prefix).
 *
 * Note: uses `max-width: 767px` (i.e. strictly less than 768px) so that
 * the hook's boundary aligns exactly with CSS breakpoint behaviour:
 *   - ≤ 767px → mobile   → returns true
 *   - ≥ 768px → desktop  → returns false
 *
 * @example
 *   const isMobile = useIsMobile();
 *   return isMobile ? <Accordion /> : <BentoGrid />;
 */
export function useIsMobile(): boolean {
  return useMediaQuery("(max-width: 767px)");
}
