"use client";

import type { RiskLevel } from "@/engine/types";
import { cn } from "@/lib/utils";

interface RiskGaugeProps {
  score: number;
  riskLevel: RiskLevel;
}

export function RiskGauge({ score, riskLevel }: RiskGaugeProps) {
  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const clamped = Math.min(100, Math.max(0, score));
  const strokeDashoffset = circumference - (clamped / 100) * circumference;

  const strokeClass =
    riskLevel === "high"
      ? "stroke-red-500"
      : riskLevel === "moderate"
        ? "stroke-amber-500"
        : riskLevel === "inconclusive"
          ? "stroke-slate-400"
          : "stroke-emerald-500";

  const textClass =
    riskLevel === "high"
      ? "text-red-500"
      : riskLevel === "moderate"
        ? "text-amber-500"
        : riskLevel === "inconclusive"
          ? "text-muted-foreground"
          : "text-emerald-500";

  return (
    <div
      className="relative flex h-28 w-28 shrink-0 items-center justify-center"
      role="img"
      aria-label={`Detected risk indicator score ${clamped} out of 100`}
    >
      <svg className="h-28 w-28 -rotate-90" viewBox="0 0 100 100">
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          strokeWidth="8"
          className="stroke-muted"
        />
        <circle
          cx="50"
          cy="50"
          r={radius}
          fill="none"
          strokeWidth="8"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={strokeDashoffset}
          className={cn("transition-all duration-500 ease-out", strokeClass)}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
        <span className={cn("text-2xl font-bold tabular-nums leading-none", textClass)}>
          {riskLevel === "inconclusive" ? "—" : clamped}
        </span>
        <span className="mt-1 text-[10px] font-medium uppercase tracking-wider text-muted-foreground">
          {riskLevel === "inconclusive" ? "N/A" : "/ 100"}
        </span>
      </div>
    </div>
  );
}
