import { describe, expect, it } from "vitest";
import { analyzeUrl, URL_MAX_LENGTH } from "../analyzers/url.analyzer";

describe("URL Detection Engine", () => {
  it("evaluates official HTTPS domains with low detected risk", () => {
    const result = analyzeUrl({ url: "https://www.hdfcbank.com/personal" });
    expect(result.riskLevel).toBe("low");
    expect(result.score).toBeLessThan(25);
    expect(result.hasCriticalWarning).toBe(false);
    expect(result.limitationsNote).toContain("never proves");
  });

  it("detects IP-address-based URLs and HTTP", () => {
    const result = analyzeUrl({ url: "http://192.168.1.50/login/kyc-update" });
    expect(result.riskLevel).toBe("high");
    expect(result.signals.map((s) => s.id)).toEqual(
      expect.arrayContaining(["URL-001", "URL-005", "URL-009"])
    );
  });

  it("detects known URL shorteners", () => {
    const result = analyzeUrl({ url: "https://bit.ly/3xFakeKyc" });
    expect(result.signals.some((s) => s.id === "URL-002")).toBe(true);
  });

  it("detects misspelled or lookalike brand domains", () => {
    const result = analyzeUrl({
      url: "https://paypa1-verify.top/login",
    });
    expect(result.riskLevel).toBe("high");
    expect(result.signals.map((s) => s.id)).toEqual(
      expect.arrayContaining(["URL-003", "URL-007"])
    );
  });

  it("detects excessive subdomains impersonating a bank", () => {
    const result = analyzeUrl({
      url: "https://login.secure.sbi.verify-user.example.com/kyc",
    });
    expect(result.signals.map((s) => s.id)).toEqual(
      expect.arrayContaining(["URL-003", "URL-004"])
    );
  });

  it("triggers critical warning for '@' embedded credentials trick", () => {
    const result = analyzeUrl({
      url: "https://sbi.co.in@evil-phish.xyz/login",
    });
    expect(result.hasCriticalWarning).toBe(true);
    expect(result.signals.some((s) => s.id === "URL-006")).toBe(true);
  });

  it("returns inconclusive for malformed or non-HTTP URLs without throwing", () => {
    const bad = analyzeUrl({ url: "javascript:alert(1)" });
    expect(bad.riskLevel).toBe("inconclusive");
    const incomplete = analyzeUrl({ url: "not-a-url" });
    expect(incomplete.riskLevel).toBe("inconclusive");
  });

  it("rejects empty or overly long URLs via Zod", () => {
    expect(() => analyzeUrl({ url: "" })).toThrow();
    expect(() =>
      analyzeUrl({ url: `https://example.com/${"a".repeat(URL_MAX_LENGTH)}` })
    ).toThrow();
  });
});
