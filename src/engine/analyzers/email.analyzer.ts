import { z } from "zod";
import type { DetectionSignal, ParsedEmailContext, ScanResult } from "../types";
import { EMAIL_RULES } from "../rules/email.rules";
import { extractUrlsFromText } from "../utils/pattern-matcher";
import { calculateRiskScore, classifyRiskLevel } from "../scoring/risk-scoring";
import {
  buildRecommendations,
  HEURISTIC_LIMITATIONS_NOTE,
} from "../recommendations/safety-recommendations";

export const EMAIL_BODY_MAX_LENGTH = 8000;

export const emailInputSchema = z
  .object({
    sender: z.string().trim().max(320, "Sender address is too long.").optional().default(""),
    subject: z.string().trim().max(300, "Subject is too long.").optional().default(""),
    body: z.string().trim().max(EMAIL_BODY_MAX_LENGTH, `Body must be ${EMAIL_BODY_MAX_LENGTH} characters or fewer.`).optional().default(""),
  })
  .refine(
    (data) => data.sender.length > 0 || data.subject.length > 0 || data.body.length > 0,
    { message: "Please provide at least a sender email, subject, or email body." }
  );

export type EmailScanInput = z.input<typeof emailInputSchema>;

/**
 * Parses `"Display Name <user@domain.com>"` or plain `"user@domain.com"` safely.
 */
export function parseSenderAddress(senderRaw: string): {
  senderDisplayName: string;
  senderEmail: string;
  senderDomain: string;
} {
  const angleMatch = senderRaw.match(/^(.*)<([^<>@\s]+@[^<>@\s]+)>$/);
  if (angleMatch) {
    const display = angleMatch[1].replace(/["']/g, "").trim();
    const email = angleMatch[2].trim().toLowerCase();
    const domain = email.split("@")[1] ?? "";
    return { senderDisplayName: display, senderEmail: email, senderDomain: domain };
  }

  const emailMatch = senderRaw.match(/([^\s<>@]+@[^\s<>@]+)/);
  if (emailMatch) {
    const email = emailMatch[1].toLowerCase();
    const domain = email.split("@")[1] ?? "";
    return { senderDisplayName: "", senderEmail: email, senderDomain: domain };
  }

  return { senderDisplayName: senderRaw.trim(), senderEmail: "", senderDomain: "" };
}

/**
 * Pure, client-safe heuristic analyzer for suspicious emails.
 * Never downloads or executes attachments.
 */
export function analyzeEmail(input: EmailScanInput): ScanResult {
  const parsed = emailInputSchema.parse(input);
  const { senderDisplayName, senderEmail, senderDomain } = parseSenderAddress(
    parsed.sender
  );

  const ctx: ParsedEmailContext = {
    senderRaw: parsed.sender,
    senderDisplayName,
    senderEmail,
    senderDomain,
    subject: parsed.subject,
    body: parsed.body,
    extractedUrls: extractUrlsFromText(parsed.body),
  };

  const totalTextLen =
    parsed.sender.length + parsed.subject.length + parsed.body.length;
  const isInconclusive = totalTextLen < 10;

  const matchedSignals: DetectionSignal[] = [];
  for (const rule of EMAIL_RULES) {
    const evidence = rule.evaluate(ctx);
    if (evidence) {
      matchedSignals.push({
        id: rule.id,
        title: rule.title,
        explanation: rule.explanation,
        severity: rule.severity,
        category: rule.category,
        weight: rule.weight,
        isCritical: rule.isCritical,
        evidence,
      });
    }
  }

  const { score, signals, criticalWarnings, hasCriticalWarning } =
    calculateRiskScore(matchedSignals);

  const { riskLevel, riskLabel } = classifyRiskLevel(
    score,
    isInconclusive && signals.length === 0
  );

  const { recommendations, safetyTips } = buildRecommendations(
    "email",
    riskLevel,
    signals,
    hasCriticalWarning
  );

  let summary = "";
  if (riskLevel === "inconclusive") {
    summary =
      "Insufficient email details to evaluate. Add the sender address, subject, and body for better analysis.";
  } else if (hasCriticalWarning) {
    summary = `Critical email warning: ${criticalWarnings[0].title}. Do not reply with credentials or click links.`;
  } else if (riskLevel === "high") {
    summary = `High detected risk (${score}/100): ${signals.length} phishing or spoofing indicator(s) found.`;
  } else if (riskLevel === "moderate") {
    summary = `Moderate detected risk (${score}/100): ${signals.length} warning sign(s) detected. Verify the sender independently.`;
  } else {
    summary =
      "Low detected risk: No major heuristic warning signs were found. Always verify unexpected requests before clicking links or opening attachments.";
  }

  return {
    scanType: "email",
    score,
    riskLevel,
    riskLabel,
    summary,
    hasCriticalWarning,
    criticalWarnings,
    signals,
    recommendations,
    safetyTips,
    limitationsNote: HEURISTIC_LIMITATIONS_NOTE,
    analyzedAt: new Date().toISOString(),
  };
}
