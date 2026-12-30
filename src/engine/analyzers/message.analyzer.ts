import { z } from "zod";
import type { DetectionSignal, ScanResult } from "../types";
import { MESSAGE_RULES } from "../rules/message.rules";
import { normalizeText } from "../utils/pattern-matcher";
import { calculateRiskScore, classifyRiskLevel } from "../scoring/risk-scoring";
import {
  buildRecommendations,
  HEURISTIC_LIMITATIONS_NOTE,
} from "../recommendations/safety-recommendations";

export const MESSAGE_MAX_LENGTH = 5000;

export const messageInputSchema = z.object({
  content: z
    .string()
    .trim()
    .min(1, "Please paste a message to analyze.")
    .max(
      MESSAGE_MAX_LENGTH,
      `Message must be ${MESSAGE_MAX_LENGTH} characters or fewer.`
    ),
  platform: z
    .enum(["whatsapp", "sms", "telegram", "social", "other"])
    .optional()
    .default("other"),
});

export type MessageScanInput = z.input<typeof messageInputSchema>;

/**
 * Pure, client-safe heuristic analyzer for suspicious messages.
 */
export function analyzeMessage(input: MessageScanInput): ScanResult {
  const parsed = messageInputSchema.parse(input);
  const rawText = parsed.content;
  const normalized = normalizeText(rawText);

  const isInconclusive = normalized.length < 12 && !/https?:\/\//i.test(rawText);

  const matchedSignals: DetectionSignal[] = [];

  for (const rule of MESSAGE_RULES) {
    const evidence = rule.evaluate(normalized, rawText);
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
    "message",
    riskLevel,
    signals,
    hasCriticalWarning
  );

  let summary = "";
  if (riskLevel === "inconclusive") {
    summary =
      "The provided text is too short to evaluate reliably. Paste the full message for a better heuristic check.";
  } else if (hasCriticalWarning) {
    summary = `Critical safety warning: ${criticalWarnings.length} high-severity indicator(s) detected (such as OTP, UPI PIN, credential, or remote-access requests). Do not comply.`;
  } else if (riskLevel === "high") {
    summary = `High detected risk (${score}/100): ${signals.length} warning sign(s) commonly associated with scams were found.`;
  } else if (riskLevel === "moderate") {
    summary = `Moderate detected risk (${score}/100): ${signals.length} potential warning sign(s) detected. Verify before acting.`;
  } else {
    summary =
      "Low detected risk: Few or no heuristic warning signs were found. This does not guarantee the message is safe.";
  }

  return {
    scanType: "message",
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
