"use client";

import { useEffect, useState } from "react";

export default function PageLoader() {
  const [progress, setProgress] = useState(0);
  const [isDone, setIsDone] = useState(false);
  const [isHidden, setIsHidden] = useState(false);

  useEffect(() => {
    // Lock scroll
    document.body.style.overflow = "hidden";

    let current = 0;
    const interval = setInterval(() => {
      // Premium feeling variable speed count up
      const increment = Math.floor(Math.random() * 8) + 2; // Increments of 2-9
      current = Math.min(current + increment, 100);
      setProgress(current);

      if (current === 100) {
        clearInterval(interval);
        // Brief pause at 100% before slide up
        setTimeout(() => {
          setIsDone(true);
          // Unlock scroll when animation finishes
          setTimeout(() => {
            setIsHidden(true);
            document.body.style.overflow = "";
          }, 800); // matches transition-transform duration
        }, 300);
      }
    }, 45); //Snappy loader, takes ~0.8s - 1.2s to complete

    return () => {
      clearInterval(interval);
      document.body.style.overflow = "";
    };
  }, []);

  if (isHidden) return null;

  return (
    <div
      className={`fixed inset-0 z-[9999] flex flex-col justify-between bg-[#070707] p-8 transition-transform duration-800 ease-[cubic-bezier(0.85,0,0.15,1)] ${
        isDone ? "-translate-y-full" : "translate-y-0"
      }`}
      role="dialog"
      aria-modal="true"
      aria-label="Loading platform"
    >
      {/* Top Header info */}
      <div className="flex items-center justify-between text-xs uppercase tracking-[0.2em] text-[#9a9488] font-medium">
        <span>Platform Init</span>
        <span>Launchpad v1.2</span>
      </div>

      {/* Center Counter */}
      <div className="flex flex-col items-center justify-center flex-grow">
        <div className="relative overflow-hidden select-none">
          <span className="block font-display text-[12vw] font-black leading-none tracking-tighter text-[#f4efe6] md:text-[10vw]">
            {progress.toString().padStart(3, "0")}
          </span>
        </div>
        <div className="mt-6 flex items-center gap-4">
          {/* Muted decorative spin indicator */}
          <svg
            className="h-4 w-4 animate-spin text-[#8c815c]"
            fill="none"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            <circle
              className="opacity-25"
              cx="12"
              cy="12"
              r="10"
              stroke="currentColor"
              strokeWidth="4"
            />
            <path
              className="opacity-75"
              fill="currentColor"
              d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"
            />
          </svg>
          <span className="text-xs uppercase tracking-[0.3em] text-[#8c815c] font-semibold">
            Connecting Nodes
          </span>
        </div>
      </div>

      {/* Bottom Footer info */}
      <div className="flex flex-col justify-between gap-4 border-t border-[#222222] pt-6 md:flex-row md:items-center">
        <span className="text-[10px] uppercase tracking-[0.15em] text-[#9a9488]">
          © {new Date().getFullYear()} Launchpad Automation Inc.
        </span>
        <span className="text-[10px] uppercase tracking-[0.15em] text-[#9a9488]">
          System Status: Optimal
        </span>
      </div>
    </div>
  );
}
