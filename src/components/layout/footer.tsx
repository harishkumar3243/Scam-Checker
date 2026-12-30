import Link from "next/link";
import { ShieldCheck, PhoneCall, ExternalLink } from "lucide-react";

export function Footer() {
  return (
    <footer className="border-t border-border bg-card/60">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
        <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <ShieldCheck className="h-5 w-5 text-primary" aria-hidden="true" />
              <span className="font-bold text-foreground">ScamChecker</span>
            </div>
            <p className="text-sm text-muted-foreground leading-relaxed">
              Check first. Trust wisely. Open-source, privacy-first scam
              detection and digital safety education built for India and global
              users.
            </p>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">
              Tools
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/scan?tab=message" className="hover:text-foreground">
                  Message Scanner
                </Link>
              </li>
              <li>
                <Link href="/scan?tab=url" className="hover:text-foreground">
                  URL Scanner
                </Link>
              </li>
              <li>
                <Link href="/scan?tab=email" className="hover:text-foreground">
                  Email Scanner
                </Link>
              </li>
              <li>
                <Link href="/awareness" className="hover:text-foreground">
                  Scam Awareness Library
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">
              Project & Trust
            </h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li>
                <Link href="/safety-guide" className="hover:text-foreground">
                  Digital Safety Guide
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-foreground">
                  About ScamChecker
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-foreground">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/contribute" className="hover:text-foreground">
                  Contribute (MIT)
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="mb-3 text-sm font-semibold text-foreground">
              Report Cyber Fraud (India)
            </h4>
            <div className="space-y-2 text-sm text-muted-foreground">
              <p className="flex items-center gap-1.5 font-medium text-foreground">
                <PhoneCall className="h-4 w-4 text-primary" aria-hidden="true" />
                Helpline: 1930 (24×7)
              </p>
              <a
                href="https://cybercrime.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-primary hover:underline"
              >
                cybercrime.gov.in
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </a>
              <p className="text-xs leading-relaxed">
                ScamChecker uses local rule-based heuristics and does not
                guarantee detection of all scams.
              </p>
            </div>
          </div>
        </div>

        <div className="mt-8 flex flex-col items-center justify-between gap-3 border-t border-border pt-6 text-xs text-muted-foreground sm:flex-row">
          <p>
            © 2026 ScamChecker Contributors. Released under the MIT License.
          </p>
          <p>Zero data stored · 100% client-side analysis</p>
        </div>
      </div>
    </footer>
  );
}
