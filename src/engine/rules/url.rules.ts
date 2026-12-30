import type { ParsedUrlContext, UrlRule } from "../types";
import { isUrlShortenerHost } from "../utils/pattern-matcher";

const OFFICIAL_BRAND_DOMAINS: Record<string, string[]> = {
  sbi: ["onlinesbi.sbi", "sbi.co.in", "bank.sbi"],
  hdfc: ["hdfcbank.com", "hdfc.com"],
  icici: ["icicibank.com"],
  axis: ["axisbank.com"],
  paytm: ["paytm.com", "paytmbank.com"],
  phonepe: ["phonepe.com"],
  amazon: ["amazon.in", "amazon.com"],
  flipkart: ["flipkart.com"],
  irctc: ["irctc.co.in"],
  uidai: ["uidai.gov.in"],
  epfo: ["epfindia.gov.in"],
  paypal: ["paypal.com"],
  microsoft: ["microsoft.com", "live.com", "outlook.com"],
  apple: ["apple.com", "icloud.com"],
  google: ["google.com", "google.co.in"],
  netflix: ["netflix.com"],
  whatsapp: ["whatsapp.com"],
  fedex: ["fedex.com"],
  dhl: ["dhl.com"],
};

const BRAND_TYPO_PATTERNS: Array<{ brand: string; regex: RegExp }> = [
  { brand: "PayPal", regex: /\bpaypa1|paypai|peypal|pay-pal\b/i },
  { brand: "Amazon", regex: /\barnazon|amaz0n|amzon|amazone-?\w+\b/i },
  { brand: "SBI", regex: /\bsb1|onlinesb1|sbi-kyc|sbi-verify|sbi-update\b/i },
  { brand: "HDFC", regex: /\bhdfc-?kyc|hdfc-?verify|hdfcbank-?login\b/i },
  { brand: "ICICI", regex: /\bicic1|icici-?kyc|icicibank-?verify\b/i },
  { brand: "Paytm", regex: /\bpaytm-?kyc|paytm-?cashback|paytm-?verify\b/i },
  { brand: "PhonePe", regex: /\bphonepe-?cashback|phonepe-?reward|phonepe-?kyc\b/i },
  { brand: "Flipkart", regex: /\bflipkart-?bigbillion|flipkart-?prize|fl1pkart\b/i },
  { brand: "Microsoft", regex: /\bmicros0ft|mircosoft|micorsoft\b/i },
  { brand: "Google", regex: /\bg00gle|goog1e\b/i },
  { brand: "Apple", regex: /\bapp1e|apple-?id-?verify\b/i },
];

const HIGH_RISK_TLDS = new Set([
  "tk",
  "ml",
  "ga",
  "cf",
  "gq",
  "top",
  "xyz",
  "click",
  "loan",
  "buzz",
  "work",
  "zip",
  "mov",
]);

function isOfficialDomainForBrand(hostname: string, brand: string): boolean {
  const allowed = OFFICIAL_BRAND_DOMAINS[brand] ?? [];
  const host = hostname.toLowerCase();
  return allowed.some((d) => host === d || host.endsWith(`.${d}`));
}

export const URL_RULES: UrlRule[] = [
  {
    id: "URL-001",
    title: "IP-Address-Based URL",
    explanation:
      "The link uses a raw IP address instead of a registered domain name. Legitimate banks, shops, and services rarely ask users to log in via a raw IP address.",
    severity: "high",
    category: "domain-spoofing",
    weight: 35,
    evaluate: (ctx: ParsedUrlContext) => {
      const host = ctx.hostname.replace(/^\[|\]$/g, "");
      const isIpv4 = /^(?:\d{1,3}\.){3}\d{1,3}$/.test(host);
      const isIpv6 = host.includes(":");
      return isIpv4 || isIpv6 ? ctx.hostname : null;
    },
  },
  {
    id: "URL-002",
    title: "URL Shortener Used",
    explanation:
      "Shortened links hide the actual destination website until you click. Scammers use shorteners to bypass spam filters and conceal phishing domains.",
    severity: "medium",
    category: "suspicious-link",
    weight: 22,
    evaluate: (ctx: ParsedUrlContext) =>
      isUrlShortenerHost(ctx.hostname) ? ctx.hostname : null,
  },
  {
    id: "URL-003",
    title: "Misspelled or Lookalike Brand Domain",
    explanation:
      "The hostname appears to mimic or embed a well-known brand name outside its official domain—a common phishing technique.",
    severity: "high",
    category: "domain-spoofing",
    weight: 38,
    evaluate: (ctx: ParsedUrlContext) => {
      const host = ctx.hostname.toLowerCase();
      for (const item of BRAND_TYPO_PATTERNS) {
        if (item.regex.test(host)) {
          return `${item.brand} lookalike in "${host}"`;
        }
      }
      for (const brand of Object.keys(OFFICIAL_BRAND_DOMAINS)) {
        if (host.includes(brand) && !isOfficialDomainForBrand(host, brand)) {
          return `"${brand}" used on non-official domain "${host}"`;
        }
      }
      return null;
    },
  },
  {
    id: "URL-004",
    title: "Excessive Subdomains",
    explanation:
      "The URL has an unusually deep chain of subdomains. Attackers often prepend trusted names (like 'secure.sbi.login...') onto an unrelated root domain.",
    severity: "medium",
    category: "domain-spoofing",
    weight: 20,
    evaluate: (ctx: ParsedUrlContext) => {
      const parts = ctx.hostname.split(".").filter(Boolean);
      return parts.length >= 4 ? `${parts.length} domain labels (${ctx.hostname})` : null;
    },
  },
  {
    id: "URL-005",
    title: "Unencrypted HTTP Connection",
    explanation:
      "The link uses plain HTTP instead of HTTPS, meaning data sent to it is not encrypted. Note: HTTPS only encrypts traffic and never guarantees a website is legitimate.",
    severity: "medium",
    category: "suspicious-link",
    weight: 18,
    evaluate: (ctx: ParsedUrlContext) =>
      ctx.protocol === "http:" ? "http://" : null,
  },
  {
    id: "URL-006",
    title: "Embedded Credentials or '@' Trick in URL",
    explanation:
      "URLs containing '@' or username:password prefixes can deceive users into thinking they are visiting the domain before '@', while the browser actually navigates to the domain after '@'.",
    severity: "critical",
    category: "domain-spoofing",
    weight: 45,
    isCritical: true,
    evaluate: (ctx: ParsedUrlContext) => {
      if (ctx.username || ctx.password || ctx.raw.includes("@")) {
        return "Contains '@' or embedded userinfo";
      }
      return null;
    },
  },
  {
    id: "URL-007",
    title: "High-Risk or Frequently Abused Top-Level Domain",
    explanation:
      "The domain ends in a TLD frequently associated with disposable phishing campaigns. While legitimate sites can use these TLDs, extra verification is advised.",
    severity: "medium",
    category: "suspicious-link",
    weight: 16,
    evaluate: (ctx: ParsedUrlContext) => {
      const parts = ctx.hostname.toLowerCase().split(".");
      const tld = parts[parts.length - 1] ?? "";
      return HIGH_RISK_TLDS.has(tld) ? `.${tld}` : null;
    },
  },
  {
    id: "URL-008",
    title: "Punycode / Homograph Characters in Domain",
    explanation:
      "The hostname uses Punycode ('xn--') or non-ASCII characters, which can be used in homograph attacks to visually imitate trusted letters.",
    severity: "high",
    category: "domain-spoofing",
    weight: 30,
    evaluate: (ctx: ParsedUrlContext) => {
      if (ctx.hostname.toLowerCase().includes("xn--") || /[^\x00-\x7F]/.test(ctx.raw)) {
        return ctx.hostname;
      }
      return null;
    },
  },
  {
    id: "URL-009",
    title: "Deceptive Path or Redirect Query Parameters",
    explanation:
      "The URL path or query string contains sensitive action keywords (such as KYC, verify, login, prize, or open redirect parameters) often seen in phishing links.",
    severity: "medium",
    category: "suspicious-link",
    weight: 18,
    evaluate: (ctx: ParsedUrlContext) => {
      const pathAndQuery = `${ctx.pathname}${ctx.search}`.toLowerCase();
      const match = pathAndQuery.match(
        /(?:kyc[-_]?update|verify[-_]?account|claim[-_]?prize|upi[-_]?refund|redirect=https?|next=https?|url=https?)/i
      );
      return match ? match[0] : null;
    },
  },
  {
    id: "URL-010",
    title: "Unusual Hostname Structure or Non-Standard Port",
    explanation:
      "Excessive hyphens, very long domain names, or explicit non-standard port numbers are uncommon on official consumer banking or shopping portals.",
    severity: "low",
    category: "suspicious-link",
    weight: 12,
    evaluate: (ctx: ParsedUrlContext) => {
      const hyphenCount = (ctx.hostname.match(/-/g) ?? []).length;
      if (ctx.port && ctx.port !== "80" && ctx.port !== "443") {
        return `Port :${ctx.port}`;
      }
      if (hyphenCount >= 3 || ctx.hostname.length > 45) {
        return ctx.hostname;
      }
      return null;
    },
  },
];
