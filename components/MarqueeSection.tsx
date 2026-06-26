"use client";

const TICKER_ITEMS = [
  "WORKFLOW INTELLIGENCE",
  "ENTERPRISE AUTOMATION",
  "AI AGENT ORCHESTRATION",
  "ZERO LATENCY PIPELINES",
  "PEAK RUNTIME EFFICIENCY",
  "AUTONOMOUS DATA ROUTING",
  "SCALABLE AGENTIC FLOWS",
] as const;

export default function MarqueeSection() {
  // Duplicate elements to ensure smooth continuous scrolling loop
  const doubleItems = [...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS, ...TICKER_ITEMS];

  return (
    <section
      className="relative overflow-hidden border-y border-[#222222] bg-[#070707] py-6 sm:py-8 select-none"
      aria-hidden="true"
    >
      <div className="absolute inset-y-0 left-0 w-16 bg-gradient-to-r from-[#070707] to-transparent z-10 pointer-events-none" />
      <div className="absolute inset-y-0 right-0 w-16 bg-gradient-to-l from-[#070707] to-transparent z-10 pointer-events-none" />

      <div className="marquee-track flex gap-12 sm:gap-20">
        {doubleItems.map((text, idx) => (
          <div
            key={idx}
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
    </section>
  );
}
