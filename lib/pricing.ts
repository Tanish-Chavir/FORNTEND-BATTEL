/**
 * lib/pricing.ts
 * ──────────────────────────────────────────────────────────────────────────────
 * Pricing matrix system for Launchpad.
 *
 * Architecture
 * ────────────
 * All pricing data lives in PRICING_CONFIG — a single multidimensional config
 * object organised along three axes:
 *
 *   Axis 1 → Tier          : basic | pro | enterprise
 *   Axis 2 → Currency      : USD | INR | EUR
 *   Axis 3 → Billing cycle : monthly | annual
 *
 * No raw numbers appear anywhere in the UI layer.
 * The UI only calls calculatePrice() and formatCurrency().
 *
 * Calculation rules
 * ─────────────────
 *   1. Base price is always defined in USD per month.
 *   2. Annual billing applies a flat ANNUAL_DISCOUNT (20%) to the monthly rate.
 *   3. Currency conversion is applied after the discount, using live-ish rates.
 *   4. Annual total = discounted monthly price × 12.
 *   5. Savings = (original monthly × 12) − (discounted monthly × 12), in target currency.
 *
 * ──────────────────────────────────────────────────────────────────────────────
 */

// ─── 1. Derived union types (single source of truth from config keys) ─────────

// These are declared after the config object; we use "interface merging" to
// get the exact literal unions. See bottom of file for type exports.

// ─── 2. The multidimensional configuration object ─────────────────────────────

export const PRICING_CONFIG = {
  /**
   * Tier axis.
   * basePriceUSD: the monthly price in USD before any discount or conversion.
   */
  tiers: {
    basic: {
      key: "basic",
      name: "Basic",
      tagline: "For side-projects and solo builders",
      basePriceUSD: 0,
      isFree: true,
      isPopular: false,
      features: [
        "Up to 3 workflows",
        "500 automation runs / month",
        "1 team member",
        "Community support",
        "Basic analytics",
      ],
      cta: "Get started free",
    },
    pro: {
      key: "pro",
      name: "Pro",
      tagline: "Everything growing teams need to ship faster",
      basePriceUSD: 49,
      isFree: false,
      isPopular: true,
      features: [
        "Unlimited workflows",
        "50,000 automation runs / month",
        "Up to 15 team members",
        "Priority email support",
        "Advanced analytics",
        "200+ integrations",
        "AI automation (1,000 runs/mo)",
      ],
      cta: "Start 14-day free trial",
    },
    enterprise: {
      key: "enterprise",
      name: "Enterprise",
      tagline: "Dedicated support and controls for large orgs",
      basePriceUSD: 199,
      isFree: false,
      isPopular: false,
      features: [
        "Unlimited everything",
        "Custom automation run limits",
        "Unlimited team members",
        "24/7 dedicated support",
        "Custom dashboards",
        "SSO & SAML",
        "Audit logs",
        "SLA guarantee",
      ],
      cta: "Contact sales",
    },
  },

  /**
   * Currency axis.
   *
   * rate     : conversion factor from 1 USD. E.g. 1 USD = 83.5 INR.
   * symbol   : the short display symbol prepended to the price.
   * code     : ISO 4217 code, used by Intl.NumberFormat.
   * locale   : BCP 47 locale tag that controls digit grouping conventions.
   *            en-IN uses the Indian lakh/crore grouping (1,00,000).
   * decimals : number of fraction digits to display in the UI.
   */
  currencies: {
    USD: {
      code: "USD",
      symbol: "$",
      label: "US Dollar",
      rate: 1,
      locale: "en-US",
      decimals: 0,
    },
    INR: {
      code: "INR",
      symbol: "₹",
      label: "Indian Rupee",
      rate: 83.5,
      locale: "en-IN",
      decimals: 0, // INR prices look cleaner without sub-rupee fractions
    },
    EUR: {
      code: "EUR",
      symbol: "€",
      label: "Euro",
      rate: 0.92,
      locale: "de-DE", // German locale: 1.234,56 €
      decimals: 0,
    },
  },

  /**
   * Billing cycle axis.
   *
   * discount : fractional annual discount (0 = no discount, 0.2 = 20% off).
   * label    : human-readable name used in the UI toggle.
   * suffix   : unit label appended after the price (e.g. "/ mo").
   */
  billing: {
    monthly: {
      key: "monthly",
      label: "Monthly",
      suffix: "/ mo",
      discount: 0,
    },
    annual: {
      key: "annual",
      label: "Annual",
      suffix: "/ mo",      // UI shows the per-month equivalent
      discount: 0.2,        // 20% off the monthly rate
      savingsBadge: "Save 20%",
    },
  },
} as const;

// ─── 3. Derived union types from config keys ──────────────────────────────────

/** "basic" | "pro" | "enterprise" */
export type PricingTier = keyof typeof PRICING_CONFIG.tiers;

/** "USD" | "INR" | "EUR" */
export type Currency = keyof typeof PRICING_CONFIG.currencies;

/** "monthly" | "annual" */
export type BillingCycle = keyof typeof PRICING_CONFIG.billing;

// ─── 4. Result types ──────────────────────────────────────────────────────────

/**
 * The structured result returned by calculatePrice().
 * All monetary values are already converted to the target currency.
 */
export type PriceResult = {
  /** Input parameters (passthrough for convenience) */
  tier: PricingTier;
  currency: Currency;
  billingCycle: BillingCycle;

  /** Raw numeric values in the target currency */
  amounts: {
    /** Effective monthly charge after discount, in target currency */
    monthlyCharge: number;
    /** Total charged per year (monthlyCharge × 12), in target currency */
    annualCharge: number;
    /** Original monthly charge with no discount, in target currency */
    originalMonthly: number;
    /** Amount saved per year vs monthly billing, in target currency */
    savedPerYear: number;
  };

  /** Pre-formatted strings ready to display in the UI */
  formatted: {
    /** E.g. "$39" or "₹3,248" */
    monthlyCharge: string;
    /** E.g. "$470" or "₹38,976" */
    annualCharge: string;
    /** E.g. "$49" or "₹4,092" — original price with no discount */
    originalMonthly: string;
    /** E.g. "$118" or "₹9,774" — yearly savings */
    savedPerYear: string;
  };

  /** Metadata about the discount applied */
  discount: {
    /** Applied discount as a fraction, e.g. 0.2 */
    rate: number;
    /** Applied discount as a percentage, e.g. 20 */
    percent: number;
    /** Whether any discount is applied */
    isDiscounted: boolean;
  };

  /** True when this tier has a $0 base price */
  isFree: boolean;
};

/**
 * Full price matrix: all tier × currency × billing combinations pre-computed.
 * Shape: PriceMatrix[tier][currency][billingCycle] = PriceResult
 */
export type PriceMatrix = {
  [T in PricingTier]: {
    [C in Currency]: {
      [B in BillingCycle]: PriceResult;
    };
  };
};

// ─── 5. Utility: currency formatter ──────────────────────────────────────────

/**
 * formatCurrency
 * ─────────────────────────────────────────────────────────────────────────────
 * Formats a raw number as a locale-aware currency string using the native
 * Intl.NumberFormat API. No external libraries required.
 *
 * @param amount    The numeric amount to format (already in target currency)
 * @param currency  The ISO currency code ("USD" | "INR" | "EUR")
 * @returns         A formatted string, e.g. "$49", "₹4,092", "46 €"
 *
 * @example
 *   formatCurrency(49, "USD")   // "$49"
 *   formatCurrency(4091.5, "INR") // "₹4,092"
 *   formatCurrency(45.08, "EUR")  // "45 €"
 */
export function formatCurrency(amount: number, currency: Currency): string {
  const { code, locale, decimals } = PRICING_CONFIG.currencies[currency];

  return new Intl.NumberFormat(locale, {
    style: "currency",
    currency: code,
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  }).format(amount);
}

// ─── 6. Core: price calculator ───────────────────────────────────────────────

/**
 * calculatePrice
 * ─────────────────────────────────────────────────────────────────────────────
 * Derives the final price for a given tier / currency / billing combination.
 *
 * Calculation steps:
 *   1. Read base monthly price (USD) from the tier config.
 *   2. Apply the billing-cycle discount to get the effective monthly rate.
 *   3. Multiply by the currency conversion rate.
 *   4. Compute the annual total and savings relative to undiscounted price.
 *   5. Format all values using Intl.NumberFormat via formatCurrency().
 *
 * @param tier          Pricing tier key ("basic" | "pro" | "enterprise")
 * @param currency      Target currency ("USD" | "INR" | "EUR")
 * @param billingCycle  Billing frequency ("monthly" | "annual")
 * @returns             A fully-typed PriceResult object
 *
 * @example
 *   calculatePrice("pro", "INR", "annual")
 *   // → { amounts: { monthlyCharge: 3281, annualCharge: 39372, ... }, ... }
 */
export function calculatePrice(
  tier: PricingTier,
  currency: Currency,
  billingCycle: BillingCycle
): PriceResult {
  // ── Pull config for each axis ──────────────────────────────────────────────
  const tierCfg     = PRICING_CONFIG.tiers[tier];
  const currencyCfg = PRICING_CONFIG.currencies[currency];
  const billingCfg  = PRICING_CONFIG.billing[billingCycle];

  // ── Step 1: Base monthly price in USD ─────────────────────────────────────
  const basePriceUSD = tierCfg.basePriceUSD;

  // ── Step 2: Apply discount (annual billing = 20% off) ─────────────────────
  const discountRate           = billingCfg.discount;
  const discountedMonthlyUSD   = basePriceUSD * (1 - discountRate);
  const originalMonthlyUSD     = basePriceUSD;

  // ── Step 3: Convert to target currency ────────────────────────────────────
  const conversionRate         = currencyCfg.rate;
  const monthlyCharge          = discountedMonthlyUSD * conversionRate;
  const originalMonthly        = originalMonthlyUSD  * conversionRate;

  // ── Step 4: Compute annual totals ─────────────────────────────────────────
  const annualCharge           = monthlyCharge  * 12;
  const originalAnnual         = originalMonthly * 12;
  const savedPerYear           = originalAnnual - annualCharge;

  // ── Step 5: Format all values ─────────────────────────────────────────────
  const formatted = {
    monthlyCharge  : formatCurrency(monthlyCharge,  currency),
    annualCharge   : formatCurrency(annualCharge,   currency),
    originalMonthly: formatCurrency(originalMonthly, currency),
    savedPerYear   : formatCurrency(savedPerYear,   currency),
  };

  return {
    tier,
    currency,
    billingCycle,
    amounts: {
      monthlyCharge,
      annualCharge,
      originalMonthly,
      savedPerYear,
    },
    formatted,
    discount: {
      rate       : discountRate,
      percent    : discountRate * 100,
      isDiscounted: discountRate > 0,
    },
    isFree: basePriceUSD === 0,
  };
}

// ─── 7. Helper: full price matrix ────────────────────────────────────────────

/**
 * buildPriceMatrix
 * ─────────────────────────────────────────────────────────────────────────────
 * Pre-computes every tier × currency × billing combination and returns them
 * as a nested lookup object. Useful for initialising UI state without
 * triggering repeated recalculations.
 *
 * @returns PriceMatrix — a 3D object of all 18 price combinations (3×3×2)
 *
 * @example
 *   const matrix = buildPriceMatrix();
 *   matrix.pro.INR.annual.formatted.monthlyCharge  // "₹3,281"
 *   matrix.enterprise.EUR.monthly.amounts.monthlyCharge // 183.08
 */
export function buildPriceMatrix(): PriceMatrix {
  const tiers    = Object.keys(PRICING_CONFIG.tiers)     as PricingTier[];
  const currencies = Object.keys(PRICING_CONFIG.currencies) as Currency[];
  const cycles   = Object.keys(PRICING_CONFIG.billing)    as BillingCycle[];

  // Build iteratively with typed accumulator
  return tiers.reduce((tierAcc, tier) => {
    tierAcc[tier] = currencies.reduce((currAcc, currency) => {
      currAcc[currency] = cycles.reduce((cycleAcc, cycle) => {
        cycleAcc[cycle] = calculatePrice(tier, currency, cycle);
        return cycleAcc;
      }, {} as Record<BillingCycle, PriceResult>);
      return currAcc;
    }, {} as Record<Currency, Record<BillingCycle, PriceResult>>);
    return tierAcc;
  }, {} as PriceMatrix);
}

// ─── 8. Helper: tier metadata accessor ───────────────────────────────────────

/**
 * getTierConfig
 * Returns the static (non-monetary) metadata for a given tier.
 * Safe to call without knowing currency or billing cycle.
 *
 * @example
 *   getTierConfig("pro").features  // [...features array]
 *   getTierConfig("enterprise").cta // "Contact sales"
 */
export function getTierConfig(tier: PricingTier) {
  return PRICING_CONFIG.tiers[tier];
}

/**
 * getCurrencyConfig
 * Returns the static metadata for a given currency.
 *
 * @example
 *   getCurrencyConfig("INR").symbol  // "₹"
 *   getCurrencyConfig("EUR").rate    // 0.92
 */
export function getCurrencyConfig(currency: Currency) {
  return PRICING_CONFIG.currencies[currency];
}

/**
 * getBillingConfig
 * Returns the static metadata for a given billing cycle.
 *
 * @example
 *   getBillingConfig("annual").discount      // 0.2
 *   getBillingConfig("annual").savingsBadge  // "Save 20%"
 */
export function getBillingConfig(cycle: BillingCycle) {
  return PRICING_CONFIG.billing[cycle];
}

// ─── 9. Convenience: list helpers for UI iteration ───────────────────────────

/** Array of all tier keys in display order: basic → pro → enterprise */
export const ALL_TIERS: PricingTier[] = ["basic", "pro", "enterprise"];

/** Array of all supported currencies */
export const ALL_CURRENCIES: Currency[] = ["USD", "INR", "EUR"];

/** Array of all billing cycles */
export const ALL_BILLING_CYCLES: BillingCycle[] = ["monthly", "annual"];
