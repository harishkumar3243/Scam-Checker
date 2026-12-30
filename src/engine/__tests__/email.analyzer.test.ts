import { describe, expect, it } from "vitest";
import { analyzeEmail, EMAIL_BODY_MAX_LENGTH } from "../analyzers/email.analyzer";

describe("Email Detection Engine", () => {
  it("keeps legitimate transactional emails at low detected risk", () => {
    const result = analyzeEmail({
      sender: "GitHub <noreply@github.com>",
      subject: "Your pull request was merged",
      body: "Pull request #42 in scamchecker/scamchecker has been merged.",
    });
    expect(result.riskLevel).toBe("low");
    expect(result.hasCriticalWarning).toBe(false);
  });

  it("detects display-name mismatch and free webmail impersonating a bank", () => {
    const result = analyzeEmail({
      sender: "HDFC Bank Security <hdfc.alert99@gmail.com>",
      subject: "Urgent: Your account will be suspended",
      body: "Your KYC will be suspended within 24 hours. Click http://bit.ly/hdfc-kyc to verify.",
    });
    expect(result.riskLevel).toBe("high");
    expect(result.signals.map((s) => s.id)).toEqual(
      expect.arrayContaining(["EML-001", "EML-002", "EML-004", "EML-006"])
    );
  });

  it("triggers critical warning for credential or OTP requests", () => {
    const result = analyzeEmail({
      sender: "support@random-portal.xyz",
      subject: "Account verification",
      body: "Please reply with your password and OTP to avoid closure.",
    });
    expect(result.hasCriticalWarning).toBe(true);
    expect(result.signals.some((s) => s.id === "EML-003")).toBe(true);
  });

  it("rejects completely empty email input via Zod", () => {
    expect(() => analyzeEmail({ sender: "", subject: "", body: "" })).toThrow();
    expect(() =>
      analyzeEmail({
        sender: "a@b.com",
        subject: "test",
        body: "x".repeat(EMAIL_BODY_MAX_LENGTH + 1),
      })
    ).toThrow();
  });
});
