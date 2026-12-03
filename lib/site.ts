export const SITE_NAME = "Japan Tax-Free Refund Checker";

export const SITE_TAGLINE =
  "From November 1, 2026, Japan refunds consumption tax at departure instead of removing it at the till. Check which receipts qualify, how much tax you get back, and your 90-day customs deadline.";

export const DISCLAIMER_SHORT = "Educational estimate, not tax advice. Rules can change; check official sources.";

export const HONESTY =
  "Rules as of 2026-10-09 from the Japan Tourism Agency, National Tax Agency, and JNTO. The shop, its refund operator, and Japan Customs decide; operators may deduct a fee. Not affiliated with any government agency or shop.";

/** Live on GitHub Pages under the repo name. Not linked while the Vercel account returns 402. */
function pagesTool(name: string, label: string, path = ""): { href: string; label: string } {
  const suffix = path ? (path.startsWith("/") ? path : `/${path}`) : "/";
  return { href: `https://akiba-labs.github.io/${name}${suffix}`, label };
}

export const SIBLING_TOOLS = [
  pagesTool("japan-luggage", "Japan Luggage Check"),
  pagesTool("japan-visa-fee", "Japan Visa Fee Calculator"),
  pagesTool("kyushu-travel-discount", "Kyushu Travel Discount"),
  pagesTool("japan-customs-allowance", "Japan Customs Allowance"),
  pagesTool("japan-tb-screening", "Japan TB Screening (JPETS)"),
  pagesTool("japan-dual-pricing", "Japan Dual Pricing"),
  pagesTool("japan-alert-decoder", "Japan Alert Decoder"),
  pagesTool("japan-pr-check", "Japan PR Guideline Check"),
  pagesTool("japan-intl-postage", "Japan International Postage 2027"),
  pagesTool("japan-reentry-check", "Japan Re-entry Deadline Check"),
  pagesTool("japan-overseas-dependents", "Japan Overseas Dependents Check"),
  pagesTool("japan-parttime-check", "Japan Part-time Work Check"),
  pagesTool("japan-driving-check", "Japan Driving Check"),
  pagesTool("japan-trip-brain", "Japan Trip Brain"),
  pagesTool("hotel-ota-calculator", "Hotel OTA Calculator"),
  pagesTool("house-rules-check", "House Rules Check"),
  pagesTool("japan-mynumber-card-check", "Japan My Number Card Check"),
  pagesTool("japan-hsp-points", "Japan HSP Points Calculator"),
  pagesTool("japan-pet-quarantine", "Japan Pet Quarantine Check"),
  pagesTool("japan-leaving-tax", "Japan Leaving Tax Check"),
  pagesTool("japan-disaster-prep", "Japan Disaster Prep Check"),
  pagesTool("japan-lost-item", "Japan Lost Item Check"),
  pagesTool("japan-medical-cost-cap", "Japan High-Cost Medical Expense Check"),
  pagesTool("japan-job-loss", "Japan Job Loss Check"),
  pagesTool("japan-visa-renewal", "Japan Visa Renewal Window Check"),
  pagesTool("japan-jlpt-check", "Japan JLPT Level Check"),
  pagesTool("japan-graduate-visa", "Japan Graduate Visa Check"),
  pagesTool("pitch-roast", "Pitch Roast"),
  pagesTool("fund-fix-flee", "Founder Scorecard"),
  pagesTool("saas-bill-cutter", "SaaS Bill Cutter"),
  pagesTool("ads-risk-check", "Ads Risk Check"),
  pagesTool("faceless-yt-risk-check", "Faceless YT Reality Check"),
  pagesTool("appgate-pack", "AppGate Pack", "/check"),
  pagesTool("ai-bottleneck-map", "AI Bottleneck Map"),
  pagesTool("viral-attention-map", "Viral Attention Map"),
];

/** free-agent-tools has no GitHub Pages site. Render as text, never as a link. */
export const AGENT_API_NOTE = "Agent API: coming back soon";

export function getSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");
  const production = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (production) return `https://${production.replace(/^https?:\/\//, "")}`;
  const vercel = process.env.VERCEL_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "")}`;
  return "https://japan-tax-free-refund.vercel.app";
}
