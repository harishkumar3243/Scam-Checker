import { describe, expect, it } from "vitest";
import { analyzeMessage, MESSAGE_MAX_LENGTH } from "../analyzers/message.analyzer";

export const GENUINE_MESSAGE_FIXTURES = [
  "Hi Aarav, are we still meeting at 6 PM near Indiranagar metro station?",
  "Your OTP for HDFC Bank txn of Rs 450 at Amazon is 829104. Do not share this OTP with anyone.",
  "Your order #402-1928374 has been shipped and will arrive tomorrow between 10 AM and 2 PM.",
  "Reminder: Team standup is moved to 11:00 AM IST on Tuesday.",
];

export const SUSPICIOUS_MESSAGE_FIXTURES = {
  otpAndKycScam:
    "Dear customer, your SBI account will be blocked today. Share your OTP immediately to complete KYC at http://bit.ly/sbi-kyc-now",
  upiPinScam:
    "Congratulations! You received Rs 5,000 cashback. Enter your UPI PIN to receive the amount in your bank account.",
  remoteAccessScam:
    "Your electricity bill will be disconnected tonight. Call our support and install AnyDesk app to verify payment.",
  telegramTaskScam:
    "Part-time online job on Telegram! Earn Rs 3000 per day by just like YouTube videos and rate hotels. Join now.",
  digitalArrestScam:
    "Urgent notice from CBI cyber cell: Digital arrest warrant issued for your illegal parcel with FedEx. Do not tell anyone and pay clearance fee immediately.",
};

describe("Message Detection Engine", () => {
  it("keeps genuine messages at low detected risk without false-positive critical alerts", () => {
    for (const text of GENUINE_MESSAGE_FIXTURES) {
      const result = analyzeMessage({ content: text, platform: "sms" });
      expect(result.riskLevel).toBe("low");
      expect(result.score).toBeLessThan(25);
      expect(result.hasCriticalWarning).toBe(false);
    }
  });

  it("detects OTP + KYC suspension + shortened URL as high risk with critical warning", () => {
    const result = analyzeMessage({
      content: SUSPICIOUS_MESSAGE_FIXTURES.otpAndKycScam,
      platform: "sms",
    });
    expect(result.riskLevel).toBe("high");
    expect(result.score).toBeGreaterThanOrEqual(50);
    expect(result.hasCriticalWarning).toBe(true);
    expect(result.signals.map((s) => s.id)).toEqual(
      expect.arrayContaining(["MSG-001", "MSG-005", "MSG-011"])
    );
  });

  it("detects UPI PIN request to receive money as critical", () => {
    const result = analyzeMessage({
      content: SUSPICIOUS_MESSAGE_FIXTURES.upiPinScam,
      platform: "whatsapp",
    });
    expect(result.hasCriticalWarning).toBe(true);
    expect(result.signals.some((s) => s.id === "MSG-002")).toBe(true);
  });

  it("detects remote-access app request (AnyDesk) as critical", () => {
    const result = analyzeMessage({
      content: SUSPICIOUS_MESSAGE_FIXTURES.remoteAccessScam,
      platform: "sms",
    });
    expect(result.hasCriticalWarning).toBe(true);
    expect(result.signals.some((s) => s.id === "MSG-003")).toBe(true);
  });

  it("detects Telegram task/job scams", () => {
    const result = analyzeMessage({
      content: SUSPICIOUS_MESSAGE_FIXTURES.telegramTaskScam,
      platform: "telegram",
    });
    expect(result.score).toBeGreaterThanOrEqual(25);
    expect(result.signals.some((s) => s.id === "MSG-007")).toBe(true);
  });

  it("detects digital arrest / courier impersonation scams", () => {
    const result = analyzeMessage({
      content: SUSPICIOUS_MESSAGE_FIXTURES.digitalArrestScam,
      platform: "whatsapp",
    });
    expect(result.riskLevel).toBe("high");
    expect(result.signals.some((s) => s.id === "MSG-009")).toBe(true);
  });

  it("returns inconclusive for very short input", () => {
    const result = analyzeMessage({ content: "hello" });
    expect(result.riskLevel).toBe("inconclusive");
    expect(result.score).toBe(0);
  });

  it("rejects empty or overly long input via Zod", () => {
    expect(() => analyzeMessage({ content: "   " })).toThrow();
    expect(() =>
      analyzeMessage({ content: "a".repeat(MESSAGE_MAX_LENGTH + 1) })
    ).toThrow();
  });

  it("caps total score at 100 even with many overlapping signals", () => {
    const combined = Object.values(SUSPICIOUS_MESSAGE_FIXTURES).join(" ");
    const result = analyzeMessage({ content: combined });
    expect(result.score).toBeLessThanOrEqual(100);
    expect(result.score).toBe(100);
  });
});
