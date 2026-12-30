import type { Metadata } from "next";
import { Suspense } from "react";
import { ScannerWorkspace } from "@/components/scanner/scanner-workspace";

export const metadata: Metadata = {
  title: "Scanner",
  description:
    "Analyze suspicious messages, URLs, and emails locally in your browser with explainable heuristic risk reports.",
};

export default function ScanPage() {
  return (
    <div className="cyber-glow-bg">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-8 space-y-2 text-center">
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Check Before You Act
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base max-w-2xl mx-auto">
            Paste a suspicious message, enter a link, or inspect an email. All
            checks run locally in your browser—nothing is stored or sent to
            third parties.
          </p>
        </div>

        <Suspense
          fallback={
            <div className="rounded-2xl border border-border bg-card p-8 text-center text-sm text-muted-foreground">
              Loading scanner...
            </div>
          }
        >
          <ScannerWorkspace />
        </Suspense>
      </div>
    </div>
  );
}
