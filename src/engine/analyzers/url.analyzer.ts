import { z } from "zod";
import type { DetectionSignal, ParsedUrlContext, ScanResult } from "../types";
import { URL_RULES } from "../rules/url.rules";
import { calculateRiskScore, classifyRiskLevel } from "../scoring/risk-scoring";
import {
  buildRecommendations,
  HEURISTIC_LIMITATIONS_NOTE,
} from "../recommendations/safety-recommendations";

export const URL_MAX_LENGTH = 2048;

export const urlInputSchema = z.object({
  url: z
    .string()
    .trim()
    .min(1, "Please enter a URL to analyze.")
    .max(URL_MAX_LENGTH, `URL must be ${URL_MAX_LENGTH} characters or fewer.`),
});

export type UrlScanInput = z.input<typeof urlInputSchema>;

/**
 * Safely parses a URL string locally without ever fetching, opening, or following redirects.
 */
export function parseUrlSafely(rawInput: string): ParsedUrlContext {
  const trimmed = rawInput.trim();
  const hasScheme = /^[a-zA-Z][a-zA-Z\d+\-.]*:\/\//.test(trimmed);
  const normalized = hasScheme ? trimmed : `https://${trimmed}`;

  try {
    const parsed = new URL(normalized);
    if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
      return {
        raw: trimmed,
        normalized,
        protocol: parsed.protocol,
        hostname: "",
        pathname: "",
        search: "",
        port: "",
        username: "",
        password: "",
        subdomains: [],
        isValid: false,
      };
    }

    const parts = parsed.hostname.split(".").filter(Boolean);
    const hasDotOrIp =
      parts.length >= 2 ||
      /^(?:\d{1,3}\.){3}\d{1,3}$/.test(parsed.hostname) ||
      parsed.hostname.includes(":");

    if (!parsed.hostname || !hasDotOrIp) {
      return {
        raw: trimmed,
        normalized,
        protocol: parsed.protocol,
        hostname: parsed.hostname,
        pathname: parsed.pathname,
        search: parsed.search,
        port: parsed.port,
        username: parsed.username,
        password: parsed.password,
        subdomains: [],
        isValid: false,
      };
    }

    return {
      raw: trimmed,
      normalized,
      protocol: hasScheme ? parsed.protocol : "assumed-https:",
      hostname: parsed.hostname.toLowerCase(),
      pathname: parsed.pathname,
      search: parsed.search,
      port: parsed.port,
      username: parsed.username,
      password: parsed.password,
      subdomains: parts.length > 2 ? parts.slice(0, -2) : [],
      isValid: true,
    };
  } catch {
    return {
      raw: trimmed,
      normalized,
      protocol: "",
      hostname: "",
      pathname: "",
      search: "",
      port: "",
      username: "",
      password: "",
      subdomains: [],
      isValid: false,
    };
  }
}

/**
 * Pure, zero-fetch URL heuristic analyzer.
 */
export function analyzeUrl(input: UrlScanInput): ScanResult {
  const parsedInput = urlInputSchema.parse(input);
  const ctx = parseUrlSafely(parsedInput.url);

  if (!ctx.isValid) {
    const { recommendations, safetyTips } = buildRecommendations(
      "url",
      "inconclusive",
      [],
      false
    );
    return {
      scanType: "url",
      score: 0,
      riskLevel: "inconclusive",
      riskLabel: "Inconclusive — Invalid or Incomplete URL",
      summary:
        "The input could not be parsed as a valid HTTP/HTTPS web address. Check the URL format and try again without opening it.",
      hasCriticalWarning: false,
      criticalWarnings: [],
      signals: [],
      recommendations,
      safetyTips: [
        "HTTPS does not guarantee a website is legitimate—always verify the exact domain spelling.",
        ...safetyTips.slice(0, 2),
      ],
      limitationsNote: HEURISTIC_LIMITATIONS_NOTE,
      analyzedAt: new Date().toISOString(),
    };
  }

  const matchedSignals: DetectionSignal[] = [];
  for (const rule of URL_RULES) {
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

  const { riskLevel, riskLabel } = classifyRiskLevel(score, false);

  const { recommendations, safetyTips } = buildRecommendations(
    "url",
    riskLevel,
    signals,
    hasCriticalWarning
  );

  let summary = "";
  if (hasCriticalWarning) {
    summary = `Critical URL warning: ${criticalWarnings[0].title}. Do not open this link.`;
  } else if (riskLevel === "high") {
    summary = `High detected risk (${score}/100): ${signals.length} suspicious URL indicator(s) found for "${ctx.hostname}".`;
  } else if (riskLevel === "moderate") {
    summary = `Moderate detected risk (${score}/100): ${signals.length} structural warning sign(s) detected. Verify the domain carefully.`;
  } else {
    summary = `Low detected risk for "${ctx.hostname}": No major structural red flags found. Remember that HTTPS and a clean URL structure do not prove a site is legitimate.`;
  }

  return {
    scanType: "url",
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
