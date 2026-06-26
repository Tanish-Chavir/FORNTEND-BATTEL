"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/useScrollReveal";

const DASHBOARD_STATS = [
  { label: "Tasks automated", value: "2.4M", icon: "⚡" },
  { label: "Time saved / week", value: "1,840 h", icon: "⏱" },
  { label: "Accuracy rate", value: "99.7%", icon: "🎯" },
  { label: "Active workflows", value: "3,201", icon: "🔄" },
] as const;

const WORKFLOW_NODES = [
  { id: "trigger", label: "Trigger", color: "border-[#8c815c]/40 text-[#8c815c]", x: "left-0", y: "top-4" },
  { id: "ai-step", label: "AI Agent", color: "border-[#f4efe6]/40 text-[#f4efe6]", x: "left-1/3", y: "top-0" },
  { id: "action", label: "Action", color: "border-[#8c815c]/40 text-[#8c815c]", x: "left-2/3", y: "top-4" },
  { id: "done", label: "Done ✓", color: "border-emerald-500/40 text-emerald-400", x: "right-0", y: "top-4" },
] as const;

const BAR_HEIGHTS = [35, 55, 45, 70, 60, 88, 72, 92, 78, 100, 85, 95];

export default function HeroSection() {
  const bgRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const containerRef = useRef<HTMLElement>(null);

  useScrollReveal(containerRef);

  useEffect(() => {
    const handleScroll = () => {
      const scrolled = window.scrollY;
      if (bgRef.current) {
        bgRef.current.style.transform = `translateY(${scrolled * 0.15}px)`;
      }
      if (gridRef.current) {
        gridRef.current.style.transform = `translateY(${scrolled * 0.08}px)`;
      }
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <section
      id="hero"
      ref={containerRef}
      aria-labelledby="hero-heading"
      className="relative overflow-hidden bg-[#070707] noise-bg border-b border-[#222222] select-none"
    >
      {/* ── Layered parallax background ── */}
      <div
        ref={bgRef}
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-10%,rgba(140,129,92,0.12),transparent)] pointer-events-none"
      />

      {/* Subtle grid overlay (parallax) */}
      <div
        ref={gridRef}
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,rgba(244,239,230,0.02)_1px,transparent_1px),linear-gradient(to_bottom,rgba(244,239,230,0.02)_1px,transparent_1px)] bg-[size:80px_80px]"
      />

      {/* ── Content ── */}
      <div className="relative mx-auto max-w-7xl px-4 pt-16 pb-24 sm:px-6 sm:pt-24 sm:pb-32 lg:px-8 lg:pt-32 lg:pb-40">
        <div className="mx-auto max-w-3xl text-center">

          {/* Eyebrow badge */}
          <div
            role="note"
            aria-label="Product announcement: Now in Public Beta"
            className="mb-8 inline-flex items-center gap-3 rounded-full border border-[#222222] bg-[#0f0f0f] px-5 py-2 reveal-item"
          >
            <span
              className="h-2 w-2 rounded-full bg-[#8c815c]"
              aria-hidden="true"
            />
            <span className="text-[10px] font-black uppercase tracking-[0.25em] text-[#9a9488]">
              AI Automation · Public Beta
            </span>
          </div>

          {/* ── Primary Headline ── */}
          <h1
            id="hero-heading"
            className="text-4xl font-black leading-[1.05] tracking-tighter text-[#f4efe6] uppercase sm:text-6xl lg:text-[4.25rem] reveal-item"
          >
            <span className="word-reveal-container">
              <span className="word-reveal-item stagger-1">Automate</span>
            </span>{" "}
            <span className="word-reveal-container">
              <span className="word-reveal-item stagger-2">the</span>
            </span>{" "}
            <span className="word-reveal-container">
              <span className="word-reveal-item stagger-3">busywork.</span>
            </span>{"  "}
            <span className="word-reveal-container">
              <span
                className="word-reveal-item text-transparent"
                style={{
                  WebkitTextStroke: "1px #f4efe6",
                }}
                aria-label="Ship what matters."
              >
                <span className="stagger-4">Ship</span>{" "}
                <span className="stagger-5">what</span>{" "}
                <span className="stagger-6">matters.</span>
              </span>
            </span>
          </h1>

          {/* ── Subheading ── */}
          <p
            className="mx-auto mt-8 max-w-2xl text-sm leading-relaxed tracking-wider text-[#9a9488] uppercase reveal-item stagger-4"
            aria-describedby="hero-heading"
          >
            Launchpad uses AI to eliminate repetitive workflows, surface real-time insights,
            and let your team focus on the 20% of work that drives 80% of your results.
          </p>

          {/* ── CTA Buttons ── */}
          <div
            className="mt-10 flex flex-col items-center justify-center gap-4 sm:flex-row reveal-item stagger-5"
            role="group"
            aria-label="Primary calls to action"
          >
            {/* Primary CTA */}
            <Link
              href="#pricing"
              id="cta-free-trial"
              aria-label="Start your free 14-day trial — no credit card required"
              className="group relative inline-flex w-full items-center justify-center overflow-hidden rounded border border-[#8c815c] bg-[#8c815c] px-8 py-3.5 text-xs font-black uppercase tracking-widest text-[#f4efe6] transition-all duration-200 hover:bg-transparent hover:text-[#8c815c] sm:w-auto btn-sweep"
            >
              Start Free Trial
            </Link>

            {/* Secondary CTA */}
            <Link
              href="#pricing"
              id="cta-view-pricing"
              aria-label="View pricing plans"
              className="inline-flex w-full items-center justify-center gap-2 rounded border border-[#222222] bg-[#0f0f0f] px-8 py-3.5 text-xs font-black uppercase tracking-widest text-[#f4efe6] transition-all duration-200 hover:border-[#8c815c] hover:text-[#8c815c] sm:w-auto btn-sweep"
            >
              View Pricing
              <svg
                className="h-4.5 w-4.5 transition-transform duration-200 group-hover:translate-x-1"
                viewBox="0 0 16 16"
                fill="none"
                aria-hidden="true"
                focusable="false"
              >
                <path
                  d="M3 8h10M9 4l4 4-4 4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </Link>
          </div>

          {/* ── Trust micro-copy ── */}
          <p className="mt-6 text-[10px] uppercase tracking-widest text-[#8c815c] font-black reveal-item stagger-6" aria-label="No commitment required">
            ✓&nbsp;14-day trial&nbsp;&nbsp;·&nbsp;&nbsp;✓&nbsp;No credit card&nbsp;&nbsp;·&nbsp;&nbsp;✓&nbsp;Cancel anytime
          </p>
        </div>

        {/* ─────────────────────────────────────────────────────
            Dashboard Mockup
        ───────────────────────────────────────────────────── */}
        <div
          className="relative mx-auto mt-16 max-w-4xl reveal-item stagger-5"
          role="img"
          aria-label="Screenshot of the Launchpad AI automation dashboard"
        >
          {/* Main frame */}
          <div className="overflow-hidden rounded border border-[#222222] bg-[#0c0c0c] shadow-2xl">
            {/* Browser chrome bar */}
            <div
              className="flex items-center gap-2 border-b border-[#222222] bg-[#0f0f0f] px-4 py-3"
              aria-hidden="true"
            >
              <span className="h-2.5 w-2.5 rounded-full bg-[#222222]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#222222]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#222222]" />
              <div className="ml-3 flex-1 rounded bg-[#070707] border border-[#222222] px-4 py-1 text-center text-[10px] tracking-wider text-[#9a9488]">
                app.launchpad.io/automations
              </div>
              <div className="flex items-center gap-1.5 rounded-full bg-[#8c815c]/10 border border-[#8c815c]/20 px-2.5 py-0.5">
                <span className="h-1.5 w-1.5 rounded-full bg-[#8c815c] animate-pulse" />
                <span className="text-[9px] uppercase tracking-widest font-black text-[#8c815c]">Active</span>
              </div>
            </div>

            {/* Dashboard body */}
            <div className="grid grid-cols-12 gap-4 p-5 lg:p-6" aria-hidden="true">
              {/* Sidebar */}
              <nav className="col-span-2 hidden space-y-1 lg:block" aria-label="Dashboard navigation (decorative)">
                {[
                  { label: "Automations", active: true },
                  { label: "Workflows", active: false },
                  { label: "Analytics", active: false },
                  { label: "Integrations", active: false },
                  { label: "Settings", active: false },
                ].map((item) => (
                  <div
                    key={item.label}
                    className={`rounded px-3 py-2 text-[10px] uppercase tracking-wider font-bold transition-all duration-200 ${
                      item.active
                        ? "bg-[#8c815c]/10 border border-[#8c815c]/20 text-[#8c815c]"
                        : "text-[#9a9488]/40 hover:text-[#f4efe6] hover:bg-[#151515]"
                    }`}
                  >
                    {item.label}
                  </div>
                ))}
              </nav>

              {/* Main panel */}
              <div className="col-span-12 space-y-4 lg:col-span-10">
                {/* Stats row */}
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {DASHBOARD_STATS.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded border border-[#222222] bg-[#0f0f0f] p-3 glow-card"
                    >
                      <div className="flex items-center justify-between">
                        <p className="text-[9px] font-black uppercase tracking-widest text-[#9a9488]/50">
                          {stat.label}
                        </p>
                        <span className="text-xs">{stat.icon}</span>
                      </div>
                      <p className="mt-1 text-lg font-black text-[#f4efe6]">{stat.value}</p>
                      <p className="mt-0.5 text-[8px] uppercase tracking-widest text-[#8c815c]">↑ 12% WEEKLY</p>
                    </div>
                  ))}
                </div>

                {/* Workflow builder row */}
                <div className="rounded border border-[#222222] bg-[#0f0f0f] p-4 glow-card">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-[10px] uppercase tracking-widest font-black text-[#f4efe6]/70">Active Workflow — Lead Qualification AI</p>
                    <span className="rounded border border-[#8c815c]/30 bg-[#8c815c]/5 px-2 py-0.5 text-[8px] font-black uppercase tracking-widest text-[#8c815c]">
                      RUNNING
                    </span>
                  </div>

                  {/* Node row */}
                  <div className="relative flex items-center justify-between gap-2">
                    {WORKFLOW_NODES.map((node, i) => (
                      <div key={node.id} className="flex flex-1 flex-col items-center gap-1.5">
                        <div
                          className={`flex h-10 w-full max-w-[95px] items-center justify-center rounded border bg-[#070707] text-[10px] font-black uppercase tracking-wider ${node.color}`}
                        >
                          {node.label}
                        </div>
                        {/* Connector arrow */}
                        {i < WORKFLOW_NODES.length - 1 && (
                          <div className="absolute left-0 top-5 hidden h-px w-full -z-10 bg-[#222222] sm:block" />
                        )}
                      </div>
                    ))}
                  </div>
                </div>

                {/* Chart row */}
                <div className="rounded border border-[#222222] bg-[#0f0f0f] p-4 glow-card">
                  <div className="mb-3 flex items-center justify-between">
                    <p className="text-[10px] uppercase tracking-widest font-black text-[#f4efe6]/70">Automation runs — last 30 days</p>
                    <span className="text-[9px] uppercase tracking-widest font-black text-[#8c815c] hover:underline cursor-pointer">Report →</span>
                  </div>
                  <div className="flex h-24 items-end gap-1.5">
                    {BAR_HEIGHTS.map((h, i) => (
                      <div
                        key={i}
                        className="flex-1 rounded-t bg-gradient-to-t from-[#8c815c]/20 to-[#8c815c]/60 transition-all duration-300 hover:to-[#f4efe6]"
                        style={{ height: `${h}%` }}
                      />
                    ))}
                  </div>
                  <div className="mt-2 flex justify-between text-[9px] font-bold uppercase tracking-wider text-[#9a9488]/40">
                    <span>Jun 1</span>
                    <span>Jun 15</span>
                    <span>Jun 26</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Floating notification — bottom left */}
          <div
            className="absolute -bottom-5 left-6 hidden items-center gap-3 rounded border border-[#222222] bg-[#0f0f0f] px-4 py-2.5 shadow-xl sm:flex reveal-item reveal-left stagger-7"
            aria-hidden="true"
          >
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded bg-[#8c815c]/10 text-xs border border-[#8c815c]/20">
              🤖
            </span>
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-[#f4efe6]">AI classified 840 leads</p>
              <p className="text-[8px] uppercase tracking-widest text-[#9a9488]/50">just now · 0 human hours</p>
            </div>
          </div>

          {/* Floating notification — top right */}
          <div
            className="absolute -top-5 right-6 hidden items-center gap-2.5 rounded border border-[#222222] bg-[#0f0f0f] px-4 py-2.5 shadow-xl sm:flex reveal-item reveal-right stagger-8"
            aria-hidden="true"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-[#8c815c]/10 text-xs border border-[#8c815c]/20">
              ✓
            </span>
            <div>
              <p className="text-[10px] font-black uppercase tracking-wider text-[#f4efe6]">Workflow deployed</p>
              <p className="text-[8px] uppercase tracking-widest text-[#9a9488]/50">3 seconds ago</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
