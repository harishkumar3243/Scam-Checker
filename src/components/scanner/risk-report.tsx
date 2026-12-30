"use client";

import * as React from "react";
import Link from "next/link";
import {
  AlertOctagon,
  AlertTriangle,
  Check,
  CheckCircle2,
  Copy,
  Download,
  Info,
  RotateCcw,
  ShieldAlert,
  BookOpen,
} from "lucide-react";
import type { ScanResult } from "@/engine/types";
import { RiskGauge } from "@/components/scanner/risk-gauge";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

interface RiskReportProps {
  result: ScanResult;
  onReset: () => void;
}

function formatReportText(result: ScanResult): string {
  const lines: string[] = [
    "=== ScamChecker Explainable Risk Report ===",
    `Scan Type: ${result.scanType.toUpperCase()}`,
    `Analyzed At: ${result.analyzedAt}`,
    `Indicator Score: ${result.riskLevel === "inconclusive" ? "Inconclusive" : `${result.score}/100`}`,
    `Classification: ${result.riskLabel}`,
    `Summary: ${result.summary}`,
    "",
  ];

  if (result.hasCriticalWarning) {
    lines.push("CRITICAL SAFETY WARNINGS:");
    for (const w of result.criticalWarnings) {
      lines.push(`- [${w.id}] ${w.title}: ${w.explanation}`);
    }
    lines.push("");
  }

  lines.push(`Detected Warning Signs (${result.signals.length}):`);
  if (result.signals.length === 0) {
    lines.push("- None detected by heuristic rules.");
  } else {
    for (const s of result.signals) {
      lines.push(
        `- [${s.id}] (${s.severity.toUpperCase()}) ${s.title}: ${s.explanation}`
      );
      if (s.evidence) {
        lines.push(`  Matched indicator: ${s.evidence}`);
      }
    }
  }

  lines.push("");
  lines.push("Recommended Next Steps:");
  for (const r of result.recommendations) {
    lines.push(`- ${r}`);
  }

  lines.push("");
  lines.push("Important Note:");
  lines.push(result.limitationsNote);
  lines.push("India Cyber Fraud Helpline: 1930 | https://cybercrime.gov.in/");

  return lines.join("\n");
}

export function RiskReport({ result, onReset }: RiskReportProps) {
  const [copied, setCopied] = React.useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formatReportText(result));
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Clipboard API unavailable
    }
  };

  const handleDownload = () => {
    const text = formatReportText(result);
    const blob = new Blob([text], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `scamchecker-${result.scanType}-report.txt`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  const riskBadgeVariant =
    result.riskLevel === "high"
      ? "high"
      : result.riskLevel === "moderate"
        ? "medium"
        : result.riskLevel === "inconclusive"
          ? "outline"
          : "low";

  return (
    <div className="space-y-5" aria-live="polite">
      {/* Critical Warning Override Banner */}
      {result.hasCriticalWarning && (
        <div
          role="alert"
          className="rounded-2xl border border-red-500/50 bg-red-500/10 p-4 sm:p-5 text-red-900 dark:text-red-100"
        >
          <div className="flex items-start gap-3">
            <AlertOctagon
              className="mt-0.5 h-6 w-6 shrink-0 text-red-600 dark:text-red-400"
              aria-hidden="true"
            />
            <div className="space-y-1.5">
              <h3 className="text-base font-bold">
                Critical Safety Warning — Do Not Share Credentials or Install Apps
              </h3>
              <p className="text-sm leading-relaxed opacity-90">
                High-risk credential, UPI PIN, OTP, or remote-access indicators
                were detected. Even if the overall score looks moderate or low,
                treat this as dangerous until verified independently.
              </p>
              <ul className="mt-2 space-y-1 text-xs font-medium">
                {result.criticalWarnings.map((cw) => (
                  <li key={cw.id}>
                    • {cw.title} ({cw.id})
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      )}

      {/* Score & Classification Overview */}
      <Card>
        <CardContent className="p-5 sm:p-6">
          <div className="flex flex-col items-start gap-5 sm:flex-row sm:items-center">
            <RiskGauge score={result.score} riskLevel={result.riskLevel} />
            <div className="flex-1 space-y-2">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant={riskBadgeVariant}>{result.riskLabel}</Badge>
                <Badge variant="outline" className="uppercase">
                  {result.scanType} scan
                </Badge>
              </div>
              <p className="text-sm sm:text-base font-medium text-foreground leading-relaxed">
                {result.summary}
              </p>
              <p className="text-xs text-muted-foreground leading-relaxed">
                {result.limitationsNote}
              </p>
            </div>
          </div>

          {/* Scan Result Actions */}
          <div className="mt-5 flex flex-wrap gap-2.5 border-t border-border pt-4">
            <Button variant="outline" size="sm" onClick={handleCopy}>
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-500" aria-hidden="true" />
                  Copied
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                  Copy Report
                </>
              )}
            </Button>
            <Button variant="outline" size="sm" onClick={handleDownload}>
              <Download className="h-3.5 w-3.5" aria-hidden="true" />
              Download .txt
            </Button>
            <Button variant="outline" size="sm" onClick={onReset}>
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              Scan Another
            </Button>
            <Link href="/safety-guide">
              <Button variant="ghost" size="sm">
                <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                Safety Guidance
              </Button>
            </Link>
          </div>
        </CardContent>
      </Card>

      {/* Detected Warning Signs */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-lg">
            <ShieldAlert className="h-5 w-5 text-primary" aria-hidden="true" />
            Detected Warning Signs ({result.signals.length})
          </CardTitle>
          <CardDescription>
            Each indicator is produced by a transparent heuristic rule in our
            local engine.
          </CardDescription>
        </CardHeader>
        <CardContent>
          {result.signals.length === 0 ? (
            <div className="flex items-start gap-3 rounded-xl border border-border bg-muted/40 p-4 text-sm text-muted-foreground">
              <Info className="mt-0.5 h-4 w-4 shrink-0 text-primary" aria-hidden="true" />
              <p>
                No specific heuristic warning signs matched. Stay cautious:
                unfamiliar senders, urgent requests, or brand-new phishing
                pages can still be risky.
              </p>
            </div>
          ) : (
            <ul className="space-y-3">
              {result.signals.map((signal) => (
                <li
                  key={signal.id}
                  className="rounded-xl border border-border bg-surface-elevated p-4 space-y-1.5"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2">
                      <AlertTriangle
                        className="h-4 w-4 text-amber-500 shrink-0"
                        aria-hidden="true"
                      />
                      <span className="font-semibold text-sm text-foreground">
                        {signal.title}
                      </span>
                    </div>
                    <div className="flex items-center gap-2">
                      <Badge variant={signal.severity}>
                        {signal.severity.toUpperCase()}
                      </Badge>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {signal.id}
                      </span>
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {signal.explanation}
                  </p>
                  {signal.evidence && (
                    <p className="pt-1 font-mono text-xs text-foreground/80 break-all">
                      Matched cue: &ldquo;{signal.evidence}&rdquo;
                    </p>
                  )}
                </li>
              ))}
            </ul>
          )}
        </CardContent>
      </Card>

      {/* Recommended Next Steps & Safety Tips */}
      <div className="grid gap-5 md:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="text-base">Recommended Next Steps</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5">
              {result.recommendations.map((rec) => (
                <li key={rec} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <CheckCircle2
                    className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{rec}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="text-base">Digital Safety Reminders</CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2.5">
              {result.safetyTips.map((tip) => (
                <li key={tip} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <Info
                    className="mt-0.5 h-4 w-4 shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{tip}</span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
