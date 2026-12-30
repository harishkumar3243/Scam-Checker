import type { Metadata } from "next";
import {
  PhoneCall,
  ExternalLink,
  ShieldCheck,
  AlertOctagon,
  Globe,
  FileText,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";

export const metadata: Metadata = {
  title: "Digital Safety Guide",
  description:
    "Practical digital safety rules for Indian and global users, plus official cybercrime reporting helplines including 1930 and cybercrime.gov.in.",
};

const CORE_PRACTICES = [
  {
    title: "Never Share OTPs or UPI PINs",
    detail:
      "Banks, payment apps, courier companies, and government agencies will never ask for your OTP, UPI PIN, MPIN, CVV, or net-banking password. Remember: entering a UPI PIN only authorizes outgoing payments.",
  },
  {
    title: "Never Install Remote-Access Apps for Strangers",
    detail:
      "Do not install AnyDesk, TeamViewer, QuickSupport, or RustDesk at the request of a caller or support agent. Screen-sharing lets scammers view OTPs and control your banking apps.",
  },
  {
    title: "Verify Payment Requests Independently",
    detail:
      "If a friend, boss, or family member messages from a new number asking for urgent money, call their known, saved phone number before transferring a single rupee.",
  },
  {
    title: "Avoid Suspicious & Shortened Links",
    detail:
      "Do not click shortened links or lookalike domains in SMS or WhatsApp. Open your official banking app or type the official website address directly into your browser.",
  },
  {
    title: "Contact Banks Through Official Channels Only",
    detail:
      "Never trust customer care numbers found in random search results or social media comments. Use the number printed on the back of your card or inside your official banking app.",
  },
  {
    title: "Preserve Evidence of Suspected Fraud",
    detail:
      "Take screenshots of chats, SMS, caller numbers, fake websites, UPI IDs, and transaction reference numbers (UTR). These details help cybercrime teams trace and freeze funds.",
  },
];

const INTERNATIONAL_RESOURCES = [
  {
    region: "United States",
    agency: "FBI IC3 & FTC",
    url: "https://www.ic3.gov/",
    label: "ic3.gov / reportfraud.ftc.gov",
  },
  {
    region: "United Kingdom",
    agency: "Action Fraud",
    url: "https://www.actionfraud.police.uk/",
    label: "actionfraud.police.uk",
  },
  {
    region: "Australia",
    agency: "Scamwatch (ACCC)",
    url: "https://www.scamwatch.gov.au/",
    label: "scamwatch.gov.au",
  },
  {
    region: "Singapore",
    agency: "ScamShield / SPF",
    url: "https://www.scamshield.gov.sg/",
    label: "scamshield.gov.sg",
  },
];

export default function SafetyGuidePage() {
  return (
    <div className="cyber-glow-bg">
      <div className="mx-auto max-w-6xl px-4 py-10 sm:px-6 sm:py-14 space-y-10">
        <div className="max-w-3xl space-y-3">
          <Badge variant="default">Actionable Safety Playbook</Badge>
          <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
            Digital Safety Guide
          </h1>
          <p className="text-sm text-muted-foreground sm:text-base leading-relaxed">
            Practical habits to protect yourself and your family from online
            fraud, plus immediate reporting channels if something goes wrong.
          </p>
        </div>

        {/* Emergency Reporting Banner (India) */}
        <Card className="border-primary/40 bg-gradient-to-br from-card to-accent/25">
          <CardHeader>
            <div className="flex items-center gap-2 text-primary">
              <AlertOctagon className="h-5 w-5" aria-hidden="true" />
              <span className="text-xs font-semibold uppercase tracking-wider">
                Immediate Help — India Official Reporting
              </span>
            </div>
            <CardTitle className="text-2xl">
              Lost money or shared banking credentials? Act within minutes.
            </CardTitle>
            <CardDescription>
              The faster you report financial cyber fraud in India, the higher
              the chance authorities can place a hold on stolen funds.
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-border bg-card p-4 space-y-1.5">
              <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <PhoneCall className="h-4 w-4 text-primary" aria-hidden="true" />
                National Cyber Financial Fraud Helpline
              </p>
              <p className="text-2xl font-bold text-primary tabular-nums">
                1930
              </p>
              <p className="text-xs text-muted-foreground">
                Available 24×7 across India for immediate financial fraud
                reporting.
              </p>
            </div>

            <div className="rounded-xl border border-border bg-card p-4 space-y-1.5">
              <p className="flex items-center gap-2 text-sm font-semibold text-foreground">
                <FileText className="h-4 w-4 text-primary" aria-hidden="true" />
                National Cyber Crime Reporting Portal
              </p>
              <a
                href="https://cybercrime.gov.in/"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-lg font-bold text-primary hover:underline"
              >
                https://cybercrime.gov.in/
                <ExternalLink className="h-4 w-4" aria-hidden="true" />
              </a>
              <p className="text-xs text-muted-foreground">
                Official Government of India portal for filing cybercrime
                complaints and uploading evidence.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Core Safety Practices */}
        <section aria-labelledby="core-practices-heading" className="space-y-4">
          <h2
            id="core-practices-heading"
            className="text-2xl font-bold tracking-tight"
          >
            Six Core Safety Practices
          </h2>
          <div className="grid gap-4 md:grid-cols-2">
            {CORE_PRACTICES.map((item) => (
              <Card key={item.title}>
                <CardHeader className="pb-2">
                  <CardTitle className="flex items-center gap-2 text-base">
                    <ShieldCheck
                      className="h-4 w-4 shrink-0 text-primary"
                      aria-hidden="true"
                    />
                    {item.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {item.detail}
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>

        {/* International Reporting Guidance */}
        <section aria-labelledby="intl-heading" className="space-y-4">
          <div className="flex items-center gap-2">
            <Globe className="h-5 w-5 text-primary" aria-hidden="true" />
            <h2 id="intl-heading" className="text-2xl font-bold tracking-tight">
              International Reporting Resources
            </h2>
          </div>
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {INTERNATIONAL_RESOURCES.map((res) => (
              <Card key={res.region}>
                <CardHeader className="pb-2">
                  <CardTitle className="text-base">{res.region}</CardTitle>
                  <CardDescription>{res.agency}</CardDescription>
                </CardHeader>
                <CardContent>
                  <a
                    href={res.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-medium text-primary hover:underline"
                  >
                    {res.label}
                    <ExternalLink className="h-3 w-3" aria-hidden="true" />
                  </a>
                </CardContent>
              </Card>
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
