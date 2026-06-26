"use client";

const TICKER_ITEMS_1 = [
  "WORKFLOW INTELLIGENCE",
  "ENTERPRISE AUTOMATION",
  "AI AGENT ORCHESTRATION",
  "ZERO LATENCY PIPELINES",
  "PEAK RUNTIME EFFICIENCY",
] as const;

const TICKER_ITEMS_2 = [
  "AUTONOMOUS DATA ROUTING",
  "SCALABLE AGENTIC FLOWS",
  "HIGH VELOCITY PIPELINES",
  "SOC-2 SECURE RUNTIME",
  "EDGE CONTEXT COMPILER",
] as const;

export default function MarqueeSection() {
  // Duplicate elements to ensure smooth continuous scrolling loop
  const doubleItems1 = [...TICKER_ITEMS_1, ...TICKER_ITEMS_1, ...TICKER_ITEMS_1, ...TICKER_ITEMS_1];
  const doubleItems2 = [...TICKER_ITEMS_2, ...TICKER_ITEMS_2, ...TICKER_ITEMS_2, ...TICKER_ITEMS_2];

  return (
    <section
      className="relative overflow-hidden border-y border-[#222222] bg-[#070707] py-8 sm:py-10 select-none flex flex-col gap-6 sm:gap-8"
      aria-hidden="true"
    >
      <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-[#070707] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-[#070707] to-transparent z-10 pointer-events-none" />

      {/* Row 1: Scrolling Left to Right */}
      <div className="marquee-track-right flex gap-12 sm:gap-20">
        {doubleItems1.map((text, idx) => (
          <div
            key={`r1-${idx}`}
            className="flex items-center gap-8 shrink-0 text-xl sm:text-3xl font-black uppercase tracking-[0.25em]"
          >
            {idx % 2 === 0 ? (
              <span className="text-[#f4efe6]">{text}</span>
            ) : (
              <span
                className="text-transparent"
                style={{
                  WebkitTextStroke: "1px rgba(244, 239, 230, 0.35)",
                }}
              >
                {text}
              </span>
            )}
            <span className="h-2 w-2 rounded-full bg-[#8c815c]" />
          </div>
        ))}
      </div>

      {/* Divider Line */}
      <div className="h-px w-full bg-[#222222]/40" />

      {/* Row 2: Scrolling Right to Left */}
      <div className="marquee-track-left flex gap-12 sm:gap-20">
        {doubleItems2.map((text, idx) => (
          <div
            key={`r2-${idx}`}
            className="flex items-center gap-8 shrink-0 text-xl sm:text-3xl font-black uppercase tracking-[0.25em]"
          >
            {idx % 2 === 1 ? (
              <span className="text-[#f4efe6]">{text}</span>
            ) : (
              <span
                className="text-transparent"
                style={{
                  WebkitTextStroke: "1px rgba(244, 239, 230, 0.35)",
                }}
              >
                {text}
              </span>
            )}
            <span className="h-2 w-2 rounded-full bg-[#8c815c]" />
          </div>
        ))}
      </div>
    </section>
  );
}
