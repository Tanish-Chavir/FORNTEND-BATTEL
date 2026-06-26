"use client";

import { useEffect, RefObject } from "react";

/**
 * useScrollReveal Hook
 *
 * Scans a specific container for elements with animation reveal classes
 * (.reveal-item, .clip-reveal, .draw-line) and animates them as they enter the viewport.
 *
 * Runs strictly within the component-level useEffect after the component has fully
 * hydrated, completely eliminating Next.js/React hydration mismatch warnings.
 *
 * @param containerRef  Ref of the parent section container
 */
export function useScrollReveal(containerRef: RefObject<HTMLElement | null>) {
  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveal = (el: Element) => {
      el.classList.add("is-visible");
    };

    if (reducedMotion) {
      container.querySelectorAll(".reveal-item, .clip-reveal, .draw-line").forEach(reveal);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            reveal(entry.target);
            observer.unobserve(entry.target);
          }
        });
      },
      {
        threshold: 0.08, // Trigger when 8% visible
        rootMargin: "0px 0px -40px 0px", // Trigger slightly before crossing fold
      }
    );

    const elements = container.querySelectorAll(".reveal-item, .clip-reveal, .draw-line");
    elements.forEach((el) => observer.observe(el));

    return () => {
      elements.forEach((el) => observer.unobserve(el));
      observer.disconnect();
    };
  }, [containerRef]);
}
