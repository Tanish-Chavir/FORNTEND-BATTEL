"use client";

import { useState, useCallback, KeyboardEvent, useRef } from "react";
import { useIsMobile } from "@/hooks/useMediaQuery";
import { useScrollReveal } from "@/hooks/useScrollReveal";

// ─── Types ─────────────────────────────────────────────────────────────────────
type BentoFeature = {
  id: number;
  tag: string;
  icon: React.ReactNode;
  title: string;
  description: string;
  gridClass: string;
  accent: {
    ring: string;
    bg: string;
    glow: string;
    iconBg: string;
    iconText: string;
    tagText: string;
    barFill: string;
  };
};

// ─── Mini-visual components (decorative, aria-hidden) ─────────────────────────

function AutomationVisual({ active }: { active: boolean }) {
  const steps = ["Trigger", "AI", "Filter", "Action", "Done"];
  return (
    <div className="flex flex-wrap items-center gap-1" aria-hidden="true">
      {steps.map((s, i) => (
        <div key={s} className="flex items-center gap-1">
          <div
            className={`rounded px-2 py-1 text-[9px] font-black uppercase tracking-wider border transition-colors duration-300 ease-in-out ${
              active
                ? "border-[#8c815c]/40 bg-[#8c815c]/10 text-[#8c815c]"
                : "border-[#222222] bg-[#0c0c0c] text-[#9a9488]/40"
            }`}
          >
            {s}
          </div>
          {i < steps.length - 1 && (
            <div
              className={`h-px w-3 shrink-0 transition-colors duration-300 ${
                active ? "bg-[#8c815c]/45" : "bg-[#222222]"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
}

function BarVisual({ active, color }: { active: boolean; color: string }) {
  const heights = [38, 55, 44, 72, 60, 88, 74, 92, 68, 100, 82, 95];
  return (
    <div className="flex h-12 items-end gap-1" aria-hidden="true">
      {heights.map((h, i) => (
        <div
          key={i}
          className={`flex-1 rounded-t-sm transition-colors duration-300 ease-in-out ${
            active ? color : "bg-[#222222]"
          }`}
          style={{ height: `${h}%` }}
        />
      ))}
    </div>
  );
}

function RingsVisual({ active }: { active: boolean }) {
  return (
    <div className="relative flex h-12 w-12 items-center justify-center" aria-hidden="true">
      {[14, 28, 42].map((size, i) => (
        <div
          key={i}
          className={`absolute rounded-full border transition-colors duration-300 ease-in-out ${
            active ? "border-[#8c815c]/40" : "border-[#222222]"
          }`}
          style={{ width: size, height: size }}
        />
      ))}
      <div
        className={`h-2 w-2 rounded-full transition-colors duration-300 ${
          active ? "bg-[#8c815c]" : "bg-[#222222]"
        }`}
      />
    </div>
  );
}

function NodesVisual({ active }: { active: boolean }) {
  const satellites = [
    { top: "0%",   left: "50%",  label: "S" },
    { top: "50%",  left: "100%", label: "G" },
    { top: "100%", left: "50%",  label: "N" },
    { top: "50%",  left: "0%",   label: "Z" },
  ];
  return (
    <div className="relative h-12 w-20" aria-hidden="true">
      <div
        className={`absolute left-1/2 top-1/2 h-6 w-6 -translate-x-1/2 -translate-y-1/2 rounded-full border flex items-center justify-center text-[8px] font-black transition-colors duration-300 ${
          active ? "border-[#8c815c] bg-[#8c815c]/10 text-[#8c815c]" : "border-[#222222] bg-[#0c0c0c] text-[#9a9488]/40"
        }`}
      >
        LP
      </div>
      {satellites.map((s) => (
        <div
          key={s.label}
          className={`absolute h-4.5 w-4.5 -translate-x-1/2 -translate-y-1/2 rounded-full flex items-center justify-center text-[8px] font-black transition-colors duration-300 ${
            active ? "bg-[#8c815c]/20 text-[#f4efe6]" : "bg-[#151515] text-[#9a9488]/30"
          }`}
          style={{ top: s.top, left: s.left }}
        >
          {s.label}
        </div>
      ))}
    </div>
  );
}

function LineVisual({ active }: { active: boolean }) {
  const points = "0,35 20,28 40,32 60,18 80,22 100,6 120,12 140,2";
  return (
    <svg
      viewBox="0 0 140 40"
      className="h-10 w-full animate-pulse"
      aria-hidden="true"
      preserveAspectRatio="none"
    >
      <polyline
        points={points}
        fill="none"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className={`transition-colors duration-300 ease-in-out ${
          active ? "stroke-[#8c815c]" : "stroke-[#222222]"
        }`}
      />
      <circle
        cx="140"
        cy="2"
        r="2.5"
        className={`transition-colors duration-300 ${
          active ? "fill-[#f4efe6]" : "fill-[#222222]"
        }`}
      />
    </svg>
  );
}

function GlobeVisual({ active }: { active: boolean }) {
  const dots = [
    { x: "15%", y: "40%" }, { x: "30%", y: "20%" }, { x: "45%", y: "55%" },
    { x: "60%", y: "25%" }, { x: "72%", y: "60%" }, { x: "85%", y: "35%" },
    { x: "25%", y: "70%" }, { x: "55%", y: "80%" }, { x: "80%", y: "80%" },
  ];
  return (
    <div className="relative h-10 w-full" aria-hidden="true">
      {dots.map((d, i) => (
        <div
          key={i}
          className={`absolute h-1 w-1 rounded-full transition-colors duration-300 ease-in-out ${
            active ? "bg-[#8c815c]" : "bg-[#222222]"
          }`}
          style={{ left: d.x, top: d.y }}
        />
      ))}
    </div>
  );
}

function FeatureVisual({ id, active }: { id: number; active: boolean }) {
  switch (id) {
    case 0: return <AutomationVisual active={active} />;
    case 1: return <LineVisual active={active} />;
    case 2: return <RingsVisual active={active} />;
    case 3: return <BarVisual active={active} color="bg-[#8c815c]" />;
    case 4: return <NodesVisual active={active} />;
    case 5: return <GlobeVisual active={active} />;
    default: return null;
  }
}

// ─── Feature data ──────────────────────────────────────────────────────────────
const BENTO_FEATURES: BentoFeature[] = [
  {
    id: 0,
    tag: "Core",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5" aria-hidden="true">
        <path d="M10 2l7 3v5c0 3.5-2.5 6.5-7 7.5C5.5 16.5 3 13.5 3 10V5l7-3z" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M7 10l2 2 4-4" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "AI Workflow Automation",
    description:
      "Build and deploy multi-step AI workflows in minutes. Chain triggers, conditions, and actions — no code required. Handle thousands of runs per day automatically.",
    gridClass: "md:col-span-2 lg:col-span-2 lg:col-start-1 lg:row-start-1",
    accent: { ring: "ring-[#8c815c]/40", bg: "bg-[#151515]", glow: "shadow-transparent", iconBg: "bg-[#8c815c]/10 border border-[#8c815c]/25", iconText: "text-[#f4efe6]", tagText: "text-[#8c815c]", barFill: "bg-[#8c815c]" },
  },
  {
    id: 1,
    tag: "Performance",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5" aria-hidden="true">
        <path d="M2 14l4-4 3 3 5-6 4 3" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    title: "Real-Time Analytics",
    description:
      "Monitor every automation run, measure time saved, and surface bottlenecks with dashboards that update live — no SQL required.",
    gridClass: "md:col-span-1 lg:col-span-1 lg:col-start-3 lg:row-start-1",
    accent: { ring: "ring-[#8c815c]/40", bg: "bg-[#151515]", glow: "shadow-transparent", iconBg: "bg-[#8c815c]/10 border border-[#8c815c]/25", iconText: "text-[#f4efe6]", tagText: "text-[#8c815c]", barFill: "bg-[#8c815c]" },
  },
  {
    id: 2,
    tag: "Security",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5" aria-hidden="true">
        <rect x="3" y="8" width="14" height="10" rx="2"/>
        <path d="M7 8V6a3 3 0 016 0v2" strokeLinecap="round"/>
      </svg>
    ),
    title: "Zero-Trust Security",
    description:
      "SOC 2 Type II certified. End-to-end encryption, role-based access, and real-time threat detection keep your data airtight.",
    gridClass: "md:col-span-1 lg:col-span-1 lg:col-start-4 lg:row-start-1",
    accent: { ring: "ring-[#8c815c]/40", bg: "bg-[#151515]", glow: "shadow-transparent", iconBg: "bg-[#8c815c]/10 border border-[#8c815c]/25", iconText: "text-[#f4efe6]", tagText: "text-[#8c815c]", barFill: "bg-[#8c815c]" },
  },
  {
    id: 3,
    tag: "Speed",
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="h-5 w-5" aria-hidden="true">
        <path fillRule="evenodd" d="M11.3 1.046A1 1 0 0112 2v5h4a1 1 0 01.82 1.573l-7 10A1 1 0 018 18v-5H4a1 1 0 01-.82-1.573l7-10a1 1 0 011.12-.38z" clipRule="evenodd"/>
      </svg>
    ),
    title: "Edge-Fast Execution",
    description:
      "Every workflow runs at the edge, in the region closest to your users — delivering a median latency of under 48 ms globally.",
    gridClass: "md:col-span-1 lg:col-span-1 lg:col-start-1 lg:row-start-2",
    accent: { ring: "ring-[#8c815c]/40", bg: "bg-[#151515]", glow: "shadow-transparent", iconBg: "bg-[#8c815c]/10 border border-[#8c815c]/25", iconText: "text-[#f4efe6]", tagText: "text-[#8c815c]", barFill: "bg-[#8c815c]" },
  },
  {
    id: 4,
    tag: "Integrations",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5" aria-hidden="true">
        <circle cx="10" cy="10" r="2"/>
        <path d="M10 4V2M10 18v-2M4 10H2M18 10h-2M5.64 5.64L4.22 4.22M15.78 15.78l-1.42-1.42M5.64 14.36l-1.42 1.42M15.78 4.22l-1.42 1.42" strokeLinecap="round"/>
      </svg>
    ),
    title: "200+ Native Integrations",
    description:
      "Connect Slack, Salesforce, Stripe, HubSpot, and 196 more tools with pre-built connectors — no middleware, no custom code needed.",
    gridClass: "md:col-span-1 lg:col-span-1 lg:col-start-2 lg:row-start-2",
    accent: { ring: "ring-[#8c815c]/40", bg: "bg-[#151515]", glow: "shadow-transparent", iconBg: "bg-[#8c815c]/10 border border-[#8c815c]/25", iconText: "text-[#f4efe6]", tagText: "text-[#8c815c]", barFill: "bg-[#8c815c]" },
  },
  {
    id: 5,
    tag: "Infrastructure",
    icon: (
      <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5" aria-hidden="true">
        <circle cx="10" cy="10" r="8"/>
        <path d="M2 10h16M10 2a13 13 0 010 16M10 2a13 13 0 000 16" strokeLinecap="round"/>
      </svg>
    ),
    title: "Global Scale, Always On",
    description:
      "99.99% uptime SLA. Auto-scaling across 18 regions — your workflows run whether you have 10 or 10 million runs per day.",
    gridClass: "md:col-span-2 lg:col-span-1 lg:col-start-4 lg:row-start-2",
    accent: { ring: "ring-[#8c815c]/40", bg: "bg-[#151515]", glow: "shadow-transparent", iconBg: "bg-[#8c815c]/10 border border-[#8c815c]/25", iconText: "text-[#f4efe6]", tagText: "text-[#8c815c]", barFill: "bg-[#8c815c]" },
  },
];

type CardProps = {
  feature: BentoFeature;
  isActive: boolean;
  onSelect: () => void;
};

function BentoCard({ feature, isActive, onSelect }: CardProps) {
  const { accent } = feature;

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLDivElement>) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        onSelect();
      }
    },
    [onSelect]
  );

  return (
    <div
      className={`
        relative flex h-full flex-col gap-4 rounded border p-6 cursor-pointer select-none glow-card
        hover:scale-[1.015]
        ${isActive
          ? `ring-1 ${accent.ring} ${accent.bg} border-transparent`
          : "border-[#222222] bg-[#0f0f0f]"
        }
      `}
      role="button"
      tabIndex={0}
      aria-pressed={isActive}
      aria-label={`${feature.title} — click to highlight`}
      onClick={onSelect}
      onKeyDown={handleKeyDown}
    >
      {/* Active indicator dot */}
      <span
        aria-hidden="true"
        className={`absolute right-4 top-4 h-1.5 w-1.5 rounded-full transition-all duration-300 ease-in-out ${
          isActive ? "bg-[#8c815c]" : "bg-transparent opacity-0"
        }`}
      />

      {/* Icon + tag */}
      <div className="flex items-center gap-3">
        <div
          aria-hidden="true"
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded transition-colors duration-[350ms] ease-in-out ${
            isActive ? "bg-[#8c815c]/25 border border-[#8c815c]/40" : "bg-[#151515] border border-[#222222]"
          }`}
        >
          <span className={`transition-colors duration-[350ms] ease-in-out ${isActive ? "text-[#f4efe6]" : "text-[#9a9488]/40"}`}>
            {feature.icon}
          </span>
        </div>
        <span className={`text-[10px] font-black uppercase tracking-[0.2em] transition-colors duration-[350ms] ease-in-out ${isActive ? "text-[#8c815c]" : "text-[#9a9488]/40"}`}>
          {feature.tag}
        </span>
      </div>

      {/* Title */}
      <h3 className={`text-sm font-black uppercase tracking-wider leading-snug transition-colors duration-[350ms] ease-in-out ${isActive ? "text-[#f4efe6]" : "text-[#9a9488]"}`}>
        {feature.title}
      </h3>

      {/* Description */}
      <p className={`text-xs leading-relaxed transition-colors duration-[350ms] ease-in-out ${isActive ? "text-[#9a9488]" : "text-[#9a9488]/50"}`}>
        {feature.description}
      </p>

      {/* Mini visual */}
      <div className="mt-auto pt-4">
        <FeatureVisual id={feature.id} active={isActive} />
      </div>
    </div>
  );
}

function AccordionItem({ feature, isActive, onSelect }: CardProps) {
  const { accent } = feature;

  return (
    <div
      className={`
        border-b border-[#222222] last:border-0
        transition-colors duration-[350ms] ease-in-out
        ${isActive ? "bg-[#151515]" : "bg-[#0f0f0f]"}
      `}
    >
      <button
        type="button"
        id={`accordion-trigger-${feature.id}`}
        aria-expanded={isActive}
        aria-controls={`accordion-panel-${feature.id}`}
        onClick={onSelect}
        className="flex w-full min-h-[60px] items-center gap-4 px-4 py-4 text-left active:opacity-80"
      >
        <div
          aria-hidden="true"
          className={`flex h-9 w-9 shrink-0 items-center justify-center rounded transition-colors duration-[350ms] ease-in-out ${
            isActive ? "bg-[#8c815c]/25 border border-[#8c815c]/40" : "bg-[#151515] border border-[#222222]"
          }`}
        >
          <span className={`transition-colors duration-[350ms] ease-in-out ${isActive ? "text-[#f4efe6]" : "text-[#9a9488]/40"}`}>
            {feature.icon}
          </span>
        </div>

        <div className="flex-1 min-w-0">
          <span
            className={`block text-[9px] font-black uppercase tracking-[0.2em] transition-colors duration-[350ms] ease-in-out ${
              isActive ? "text-[#8c815c]" : "text-[#9a9488]/40"
            }`}
          >
            {feature.tag}
          </span>
          <span
            className={`block text-xs font-black uppercase tracking-wider leading-tight mt-0.5 transition-colors duration-[350ms] ease-in-out ${
              isActive ? "text-[#f4efe6]" : "text-[#9a9488]"
            }`}
          >
            {feature.title}
          </span>
        </div>

        <svg
          viewBox="0 0 20 20"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className={`h-4.5 w-4.5 shrink-0 text-[#9a9488]/50 transition-transform duration-200 ease-out ${
            isActive ? "rotate-180 text-[#8c815c]" : "rotate-0"
          }`}
          aria-hidden="true"
        >
          <path d="M5 7.5l5 5 5-5" />
        </svg>
      </button>

      <div
        id={`accordion-panel-${feature.id}`}
        role="region"
        aria-labelledby={`accordion-trigger-${feature.id}`}
        className="grid transition-[grid-template-rows] duration-[350ms] ease-in-out"
        style={{ gridTemplateRows: isActive ? "1fr" : "0fr" }}
      >
        <div className="overflow-hidden min-h-0">
          <div
            className={`px-4 pb-6 pt-1 transition-opacity duration-[300ms] ease-in-out ${
              isActive ? "opacity-100" : "opacity-0"
            }`}
          >
            <p className="text-xs leading-relaxed text-[#9a9488] mb-4">
              {feature.description}
            </p>

            <div className={`rounded p-4 border border-[#222222] bg-[#070707]`}>
              <FeatureVisual id={feature.id} active={isActive} />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SpotlightBar({
  activeIndex,
  onSelect,
}: {
  activeIndex: number;
  onSelect: (id: number) => void;
}) {
  const safeIndex = Math.max(0, Math.min(activeIndex, BENTO_FEATURES.length - 1));
  const f = BENTO_FEATURES[safeIndex];

  return (
    <div
      className="mt-6 overflow-hidden rounded border border-[#222222] bg-[#0f0f0f] px-5 py-4"
      aria-live="polite"
      aria-atomic="true"
      aria-label="Selected feature details"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          {/* Icon */}
          <div
            aria-hidden="true"
            className="hidden h-9 w-9 shrink-0 items-center justify-center rounded bg-[#8c815c]/10 border border-[#8c815c]/25 sm:flex"
          >
            <span className="text-[#f4efe6]">{f.icon}</span>
          </div>

          {/* Text */}
          <div className="min-w-0">
            <p className="text-[9px] font-black uppercase tracking-[0.25em] text-[#8c815c]">
              {f.tag}
            </p>
            <p className="mt-0.5 text-xs font-black uppercase tracking-wider text-[#f4efe6] truncate">{f.title}</p>
          </div>
        </div>

        {/* Dot navigation */}
        <nav
          className="hidden shrink-0 items-center gap-2 sm:flex"
          aria-label="Feature selector"
        >
          {BENTO_FEATURES.map((feat) => (
            <button
              key={feat.id}
              type="button"
              onClick={() => onSelect(feat.id)}
              aria-label={`Select ${feat.title}`}
              aria-pressed={safeIndex === feat.id}
              className={`h-1.5 rounded transition-all duration-300 ease-in-out focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8c815c] ${
                safeIndex === feat.id ? "w-6 bg-[#8c815c]" : "w-1.5 bg-[#222222] hover:bg-[#8c815c]/50"
              }`}
            />
          ))}
        </nav>
      </div>
    </div>
  );
}

export default function FeaturesSection() {
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const isMobile = useIsMobile();
  const containerRef = useRef<HTMLElement>(null);

  useScrollReveal(containerRef);

  const handleBentoSelect = useCallback((id: number) => {
    setActiveIndex(id);
  }, []);

  const handleAccordionSelect = useCallback((id: number) => {
    setActiveIndex((prev) => (prev === id ? -1 : id));
  }, []);

  return (
    <section
      id="features"
      ref={containerRef}
      aria-labelledby="features-heading"
      className="bg-[#070707] border-b border-[#222222] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ── Section header ── */}
        <div className="flex flex-col items-center text-center mx-auto max-w-2xl reveal-item">
          <div className="mb-6 h-12 w-px draw-height" />
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#8c815c]">
            Platform capabilities
          </p>
          <h2
            id="features-heading"
            className="mt-3 text-3xl font-black uppercase tracking-tighter text-[#f4efe6] sm:text-4xl draw-line inline-block pb-2"
          >
            Everything you need to automate at scale
          </h2>
          <p className="mt-4 text-xs uppercase tracking-wider text-[#9a9488] max-w-lg leading-relaxed">
            Select any capability to explore. High-speed automation and industrial strength security combined.
          </p>
        </div>

        {isMobile ? (
          /* ── Mobile: Accordion ── */
          <div className="mt-12 reveal-item stagger-1">
            <div
              className="overflow-hidden rounded border border-[#222222] bg-[#0f0f0f]"
              role="list"
              aria-label="Platform features — tap to expand"
            >
              {BENTO_FEATURES.map((feature) => (
                <div key={feature.id} role="listitem">
                  <AccordionItem
                    feature={feature}
                    isActive={activeIndex === feature.id}
                    onSelect={() => handleAccordionSelect(feature.id)}
                  />
                </div>
              ))}
            </div>
          </div>
        ) : (
          /* ── Desktop: Bento Grid + Spotlight ── */
          <div className="mt-16">
            <div
              className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 lg:grid-rows-2 gap-4"
              role="list"
              aria-label="Platform features — click to select"
            >
              {BENTO_FEATURES.map((feature) => {
                const directionClass =
                  feature.id === 0 || feature.id === 3
                    ? "reveal-left"
                    : feature.id === 1 || feature.id === 4
                    ? "reveal-up"
                    : "reveal-right";
                
                const staggerClass =
                  feature.id === 0
                    ? "stagger-1"
                    : feature.id === 1 || feature.id === 3
                    ? "stagger-2"
                    : feature.id === 2 || feature.id === 4
                    ? "stagger-3"
                    : "stagger-4";

                return (
                  <div
                    key={feature.id}
                    role="listitem"
                    className={`${feature.gridClass} reveal-item ${directionClass} ${staggerClass}`}
                  >
                    <BentoCard
                      feature={feature}
                      isActive={activeIndex === feature.id}
                      onSelect={() => handleBentoSelect(feature.id)}
                    />
                  </div>
                );
              })}
            </div>

            <div className="reveal-item stagger-2">
              <SpotlightBar activeIndex={activeIndex} onSelect={handleBentoSelect} />
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
