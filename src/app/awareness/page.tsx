import type { Metadata } from "next";
import Link from "next/link";
import { AlertTriangle, CheckCircle2, ShieldAlert, ArrowRight } from "lucide-react";
import { SCAM_CATEGORIES } from "@/data/scam-awareness";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Scam Awareness Library",
  description:
    "Learn how common scams work across India and globally—UPI fraud, OTP theft, fake jobs, phishing, impersonation, and how to stay protected.",
};

export default function AwarenessPage() {
  return (
    <div className="cyber-glow-bg">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14">
        <div className="mb-10 max-w-3xl space-y-3">
          <Badge variant="default">Educational Library · 11 Categories</Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Scam Awareness Library
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
            Recognizing manipulation tactics is your strongest defense. Explore
            real-world scam patterns targeting users in India and worldwide,
            warning signs to watch for, and what to do if affected.
          </p>
        </div>

        {/* Quick Jump Chips */}
        <nav
          aria-label="Scam categories"
          className="mb-10 flex flex-wrap gap-2"
        >
          {SCAM_CATEGORIES.map((cat) => (
            <a
              key={cat.id}
              href={`#${cat.id}`}
              className="rounded-full border border-border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
            >
              {cat.title}
            </a>
          ))}
        </nav>

        {/* Categories */}
        <div className="space-y-6">
          {SCAM_CATEGORIES.map((cat) => (
            <Card key={cat.id} id={cat.id} className="scroll-mt-24">
              <CardHeader>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <CardTitle className="text-xl">{cat.title}</CardTitle>
                  <Badge variant="outline">{cat.regionTag}</Badge>
                </div>
                <CardDescription className="text-sm sm:text-base">
                  {cat.description}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-5">
                <div className="rounded-xl border border-border bg-surface-elevated p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-primary mb-1.5">
                    Example Scenario
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cat.exampleScenario}
                  </p>
                </div>

                <div className="grid gap-5 md:grid-cols-3">
                  <div className="space-y-2">
                    <h4 className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                      <AlertTriangle
                        className="h-4 w-4 text-amber-500"
                        aria-hidden="true"
                      />
                      Common Warning Signs
                    </h4>
                    <ul className="space-y-1.5 text-sm text-muted-foreground">
                      {cat.warningSigns.map((sign) => (
                        <li key={sign} className="leading-relaxed">
                          • {sign}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h4 className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                      <CheckCircle2
                        className="h-4 w-4 text-emerald-500"
                        aria-hidden="true"
                      />
                      How to Avoid It
                    </h4>
                    <ul className="space-y-1.5 text-sm text-muted-foreground">
                      {cat.howToAvoid.map((tip) => (
                        <li key={tip} className="leading-relaxed">
                          • {tip}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="space-y-2">
                    <h4 className="flex items-center gap-1.5 text-sm font-semibold text-foreground">
                      <ShieldAlert
                        className="h-4 w-4 text-red-500"
                        aria-hidden="true"
                      />
                      What to Do If Affected
                    </h4>
                    <ul className="space-y-1.5 text-sm text-muted-foreground">
                      {cat.whatToDoIfAffected.map((step) => (
                        <li key={step} className="leading-relaxed">
                          • {step}
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-border bg-card p-6">
          <div>
            <h2 className="text-lg font-semibold">
              Received something suspicious right now?
            </h2>
            <p className="text-sm text-muted-foreground">
              Run a local, private check in seconds.
            </p>
          </div>
          <Link href="/scan">
            <Button>
              Open Scanner
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Button>
          </Link>
        </div>
      </div>
    </div>
  );
}
