"use client";

import { useEffect, useRef, useState } from "react";
import { TESTIMONIALS, STATS } from "@/lib/constants";
import { useScrollReveal } from "@/hooks/useScrollReveal";

function StarRating({ rating }: { rating: number }) {
  return (
    <div className="flex gap-0.5" aria-label={`${rating} out of 5 stars`}>
      {Array.from({ length: rating }).map((_, i) => (
        <svg
          key={i}
          className="h-3.5 w-3.5 text-[#8c815c]"
          viewBox="0 0 20 20"
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
        </svg>
      ))}
    </div>
  );
}

function AvatarInitials({ initials }: { initials: string }) {
  return (
    <div
      className="flex h-9 w-9 items-center justify-center rounded border border-[#222222] bg-[#151515] text-xs font-black text-[#8c815c] select-none"
      aria-hidden="true"
    >
      {initials}
    </div>
  );
}

function CounterItem({ value, label }: { value: string; label: string }) {
  const [displayValue, setDisplayValue] = useState("0");
  const containerRef = useRef<HTMLDivElement>(null);
  const animatedRef = useRef(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    // Fast path for reduced motion
    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reducedMotion) {
      setDisplayValue(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry.isIntersecting && !animatedRef.current) {
          animatedRef.current = true;
          startCountUp();
          observer.unobserve(entry.target);
        }
      },
      { threshold: 0.1 }
    );

    if (containerRef.current) {
      observer.observe(containerRef.current);
    }

    return () => observer.disconnect();
  }, [value]);

  const startCountUp = () => {
    const numberPattern = /([0-9.,]+)/;
    const match = value.match(numberPattern);
    if (!match) {
      setDisplayValue(value);
      return;
    }

    const numStr = match[0].replace(/,/g, "");
    const targetNum = parseFloat(numStr);
    const isFloat = numStr.includes(".");
    const decimalPlaces = isFloat ? numStr.split(".")[1].length : 0;

    const prefix = value.substring(0, value.indexOf(match[0]));
    const suffix = value.substring(value.indexOf(match[0]) + match[0].length);

    let start = 0;
    const duration = 1200; // 1.2s count duration
    const startTime = performance.now();

    const update = (now: number) => {
      const elapsed = now - startTime;
      const progress = Math.min(elapsed / duration, 1);
      const easedProgress = progress * (2 - progress); // easeOutQuad
      const current = start + easedProgress * (targetNum - start);

      let formattedNum = current.toFixed(decimalPlaces);
      if (decimalPlaces === 0) {
        formattedNum = Math.floor(current).toLocaleString();
      }

      setDisplayValue(`${prefix}${formattedNum}${suffix}`);

      if (progress < 1) {
        requestAnimationFrame(update);
      } else {
        setDisplayValue(value);
      }
    };

    requestAnimationFrame(update);
  };

  return (
    <div
      ref={containerRef}
      className="rounded border border-[#222222] bg-[#0f0f0f] p-6 text-center glow-card"
    >
      <dt className="text-[9px] font-black uppercase tracking-[0.2em] text-[#9a9488]/40">
        {label}
      </dt>
      <dd className="mt-3 text-2xl font-black tracking-tight text-[#8c815c] uppercase">
        {displayValue}
      </dd>
    </div>
  );
}

export default function TestimonialsSection() {
  const containerRef = useRef<HTMLElement>(null);
  useScrollReveal(containerRef);

  return (
    <section
      id="testimonials"
      ref={containerRef}
      aria-labelledby="testimonials-heading"
      className="bg-[#070707] border-b border-[#222222] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        
        {/* ── Section header ── */}
        <div className="flex flex-col items-center text-center mx-auto max-w-2xl reveal-item">
          <div className="mb-6 h-12 w-px draw-height" />
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#8c815c]">
            Social proof
          </p>
          <h2
            id="testimonials-heading"
            className="mt-3 text-3xl font-black uppercase tracking-tighter text-[#f4efe6] sm:text-4xl draw-line inline-block pb-2"
          >
            Trusted by teams at every stage
          </h2>
          <p className="mt-4 text-xs uppercase tracking-wider text-[#9a9488] max-w-lg leading-relaxed">
            From agile startups to industry giants — here is what developers and creators build with us.
          </p>
        </div>

        {/* Stats bar with count-ups */}
        <dl className="mt-12 grid grid-cols-2 gap-4 sm:grid-cols-4">
          {STATS.map((stat, idx) => {
            const directions = ["reveal-left", "reveal-up", "reveal-up", "reveal-right"];
            const direction = directions[idx % 4];
            const staggers = ["stagger-1", "stagger-2", "stagger-3", "stagger-4"];
            const stagger = staggers[idx % 4];

            return (
              <div key={stat.label} className={`reveal-item ${direction} ${stagger}`}>
                <CounterItem value={stat.value} label={stat.label} />
              </div>
            );
          })}
        </dl>

        {/* Testimonial grid */}
        <ul
          className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
          role="list"
          aria-label="Customer testimonials"
        >
          {TESTIMONIALS.map((t, idx) => {
            const directions = ["reveal-left", "reveal-up", "reveal-right"];
            const direction = directions[idx % 3];
            const staggers = ["stagger-1", "stagger-2", "stagger-3", "stagger-4"];
            const stagger = staggers[idx % 4];

            return (
              <li
                key={t.id}
                className={`flex flex-col justify-between rounded border border-[#222222] bg-[#0f0f0f] p-6 glow-card reveal-item ${direction} ${stagger}`}
              >
              {/* Stars */}
              <StarRating rating={t.rating} />

              {/* Quote */}
              <blockquote className="mt-4 flex-1">
                <p className="text-xs leading-relaxed text-[#9a9488]/80">&ldquo;{t.quote}&rdquo;</p>
              </blockquote>

              {/* Author */}
              <div className="mt-6 flex items-center gap-3 border-t border-[#222222] pt-4">
                <AvatarInitials initials={t.avatar} />
                <div>
                  <p className="text-xs font-black uppercase tracking-wider text-[#f4efe6]">{t.name}</p>
                  <p className="text-[10px] uppercase tracking-widest text-[#9a9488]/50 mt-0.5">
                    {t.role} · {t.company}
                  </p>
                </div>
              </div>
            </li>
          );
        })}
        </ul>
      </div>
    </section>
  );
}
