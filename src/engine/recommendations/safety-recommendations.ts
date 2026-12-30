import type { DetectionSignal, RiskLevel, ScanType } from "../types";

export const HEURISTIC_LIMITATIONS_NOTE =
  "ScamChecker uses local rule-based heuristics, not verified threat-intelligence feeds or AI. The score reflects detected warning signs—not the probability of fraud. A low score never proves a message, link, or email is safe.";

export function buildRecommendations(
  scanType: ScanType,
  riskLevel: RiskLevel,
  signals: DetectionSignal[],
  hasCriticalWarning: boolean
): { recommendations: string[]; safetyTips: string[] } {
  const recommendations: string[] = [];
  const categories = new Set(signals.map((s) => s.category));

  if (riskLevel === "inconclusive") {
    recommendations.push(
      "Provide more context (for example, the full message text, complete URL, or email sender and body) so the heuristic rules can evaluate it."
    );
  }

  if (hasCriticalWarning || categories.has("credential-theft")) {
    recommendations.push(
      "STOP immediately: Do not share any OTP, UPI PIN, CVV, password, Aadhaar/PAN details, or banking credentials."
    );
  }

  if (categories.has("remote-access")) {
    recommendations.push(
      "Do NOT install AnyDesk, TeamViewer, QuickSupport, or any screen-sharing app requested by an unknown caller or support agent."
    );
  }

  if (categories.has("payment-fraud")) {
    recommendations.push(
      "Do not approve any UPI collect request, scan a QR code to 'receive' money, or pay any registration/release fee."
    );
  }

  if (
    scanType === "url" ||
    categories.has("suspicious-link") ||
    categories.has("domain-spoofing")
  ) {
    recommendations.push(
      "Do not open the link or enter credentials on it. Navigate directly to the official website or app by typing the known address yourself."
    );
  }

  if (categories.has("impersonation") || categories.has("email-spoofing")) {
    recommendations.push(
      "Verify the claim independently using the official customer care number on the back of your bank card or the organization's verified website."
    );
  }

  if (riskLevel === "high" || hasCriticalWarning) {
    recommendations.push(
      "If you already shared credentials or lost money in India, call the National Cyber Financial Fraud Helpline at 1930 immediately and report at cybercrime.gov.in."
    );
  } else if (recommendations.length === 0) {
    recommendations.push(
      "No major heuristic warning signs were triggered, but stay cautious: verify unexpected requests through an independent channel before acting."
    );
  }

  const safetyTips = [
    "Remember: You never need to enter a UPI PIN or share an OTP to receive money.",
    "HTTPS (the padlock icon) only encrypts traffic—phishing sites also use HTTPS.",
    "Save screenshots, sender numbers, transaction IDs, and URLs as evidence if you suspect fraud.",
  ];

  return { recommendations, safetyTips };
}
