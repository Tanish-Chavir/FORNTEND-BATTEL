// ─── Navigation ───────────────────────────────────────────────────────────────
export const NAV_LINKS = [
  { label: "Features", href: "#features" },
  { label: "Pricing", href: "#pricing" },
  { label: "Testimonials", href: "#testimonials" },
  { label: "Blog", href: "#" },
];

// ─── Features ─────────────────────────────────────────────────────────────────
export type Feature = {
  id: number;
  icon: string;
  title: string;
  description: string;
};

export const FEATURES: Feature[] = [
  {
    id: 1,
    icon: "⚡",
    title: "Blazing Fast Performance",
    description:
      "Deliver sub-second load times with our globally distributed edge network. Your users will never wait again.",
  },
  {
    id: 2,
    icon: "🔒",
    title: "Enterprise-Grade Security",
    description:
      "Bank-level encryption, SOC 2 compliance, and real-time threat detection keep your data safe around the clock.",
  },
  {
    id: 3,
    icon: "📊",
    title: "Actionable Analytics",
    description:
      "Turn raw data into clear insights with beautiful dashboards that update in real time — no SQL required.",
  },
  {
    id: 4,
    icon: "🔗",
    title: "Seamless Integrations",
    description:
      "Connect to 200+ tools you already use — Slack, Stripe, Salesforce, and more — with a single click.",
  },
  {
    id: 5,
    icon: "🤖",
    title: "AI-Powered Automation",
    description:
      "Let intelligent workflows handle repetitive tasks so your team can focus on what actually matters.",
  },
  {
    id: 6,
    icon: "🌍",
    title: "Global Scale",
    description:
      "Spin up in any region, auto-scale to millions of requests, and pay only for what you actually use.",
  },
];

// ─── Pricing ──────────────────────────────────────────────────────────────────
// Pricing data has been moved to lib/pricing.ts (PRICING_CONFIG).
// It supports multi-currency (USD, INR, EUR), annual/monthly billing,
// and dynamic price calculation via calculatePrice().
// Do NOT add hardcoded pricing here.

// ─── Testimonials ─────────────────────────────────────────────────────────────
export type Testimonial = {
  id: number;
  name: string;
  role: string;
  company: string;
  avatar: string;
  quote: string;
  rating: number;
};

export const TESTIMONIALS: Testimonial[] = [
  {
    id: 1,
    name: "Sarah Mitchell",
    role: "CTO",
    company: "NovaTech",
    avatar: "SM",
    quote:
      "Switching to this platform cut our deployment time by 70%. The developer experience is simply unmatched — our engineers are genuinely happy.",
    rating: 5,
  },
  {
    id: 2,
    name: "James Okafor",
    role: "Head of Engineering",
    company: "Scalepath",
    avatar: "JO",
    quote:
      "We evaluated 12 platforms before choosing this one. The analytics alone paid for the subscription in the first month.",
    rating: 5,
  },
  {
    id: 3,
    name: "Priya Sharma",
    role: "Founder & CEO",
    company: "Loopify",
    avatar: "PS",
    quote:
      "As a solo founder, I needed something that scales with me. This gave me enterprise capabilities without the enterprise overhead.",
    rating: 5,
  },
  {
    id: 4,
    name: "Lucas Fernández",
    role: "Product Manager",
    company: "Vortex Labs",
    avatar: "LF",
    quote:
      "The AI automation features are genuinely transformative. We automated our entire onboarding flow in a single afternoon.",
    rating: 5,
  },
  {
    id: 5,
    name: "Emily Chen",
    role: "VP of Operations",
    company: "Bridgeway",
    avatar: "EC",
    quote:
      "Reliability has been rock-solid — 99.99% uptime over 18 months. Our ops team finally sleeps through the night.",
    rating: 5,
  },
  {
    id: 6,
    name: "Arjun Patel",
    role: "Lead Developer",
    company: "Syncro",
    avatar: "AP",
    quote:
      "Integration with our existing stack took under an hour. The documentation is thorough and the support team is exceptional.",
    rating: 5,
  },
];

// ─── Social Proof Stats ────────────────────────────────────────────────────────
export const STATS = [
  { value: "12,000+", label: "Companies worldwide" },
  { value: "99.99%", label: "Uptime SLA" },
  { value: "4.9 / 5", label: "Average rating" },
  { value: "< 1s", label: "Median response time" },
];

// ─── Footer Links ──────────────────────────────────────────────────────────────
export const FOOTER_LINKS = {
  Product: ["Features", "Pricing", "Changelog", "Roadmap", "Status"],
  Company: ["About", "Blog", "Careers", "Press", "Partners"],
  Resources: ["Documentation", "API Reference", "Community", "Tutorials", "Support"],
  Legal: ["Privacy Policy", "Terms of Service", "Cookie Policy", "GDPR"],
};
