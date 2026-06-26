"use client";

import { useState, useCallback, useMemo, useRef, memo } from "react";
import Link from "next/link";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import {
  calculatePrice,
  PRICING_CONFIG,
  ALL_TIERS,
  ALL_CURRENCIES,
  type PricingTier,
  type Currency,
  type BillingCycle,
  type PriceResult,
} from "@/lib/pricing";

// ─── Types ─────────────────────────────────────────────────────────────────────
type HighlightedProp = { highlighted: boolean };
type TierStaticProps = { tier: PricingTier } & HighlightedProp;

// ─── 1. CheckIcon ──────────────────────────────────────────────────────────────
function CheckIcon({ highlighted }: HighlightedProp) {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      className={`mt-0.5 h-4 w-4 shrink-0 ${highlighted ? "text-[#f4efe6]" : "text-[#8c815c]"}`}
      aria-hidden="true"
    >
      <path d="M2.5 8.5l3.5 3.5 7-7" />
    </svg>
  );
}

// ─── 2. CardStaticHeader ───────────────────────────────────────────────────────
const CardStaticHeader = memo(function CardStaticHeader({
  tier,
  highlighted,
}: TierStaticProps) {
  const tierCfg = PRICING_CONFIG.tiers[tier];
  const hl = highlighted;

  return (
    <div className="relative">
      {/* Recommended badge — only for Pro */}
      {hl && (
        <div className="absolute -top-10 left-0" aria-hidden="true">
          <span className="inline-flex items-center gap-1 rounded bg-[#8c815c] px-3 py-1 text-[9px] font-black uppercase tracking-widest text-[#f4efe6]">
            ★ Most Popular
          </span>
        </div>
      )}

      {/* Tier name + tagline */}
      <div className="pt-2">
        <h3 className="text-sm font-black uppercase tracking-widest text-[#f4efe6]">
          {tierCfg.name}
        </h3>
        <p className="mt-2 text-xs uppercase tracking-wider text-[#9a9488]/60">
          {tierCfg.tagline}
        </p>
      </div>
    </div>
  );
});

// ─── 3. PriceDisplay ───────────────────────────────────────────────────────────
const PriceDisplay = memo(function PriceDisplay({
  tier,
  currency,
  billingCycle,
  highlighted,
}: {
  tier: PricingTier;
  currency: Currency;
  billingCycle: BillingCycle;
  highlighted: boolean;
}) {
  const hl = highlighted;

  // Cache object initialized once.
  const cacheRef = useRef<{
    inputs: { tier: PricingTier; currency: Currency; billingCycle: BillingCycle };
    result: PriceResult;
  } | null>(null);

  // Determine if inputs have changed.
  const inputsChanged =
    !cacheRef.current ||
    cacheRef.current.inputs.tier         !== tier         ||
    cacheRef.current.inputs.currency     !== currency     ||
    cacheRef.current.inputs.billingCycle !== billingCycle;

  if (inputsChanged) {
    cacheRef.current = {
      inputs: { tier, currency, billingCycle },
      result: calculatePrice(tier, currency, billingCycle),
    };
  }

  const result   = cacheRef.current!.result;
  const isAnnual = billingCycle === "annual";

  if (result.isFree) {
    return (
      <div
        className="mt-8 flex items-baseline gap-1.5"
        aria-live="polite"
        aria-atomic="true"
      >
        <span className="text-4xl font-black uppercase tracking-tight text-[#f4efe6]">
          Free
        </span>
        <span className="text-[10px] font-black uppercase tracking-widest text-[#8c815c]">
          forever
        </span>
      </div>
    );
  }

  return (
    <div className="mt-8" aria-live="polite" aria-atomic="true">
      {/* Original price (struck through on annual) */}
      {isAnnual && (
        <p
          aria-label={`Original monthly price: ${result.formatted.originalMonthly}`}
          className="text-xs font-black uppercase tracking-wider line-through text-[#9a9488]/40"
        >
          {result.formatted.originalMonthly} / mo
        </p>
      )}

      {/* Effective monthly price */}
      <div className="flex items-baseline gap-1.5">
        <span
          className="text-4xl font-black uppercase tracking-tight text-[#f4efe6]"
          aria-label={`${result.formatted.monthlyCharge} per month`}
        >
          {result.formatted.monthlyCharge}
        </span>
        <span className="text-[10px] font-black uppercase tracking-widest text-[#8c815c]">
          {PRICING_CONFIG.billing[billingCycle].suffix}
        </span>
      </div>

      {/* Annual savings badge */}
      {isAnnual && (
        <div
          className="mt-3 inline-flex items-center gap-1.5 rounded border border-emerald-500/20 bg-emerald-500/5 px-2.5 py-1 text-[9px] font-black uppercase tracking-widest text-emerald-400"
          aria-label={`You save ${result.formatted.savedPerYear} per year`}
        >
          Save {result.formatted.savedPerYear} / yr
        </div>
      )}

      {/* Billed annually note */}
      {isAnnual && (
        <p className="mt-2 text-[9px] uppercase tracking-wider text-[#9a9488]/45">
          Billed as {result.formatted.annualCharge} / year
        </p>
      )}
    </div>
  );
});

// ─── 4. CardCTA ───────────────────────────────────────────────────────────────
const CardCTA = memo(function CardCTA({ tier, highlighted }: TierStaticProps) {
  const tierCfg = PRICING_CONFIG.tiers[tier];
  const hl = highlighted;

  return (
    <Link
      href="#"
      aria-label={`${tierCfg.cta} for ${tierCfg.name} plan`}
      className={`mt-8 flex w-full items-center justify-center rounded border py-3.5 text-xs font-black uppercase tracking-widest btn-sweep ${
        hl
          ? "bg-[#8c815c] border-[#8c815c] text-[#f4efe6] hover:bg-transparent hover:text-[#8c815c]"
          : "bg-[#0f0f0f] border-[#222222] text-[#f4efe6] hover:border-[#8c815c] hover:text-[#8c815c]"
      }`}
    >
      {tierCfg.cta}
      <svg
        viewBox="0 0 16 16"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        className="ml-2 h-3.5 w-3.5 shrink-0"
        aria-hidden="true"
      >
        <path d="M6.25 3.75l4.25 4.25-4.25 4.25" />
      </svg>
    </Link>
  );
});

// ─── 5. CardFeatures ──────────────────────────────────────────────────────────
const CardFeatures = memo(function CardFeatures({
  tier,
  highlighted,
}: TierStaticProps) {
  const tierCfg = PRICING_CONFIG.tiers[tier];
  const hl = highlighted;

  return (
    <div className="mt-8 flex-1 border-t border-[#222222] pt-8">
      <p className="text-[10px] font-black uppercase tracking-[0.2em] text-[#8c815c]">
        Included capabilities
      </p>
      <ul className="mt-4 space-y-3.5" role="list" aria-label={`Features included in ${tierCfg.name} plan`}>
        {tierCfg.features.map((feat) => (
          <li key={feat} className="flex items-start gap-3">
            <CheckIcon highlighted={hl} />
            <span className="text-xs leading-tight text-[#9a9488]">{feat}</span>
          </li>
        ))}
      </ul>
    </div>
  );
});

// ─── 6. PricingCard ───────────────────────────────────────────────────────────
const PricingCard = memo(
  function PricingCard({
    tier,
    currency,
    billingCycle,
  }: {
    tier: PricingTier;
    currency: Currency;
    billingCycle: BillingCycle;
  }) {
    const tierCfg = PRICING_CONFIG.tiers[tier];
    const hl = tierCfg.isPopular;

    return (
      <article
        aria-label={`${tierCfg.name} plan`}
        className={`relative flex flex-col rounded border glow-card ${
          hl
            ? "border-[#8c815c] bg-[#151515]"
            : "border-[#222222] bg-[#0f0f0f]"
        }`}
      >
        <div className="flex flex-1 flex-col p-6">
          {/* Static details */}
          <CardStaticHeader tier={tier} highlighted={hl} />

          {/* Dynamic price */}
          <PriceDisplay
            tier={tier}
            currency={currency}
            billingCycle={billingCycle}
            highlighted={hl}
          />

          {/* Call to action */}
          <CardCTA tier={tier} highlighted={hl} />

          {/* Feature checklist */}
          <CardFeatures tier={tier} highlighted={hl} />
        </div>
      </article>
    );
  },
  (prevProps, nextProps) => {
    if (prevProps.tier !== nextProps.tier) return false;
    if (PRICING_CONFIG.tiers[nextProps.tier].isFree) return true;
    return (
      prevProps.currency     === nextProps.currency     &&
      prevProps.billingCycle === nextProps.billingCycle
    );
  }
);

// ─── 7. BillingToggle ─────────────────────────────────────────────────────────
const BillingToggle = memo(function BillingToggle({
  value,
  onChange,
}: {
  value: BillingCycle;
  onChange: (v: BillingCycle) => void;
}) {
  const cycles: { key: BillingCycle; label: string }[] = [
    { key: "monthly", label: "Monthly" },
    { key: "annual",  label: "Annual"  },
  ];

  return (
    <div
      className="inline-flex items-center gap-1 rounded border border-[#222222] bg-[#0f0f0f] p-1 select-none"
      role="group"
      aria-label="Billing cycle"
    >
      {cycles.map(({ key, label }) => (
        <button
          key={key}
          type="button"
          id={`billing-${key}`}
          aria-pressed={value === key}
          onClick={() => onChange(key)}
          className={`relative rounded px-4 py-1.5 text-[10px] font-black uppercase tracking-widest transition-all duration-200 ease-out focus:outline-none focus-visible:ring-1 focus-visible:ring-[#8c815c] ${
            value === key
              ? "bg-[#8c815c] text-[#f4efe6]"
              : "text-[#9a9488]/40 hover:text-[#f4efe6]"
          }`}
        >
          {label}
          {key === "annual" && (
            <span
              className={`ml-1.5 inline-block rounded bg-[#8c815c]/10 border border-[#8c815c]/25 px-1.5 py-0.5 text-[9px] font-black leading-none transition-colors duration-200 ${
                value === "annual" ? "text-[#f4efe6]" : "text-[#8c815c]"
              }`}
              aria-label="20% discount when billed annually"
            >
              −20%
            </span>
          )}
        </button>
      ))}
    </div>
  );
});

// ─── 8. CurrencyDropdown ──────────────────────────────────────────────────────
const CurrencyDropdown = memo(function CurrencyDropdown({
  value,
  onChange,
}: {
  value: Currency;
  onChange: (v: Currency) => void;
}) {
  return (
    <div className="relative select-none">
      <label htmlFor="currency-select" className="sr-only">
        Select currency
      </label>
      <div className="pointer-events-none absolute inset-y-0 right-3 flex items-center">
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.5"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-3 w-3 text-[#9a9488]"
          aria-hidden="true"
        >
          <path d="M4 6l4 4 4-4" />
        </svg>
      </div>
      <select
        id="currency-select"
        value={value}
        onChange={(e) => onChange(e.target.value as Currency)}
        className="appearance-none rounded border border-[#222222] bg-[#0f0f0f] py-1.5 pl-4 pr-9 text-[10px] font-black uppercase tracking-widest text-[#f4efe6] transition-colors hover:border-[#8c815c]/50 focus:border-[#8c815c] focus:outline-none focus:ring-1 focus:ring-[#8c815c]"
        aria-label="Currency selector"
      >
        {ALL_CURRENCIES.map((code) => {
          const cfg = PRICING_CONFIG.currencies[code];
          return (
            <option key={code} value={code} className="bg-[#0f0f0f] text-[#f4efe6]">
              {cfg.symbol} {cfg.code} — {cfg.label}
            </option>
          );
        })}
      </select>
    </div>
  );
});

// ─── 9. PricingSection ────────────────────────────────────────────────────────
export default function PricingSection() {
  const [billingCycle, setBillingCycle] = useState<BillingCycle>("monthly");
  const [currency,     setCurrency    ] = useState<Currency>("USD");
  const containerRef = useRef<HTMLElement>(null);

  useScrollReveal(containerRef);

  const handleBillingChange  = useCallback((v: BillingCycle) => setBillingCycle(v), []);
  const handleCurrencyChange = useCallback((v: Currency)     => setCurrency(v),     []);

  const enterpriseAnnualSavings = useMemo(
    () => calculatePrice("enterprise", currency, "annual").formatted.savedPerYear,
    [currency]
  );

  return (
    <section
      id="pricing"
      ref={containerRef}
      aria-labelledby="pricing-heading"
      className="bg-[#070707] border-b border-[#222222] py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* ── Section header ── */}
        <div className="flex flex-col items-center text-center mx-auto max-w-2xl reveal-item">
          <div className="mb-6 h-12 w-px draw-height" />
          <p className="text-[10px] font-black uppercase tracking-[0.25em] text-[#8c815c]">
            Transparent pricing
          </p>
          <h2
            id="pricing-heading"
            className="mt-3 text-3xl font-black uppercase tracking-tighter text-[#f4efe6] sm:text-4xl draw-line inline-block pb-2"
          >
            Start free. Scale as you grow.
          </h2>
          <p className="mt-4 text-xs uppercase tracking-wider text-[#9a9488] max-w-lg leading-relaxed">
            No hidden fees. Pick a plan built for your speed, upgrade or downgrade at any time.
          </p>
        </div>

        {/* ── Controls ── */}
        <div
          className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row sm:gap-5 reveal-item stagger-1"
          aria-label="Pricing controls"
        >
          <BillingToggle value={billingCycle} onChange={handleBillingChange} />
          <CurrencyDropdown value={currency} onChange={handleCurrencyChange} />
        </div>

        {/* ── Annual savings callout ── */}
        {billingCycle === "annual" && (
          <p className="mt-4 text-center text-[10px] font-black uppercase tracking-widest text-[#8c815c] reveal-item">
            🎉 Save up to <strong>{enterpriseAnnualSavings}</strong> / yr on Enterprise
          </p>
        )}

        {/* ── Cards grid ── */}
        <div
          className="mt-14 grid gap-6 lg:grid-cols-3 lg:items-start"
          aria-label="Pricing plans"
        >
          {ALL_TIERS.map((tier, idx) => {
            const directions = ["reveal-left", "reveal-up", "reveal-right"];
            const direction = directions[idx % 3];
            const staggers = ["stagger-1", "stagger-2", "stagger-3"];
            const stagger = staggers[idx % 3];

            return (
              <div key={tier} className={`reveal-item ${direction} ${stagger}`}>
                <PricingCard
                  tier={tier}
                  currency={currency}
                  billingCycle={billingCycle}
                />
              </div>
            );
          })}
        </div>

        {/* ── Trust row ── */}
        <div className="mt-14 flex flex-wrap items-center justify-center gap-x-8 gap-y-3 text-[10px] font-black uppercase tracking-widest text-[#9a9488]/40 reveal-item stagger-3">
          {[
            "✓ No credit card required",
            "✓ Cancel any time",
            "✓ 14-day free trial on paid plans",
            "✓ SOC 2 Type II certified",
          ].map((item) => (
            <span key={item} className="whitespace-nowrap">{item}</span>
          ))}
        </div>

        {/* ── FAQ nudge ── */}
        <p className="mt-10 text-center text-xs uppercase tracking-wider text-[#9a9488]/30 reveal-item stagger-4">
          Questions?{" "}
          <Link href="#" className="font-bold text-[#8c815c] underline-offset-2 hover:underline">
            Read FAQ
          </Link>{" "}
          or{" "}
          <Link href="#" className="font-bold text-[#8c815c] underline-offset-2 hover:underline">
            talk to sales
          </Link>
          .
        </p>
      </div>
    </section>
  );
}
