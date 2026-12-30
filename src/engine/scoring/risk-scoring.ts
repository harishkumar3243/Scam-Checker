import type { DetectionSignal, RiskLevel, SignalCategory } from "../types";

const SEVERITY_ORDER: Record<DetectionSignal["severity"], number> = {
  critical: 4,
  high: 3,
  medium: 2,
  low: 1,
};

const CATEGORY_CAPS: Partial<Record<SignalCategory, number>> = {
  "urgency-coercion": 30,
  "suspicious-link": 35,
  impersonation: 35,
  "domain-spoofing": 45,
};

/**
 * Deduplicates signals by rule ID, sorts by severity, and computes a capped 0–100 score.
 * Overlapping indicators in the same category are bounded to avoid score inflation.
 */
export function calculateRiskScore(rawSignals: DetectionSignal[]): {
  score: number;
  signals: DetectionSignal[];
  criticalWarnings: DetectionSignal[];
  hasCriticalWarning: boolean;
} {
  const dedupedMap = new Map<string, DetectionSignal>();
  for (const signal of rawSignals) {
    if (!dedupedMap.has(signal.id)) {
      dedupedMap.set(signal.id, signal);
    }
  }

  const signals = Array.from(dedupedMap.values()).sort(
    (a, b) =>
      SEVERITY_ORDER[b.severity] - SEVERITY_ORDER[a.severity] ||
      b.weight - a.weight
  );

  const categoryTotals = new Map<SignalCategory, number>();
  let total = 0;

  for (const signal of signals) {
    const prevCat = categoryTotals.get(signal.category) ?? 0;
    const cap = CATEGORY_CAPS[signal.category] ?? 50;
    const allowed = Math.max(0, Math.min(signal.weight, cap - prevCat));
    categoryTotals.set(signal.category, prevCat + allowed);
    total += allowed;
  }

  const score = Math.min(100, Math.max(0, Math.round(total)));
  const criticalWarnings = signals.filter(
    (s) => s.isCritical || s.severity === "critical"
  );

  return {
    score,
    signals,
    criticalWarnings,
    hasCriticalWarning: criticalWarnings.length > 0,
  };
}

/**
 * Maps numeric score (0–100) to a transparent classification.
 * Note: "low" never proves something is safe; it only means few/no heuristic indicators were found.
 */
export function classifyRiskLevel(
  score: number,
  isInconclusive = false
): { riskLevel: RiskLevel; riskLabel: string } {
  if (isInconclusive) {
    return {
      riskLevel: "inconclusive",
      riskLabel: "Inconclusive — Insufficient Information",
    };
  }
  if (score >= 50) {
    return {
      riskLevel: "high",
      riskLabel: "High Detected Risk",
    };
  }
  if (score >= 25) {
    return {
      riskLevel: "moderate",
      riskLabel: "Moderate Detected Risk",
    };
  }
  return {
    riskLevel: "low",
    riskLabel: "Low Detected Risk",
  };
}
