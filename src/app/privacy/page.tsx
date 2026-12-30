import type { Metadata } from "next";
import { Lock, EyeOff, ServerOff, Shield } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "ScamChecker analyzes all messages, URLs, and emails locally in your browser with zero server storage or tracking.",
};

export default function PrivacyPage() {
  return (
    <div className="cyber-glow-bg">
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 space-y-8">
        <div className="space-y-3">
          <Badge variant="low">Privacy-First by Design</Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Privacy Policy
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
            Privacy is a core security feature of ScamChecker. People often
            paste sensitive messages, phone numbers, or personal emails when
            checking for scams—so we engineered ScamChecker to keep that data
            strictly on your device.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <ServerOff className="h-4 w-4 text-primary" aria-hidden="true" />
                No Backend Storage
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              ScamChecker has no database. Messages, URLs, and email contents
              you enter are processed in-memory inside your browser and are
              never transmitted to our servers or third-party APIs.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <EyeOff className="h-4 w-4 text-primary" aria-hidden="true" />
                No Scan History or Logging
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              We do not store your scan inputs or results in browser history,
              cookies, or localStorage. Only your dark/light theme preference is
              saved locally in your browser.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Lock className="h-4 w-4 text-primary" aria-hidden="true" />
                Zero-Fetch URL Inspection
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              When you scan a URL, ScamChecker parses the text locally. It never
              automatically opens, fetches, previews, or follows redirects for
              any submitted link.
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2 text-base">
                <Shield className="h-4 w-4 text-primary" aria-hidden="true" />
                Safe Rendering & Validation
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground leading-relaxed">
              All user inputs are validated with strict length limits using Zod
              and rendered as plain text—never executed or injected as raw HTML.
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
