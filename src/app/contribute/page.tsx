import type { Metadata } from "next";
import { Code2, GitPullRequest, ShieldCheck, BookOpen } from "lucide-react";
import { GithubIcon } from "@/components/ui/github-icon";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Contribute",
  description:
    "Contribute new scam detection rules, tests, documentation, and accessibility improvements to ScamChecker (MIT License).",
};

export default function ContributePage() {
  return (
    <div className="cyber-glow-bg">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 space-y-8">
        <div className="space-y-3">
          <Badge variant="secondary">MIT Open Source</Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Contribute to ScamChecker
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
            Scam tactics evolve rapidly across regions and languages.
            Contributions from engineers, security researchers, designers, and
            educators help keep ScamChecker accurate and useful for everyone.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Code2 className="h-4 w-4 text-primary" aria-hidden="true" />
                Add or Refine Detection Rules
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              Detection rules live in <code className="font-mono text-foreground">src/engine/rules/</code>.
              Each rule has a unique ID, clear explanation, severity, and unit
              tests covering both true positives and false-positive guards.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <BookOpen className="h-4 w-4 text-primary" aria-hidden="true" />
                Expand Awareness Content
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              Share anonymized regional scam scenarios, awareness categories, or
              localized safety guides to help first-time internet users stay
              protected.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <ShieldCheck className="h-4 w-4 text-primary" aria-hidden="true" />
                Security & Accessibility Audits
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              Help verify XSS protections, keyboard navigation, screen-reader
              labels, and mobile responsiveness across devices.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <GitPullRequest className="h-4 w-4 text-primary" aria-hidden="true" />
                Pull Request Checklist
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              Run <code className="font-mono text-foreground">npm run lint</code>,{" "}
              <code className="font-mono text-foreground">npm run typecheck</code>,{" "}
              <code className="font-mono text-foreground">npm run test</code>, and{" "}
              <code className="font-mono text-foreground">npm run build</code>{" "}
              before opening a PR.
            </CardContent>
          </Card>
        </div>

        <div>
          <a
            href="https://github.com/harishkumar3243/Scam-Checker"
            target="_blank"
            rel="noopener noreferrer"
          >
            <Button size="lg">
              <GithubIcon className="h-4 w-4" />
              Open Repository on GitHub
            </Button>
          </a>
        </div>
      </div>
    </div>
  );
}
