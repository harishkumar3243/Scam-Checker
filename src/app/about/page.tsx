import type { Metadata } from "next";
import Link from "next/link";
import { ShieldCheck, Cpu, AlertTriangle, ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn about ScamChecker's mission, explainable heuristic architecture, and known limitations.",
};

export default function AboutPage() {
  return (
    <div className="cyber-glow-bg">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 space-y-8">
        <div className="space-y-3">
          <Badge variant="default">About ScamChecker</Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Check first. Trust wisely.
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
            ScamChecker is an open-source scam detection and digital safety
            platform built primarily for users in India, with support for global
            users. Our goal is to help people pause, inspect warning signs, and
            understand *why* a message, link, or email might be risky before
            taking action.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <Cpu className="h-5 w-5 text-primary" aria-hidden="true" />
                Explainable Rule Engine
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed space-y-2">
              <p>
                Version 1 runs a pure TypeScript, rule-based detection engine
                directly in your browser. Every detected signal maps to a
                documented rule ID, severity level, and plain-language
                explanation.
              </p>
              <p>
                We intentionally avoid opaque AI black boxes or paid external
                APIs so the platform stays fast, free, auditable, and private.
              </p>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-lg">
                <AlertTriangle
                  className="h-5 w-5 text-amber-500"
                  aria-hidden="true"
                />
                Known Limitations
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed space-y-2">
              <p>
                ScamChecker performs heuristic pattern analysis—not live threat
                intelligence lookups, domain WHOIS queries, or malware
                sandboxing.
              </p>
              <p>
                It cannot detect every scam. A low risk score means few known
                red flags matched, never that a message, link, or sender is
                guaranteed safe.
              </p>
            </CardContent>
          </Card>
        </div>

        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2 text-lg">
              <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
              Designed for Everyday Accessibility
            </CardTitle>
          </CardHeader>
          <CardContent className="text-sm text-muted-foreground leading-relaxed space-y-4">
            <p>
              Whether you are checking a suspicious WhatsApp forward for a
              parent, verifying a courier SMS, or inspecting an unfamiliar link,
              ScamChecker is built to be mobile-first, beginner-friendly, and
              accessible with keyboard navigation and high-contrast themes.
            </p>
            <div className="flex flex-wrap gap-3">
              <Link href="/scan">
                <Button>
                  Try the Scanner
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <Link href="/contribute">
                <Button variant="outline">Contribute on GitHub</Button>
              </Link>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
