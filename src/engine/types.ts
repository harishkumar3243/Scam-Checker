export type ScanType = "message" | "url" | "email";

export type Severity = "low" | "medium" | "high" | "critical";

export type RiskLevel = "low" | "moderate" | "high" | "inconclusive";

export type SignalCategory =
  | "credential-theft"
  | "payment-fraud"
  | "remote-access"
  | "urgency-coercion"
  | "impersonation"
  | "job-scam"
  | "investment-scam"
  | "lottery-prize"
  | "suspicious-link"
  | "domain-spoofing"
  | "email-spoofing";

export interface DetectionSignal {
  /** Unique rule identifier, e.g., MSG-001, URL-003, EML-002 */
  id: string;
  title: string;
  explanation: string;
  severity: Severity;
  category: SignalCategory;
  /** Weight contributed before category/overlap adjustments */
  weight: number;
  /** Whether this signal triggers a prominent critical safety banner */
  isCritical?: boolean;
  /** Optional sanitized evidence snippet (never raw unsafe HTML) */
  evidence?: string;
}

export interface ScanResult {
  scanType: ScanType;
  score: number;
  riskLevel: RiskLevel;
  riskLabel: string;
  summary: string;
  hasCriticalWarning: boolean;
  criticalWarnings: DetectionSignal[];
  signals: DetectionSignal[];
  recommendations: string[];
  safetyTips: string[];
  limitationsNote: string;
  analyzedAt: string;
}

export interface MessageRule {
  id: string;
  title: string;
  explanation: string;
  severity: Severity;
  category: SignalCategory;
  weight: number;
  isCritical?: boolean;
  evaluate: (normalizedText: string, rawText: string) => string | null;
}

export interface UrlRule {
  id: string;
  title: string;
  explanation: string;
  severity: Severity;
  category: SignalCategory;
  weight: number;
  isCritical?: boolean;
  evaluate: (parsed: ParsedUrlContext) => string | null;
}

export interface EmailRule {
  id: string;
  title: string;
  explanation: string;
  severity: Severity;
  category: SignalCategory;
  weight: number;
  isCritical?: boolean;
  evaluate: (ctx: ParsedEmailContext) => string | null;
}

export interface ParsedUrlContext {
  raw: string;
  normalized: string;
  protocol: string;
  hostname: string;
  pathname: string;
  search: string;
  port: string;
  username: string;
  password: string;
  subdomains: string[];
  isValid: boolean;
}

export interface ParsedEmailContext {
  senderRaw: string;
  senderDisplayName: string;
  senderEmail: string;
  senderDomain: string;
  subject: string;
  body: string;
  extractedUrls: string[];
}
