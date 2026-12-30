import type { EmailRule, ParsedEmailContext } from "../types";
import { isUrlShortenerHost, matchAnyPattern } from "../utils/pattern-matcher";
import { parseUrlSafely } from "../analyzers/url.analyzer";

const FREE_EMAIL_PROVIDERS = new Set([
  "gmail.com",
  "yahoo.com",
  "yahoo.co.in",
  "outlook.com",
  "hotmail.com",
  "live.com",
  "rediffmail.com",
  "proton.me",
  "protonmail.com",
]);

const BRAND_KEYWORDS = [
  "sbi",
  "hdfc",
  "icici",
  "axis",
  "paytm",
  "phonepe",
  "amazon",
  "flipkart",
  "paypal",
  "microsoft",
  "apple",
  "google",
  "netflix",
  "income tax",
  "irctc",
  "rbi",
];

export const EMAIL_RULES: EmailRule[] = [
  {
    id: "EML-001",
    title: "Sender Display Name & Domain Mismatch",
    explanation:
      "The sender's display name references a bank, brand, or official organization, but the actual email address comes from a different or unrelated domain.",
    severity: "high",
    category: "email-spoofing",
    weight: 35,
    evaluate: (ctx: ParsedEmailContext) => {
      const display = ctx.senderDisplayName.toLowerCase();
      const domain = ctx.senderDomain.toLowerCase();
      if (!display || !domain) return null;

      for (const brand of BRAND_KEYWORDS) {
        if (display.includes(brand) && !domain.includes(brand.replace(/\s+/g, ""))) {
          return `Display "${ctx.senderDisplayName}" vs domain "@${domain}"`;
        }
      }
      return null;
    },
  },
  {
    id: "EML-002",
    title: "Official Claim Sent from Free Webmail Provider",
    explanation:
      "The email claims to represent a bank, government office, or major company while using a free personal email provider (such as Gmail or Outlook).",
    severity: "high",
    category: "email-spoofing",
    weight: 30,
    evaluate: (ctx: ParsedEmailContext) => {
      const domain = ctx.senderDomain.toLowerCase();
      if (!FREE_EMAIL_PROVIDERS.has(domain)) return null;
      const combined = `${ctx.senderDisplayName} ${ctx.subject}`.toLowerCase();
      for (const brand of BRAND_KEYWORDS) {
        if (combined.includes(brand)) {
          return `"${brand}" claimed from @${domain}`;
        }
      }
      if (/\b(?:support|security|kyc|billing|official|notice|tax)\b/i.test(combined)) {
        return `Official-sounding subject/name from @${domain}`;
      }
      return null;
    },
  },
  {
    id: "EML-003",
    title: "Credential, OTP, or Password Request",
    explanation:
      "The email asks you to reply with or enter your password, OTP, PIN, CVV, or banking credentials. Legitimate organizations never ask for these via email.",
    severity: "critical",
    category: "credential-theft",
    weight: 45,
    isCritical: true,
    evaluate: (ctx: ParsedEmailContext) => {
      const text = `${ctx.subject} ${ctx.body}`;
      return matchAnyPattern(text, [
        /\b(?:share|send|reply\s+with|enter|confirm|verify)\s+(?:your\s+)?(?:password|otp|upi\s*pin|cvv|pin|login\s+credentials)\b/i,
        /\breset\s+your\s+password\s+immediately\b/i,
      ]);
    },
  },
  {
    id: "EML-004",
    title: "Fake Account Suspension or Urgent Warning",
    explanation:
      "Urgent threats that your account, mailbox, or payment method will be closed within hours are used to panic you into clicking phishing links.",
    severity: "high",
    category: "urgency-coercion",
    weight: 26,
    evaluate: (ctx: ParsedEmailContext) => {
      const text = `${ctx.subject} ${ctx.body}`;
      return matchAnyPattern(text, [
        /\b(?:account|mailbox|subscription|kyc)\s+(?:will\s+be|has\s+been)\s+(?:suspended|locked|terminated|deactivated|closed)\b/i,
        /\b(?:action\s+required|urgent\s+verification|within\s+24\s+hours|immediate\s+attention)\b/i,
      ]);
    },
  },
  {
    id: "EML-005",
    title: "Suspicious Payment, Invoice, or Refund Request",
    explanation:
      "Unexpected invoices, wire transfer requests, or tax refund claims in emails are common vectors for Business Email Compromise (BEC) and billing scams.",
    severity: "high",
    category: "payment-fraud",
    weight: 26,
    evaluate: (ctx: ParsedEmailContext) => {
      const text = `${ctx.subject} ${ctx.body}`;
      return matchAnyPattern(text, [
        /\b(?:wire\s+transfer|urgent\s+payment|overdue\s+invoice|pay\s+now\s+to\s+avoid|processing\s+fee)\b/i,
        /\b(?:tax\s+refund|unclaimed\s+refund|claim\s+your\s+refund)\b/i,
      ]);
    },
  },
  {
    id: "EML-006",
    title: "Suspicious Link Found in Email Body",
    explanation:
      "The email body contains a shortened URL, raw IP link, or unencrypted HTTP link, which is frequently used to mask credential-harvesting pages.",
    severity: "medium",
    category: "suspicious-link",
    weight: 20,
    evaluate: (ctx: ParsedEmailContext) => {
      for (const url of ctx.extractedUrls) {
        const parsed = parseUrlSafely(url);
        if (!parsed.isValid) continue;
        if (isUrlShortenerHost(parsed.hostname)) {
          return `Shortened link (${parsed.hostname})`;
        }
        if (/^(?:\d{1,3}\.){3}\d{1,3}$/.test(parsed.hostname)) {
          return `IP link (${parsed.hostname})`;
        }
        if (parsed.protocol === "http:") {
          return `Unencrypted HTTP link (${parsed.hostname})`;
        }
      }
      return null;
    },
  },
  {
    id: "EML-007",
    title: "Attachment or Macro Execution Lure",
    explanation:
      "The email urges you to open or enable macros on an attached invoice, HTML file, or archive. Never open unexpected attachments.",
    severity: "medium",
    category: "impersonation",
    weight: 18,
    evaluate: (ctx: ParsedEmailContext) => {
      const text = `${ctx.subject} ${ctx.body}`;
      return matchAnyPattern(text, [
        /\b(?:enable\s+macros|enable\s+content|open\s+the\s+attached\s+(?:invoice|html|zip|file))\b/i,
      ]);
    },
  },
];
