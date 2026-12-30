import Link from "next/link";
import {
  ShieldCheck,
  MessageSquareWarning,
  Link2,
  MailWarning,
  ArrowRight,
  Lock,
  Cpu,
  FileSearch,
  AlertTriangle,
  Smartphone,
  Briefcase,
  TrendingUp,
  Globe,
  Headphones,
  CheckCircle2,
  Code2,
  PhoneCall,
} from "lucide-react";
import { GithubIcon } from "@/components/ui/github-icon";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

const SCANNER_SHORTCUTS = [
  {
    title: "Message Scanner",
    description:
      "Inspect WhatsApp, SMS, Telegram, and social media messages for OTP requests, UPI traps, urgency, and fake job offers.",
    href: "/scan?tab=message",
    icon: MessageSquareWarning,
    badge: "WhatsApp / SMS",
  },
  {
    title: "URL Scanner",
    description:
      "Safely parse links locally without opening or fetching them. Detect IP URLs, shorteners, brand typos, and deceptive paths.",
    href: "/scan?tab=url",
    icon: Link2,
    badge: "Zero-Fetch Local Parse",
  },
  {
    title: "Email Scanner",
    description:
      "Check sender domain mismatches, display-name spoofing, fake account suspensions, and credential phishing cues.",
    href: "/scan?tab=email",
    icon: MailWarning,
    badge: "Header & Body",
  },
];

const HOW_IT_WORKS = [
  {
    step: "01",
    title: "Paste or Enter Details",
    description:
      "Submit a suspicious message, URL, or email sender/body. Everything stays inside your browser session.",
    icon: FileSearch,
  },
  {
    step: "02",
    title: "Local Rule-Based Analysis",
    description:
      "Our modular TypeScript engine evaluates weighted heuristic rules for known scam patterns and critical red flags.",
    icon: Cpu,
  },
  {
    step: "03",
    title: "Explainable Risk Report",
    description:
      "Get a 0–100 indicator score, plain-language explanations for every warning sign, and clear next steps.",
    icon: ShieldCheck,
  },
];

const COMMON_SCAMS = [
  {
    title: "UPI & Payment Scams",
    description:
      "Fake collect requests, QR code traps claiming you will 'receive' money, and disguised payment links.",
    icon: Smartphone,
    href: "/awareness#upi-payment-scams",
  },
  {
    title: "OTP & PIN Theft",
    description:
      "Urgent calls or texts impersonating banks, couriers, or KYC teams asking for your 6-digit OTP or UPI PIN.",
    icon: AlertTriangle,
    href: "/awareness#otp-scams",
  },
  {
    title: "Fake Job & Task Offers",
    description:
      "Part-time 'like & subscribe' Telegram tasks or work-from-home offers demanding registration deposits.",
    icon: Briefcase,
    href: "/awareness#fake-job-offers",
  },
  {
    title: "Investment & Crypto Traps",
    description:
      "Guaranteed daily returns, fake trading apps, and WhatsApp group pump-and-dump schemes.",
    icon: TrendingUp,
    href: "/awareness#investment-scams",
  },
  {
    title: "Phishing Websites",
    description:
      "Lookalike banking, electricity bill, or e-commerce domains designed to steal credentials.",
    icon: Globe,
    href: "/awareness#phishing-fake-websites",
  },
  {
    title: "Fake Customer Support",
    description:
      "Scam helpline numbers on search results asking you to install AnyDesk or TeamViewer.",
    icon: Headphones,
    href: "/awareness#fake-customer-support-scams",
  },
];

const SAFETY_TIPS = [
  "Never share your OTP, UPI PIN, CVV, or net-banking password with anyone — banks never ask for them.",
  "You never need to enter a UPI PIN or scan a QR code to receive money.",
  "Never install remote-access apps (AnyDesk, TeamViewer, QuickSupport) at a stranger's request.",
  "Verify urgent bank, courier, or family payment requests through an official number you look up yourself.",
];

export default function HomePage() {
  return (
    <div className="cyber-glow-bg">
      {/* 1. Hero Section */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-12 sm:px-6 sm:pt-20 sm:pb-20">
        <div className="mx-auto max-w-3xl text-center">
          <Badge variant="default" className="mb-5">
            <Lock className="h-3.5 w-3.5" aria-hidden="true" />
            100% Local Browser Analysis · Open Source (MIT)
          </Badge>

          <h1 className="text-4xl font-bold tracking-tight text-foreground sm:text-5xl lg:text-6xl">
            Think Before You Trust.
          </h1>

          <p className="mt-5 text-base text-muted-foreground sm:text-lg leading-relaxed">
            Check suspicious messages, links and emails for warning signs before
            taking action. Stay informed. Stay protected.
          </p>

          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/scan" className="w-full sm:w-auto">
              <Button size="lg" className="w-full sm:w-auto">
                Scan Now
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Button>
            </Link>
            <Link href="/awareness" className="w-full sm:w-auto">
              <Button variant="outline" size="lg" className="w-full sm:w-auto">
                Learn About Scams
              </Button>
            </Link>
          </div>
        </div>

        {/* JSMON-inspired restrained command bar preview */}
        <div className="mx-auto mt-12 max-w-3xl">
          <div className="rounded-2xl border border-border bg-card/90 p-4 sm:p-5 shadow-lg backdrop-blur">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-border pb-3">
              <div className="flex items-center gap-2 text-xs text-muted-foreground">
                <span className="h-2 w-2 rounded-full bg-emerald-500" />
                <span>Local Heuristic Engine Ready</span>
              </div>
              <Badge variant="low">Zero Data Stored</Badge>
            </div>
            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <p className="font-mono text-xs sm:text-sm text-muted-foreground truncate">
                &ldquo;Dear customer, your KYC is suspended. Share OTP or click
                bit.ly/verify-kyc...&rdquo;
              </p>
              <Link href="/scan?tab=message" className="shrink-0">
                <Button size="sm" className="w-full sm:w-auto">
                  Open Scanner
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Message, URL, and Email Scanner Shortcuts */}
      <section
        aria-labelledby="scanners-heading"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
      >
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="scanners-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Three Focused Scanners
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Choose what you want to inspect. No sign-up, no tracking, no
              server storage.
            </p>
          </div>
          <Link
            href="/scan"
            className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
          >
            Go to Scanner <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {SCANNER_SHORTCUTS.map((item) => {
            const Icon = item.icon;
            return (
              <Link key={item.title} href={item.href} className="group block">
                <Card className="h-full transition-colors hover:border-primary/50">
                  <CardHeader>
                    <div className="mb-2 flex items-center justify-between">
                      <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-primary/20 bg-accent text-primary">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <Badge variant="outline">{item.badge}</Badge>
                    </div>
                    <CardTitle className="group-hover:text-primary transition-colors">
                      {item.title}
                    </CardTitle>
                    <CardDescription>{item.description}</CardDescription>
                  </CardHeader>
                  <CardFooter className="text-xs font-medium text-primary">
                    Launch {item.title}
                    <ArrowRight className="ml-1 h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </CardFooter>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 3. How ScamChecker Works */}
      <section
        aria-labelledby="how-it-works-heading"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
      >
        <div className="mb-8 text-center max-w-2xl mx-auto">
          <h2
            id="how-it-works-heading"
            className="text-2xl font-bold tracking-tight sm:text-3xl"
          >
            How ScamChecker Works
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            Transparent, explainable rule-based heuristics — never a black box.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {HOW_IT_WORKS.map((item) => {
            const Icon = item.icon;
            return (
              <Card key={item.step} className="relative">
                <CardHeader>
                  <div className="mb-2 flex items-center justify-between">
                    <span className="font-mono text-xs font-semibold text-primary">
                      STEP {item.step}
                    </span>
                    <Icon
                      className="h-5 w-5 text-muted-foreground"
                      aria-hidden="true"
                    />
                  </div>
                  <CardTitle>{item.title}</CardTitle>
                  <CardDescription>{item.description}</CardDescription>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      </section>

      {/* 4. Common Scam Categories */}
      <section
        aria-labelledby="scam-categories-heading"
        className="mx-auto max-w-6xl px-4 py-12 sm:px-6"
      >
        <div className="mb-8 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="scam-categories-heading"
              className="text-2xl font-bold tracking-tight sm:text-3xl"
            >
              Common Scam Categories
            </h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Learn how scammers operate across India and globally so you can
              spot red flags early.
            </p>
          </div>
          <Link
            href="/awareness"
            className="text-sm font-medium text-primary hover:underline inline-flex items-center gap-1"
          >
            Explore All 11 Categories <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {COMMON_SCAMS.map((scam) => {
            const Icon = scam.icon;
            return (
              <Link key={scam.title} href={scam.href} className="group block">
                <Card className="h-full transition-colors hover:border-primary/40">
                  <CardHeader className="pb-3">
                    <div className="flex items-center gap-3">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-muted text-primary">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <CardTitle className="text-base group-hover:text-primary transition-colors">
                        {scam.title}
                      </CardTitle>
                    </div>
                  </CardHeader>
                  <CardContent>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {scam.description}
                    </p>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </section>

      {/* 5. Digital Safety Tips & 6. Privacy-First Explanation */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="grid gap-6 lg:grid-cols-2">
          {/* Digital Safety Tips */}
          <Card>
            <CardHeader>
              <div className="mb-1 flex items-center gap-2 text-primary">
                <PhoneCall className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Digital Safety Essentials
                </span>
              </div>
              <CardTitle className="text-xl">
                Golden Rules to Stay Safe
              </CardTitle>
              <CardDescription>
                Practical habits that stop most financial and impersonation
                scams before they start.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3">
              <ul className="space-y-3">
                {SAFETY_TIPS.map((tip) => (
                  <li key={tip} className="flex items-start gap-2.5 text-sm">
                    <CheckCircle2
                      className="mt-0.5 h-4 w-4 shrink-0 text-emerald-500"
                      aria-hidden="true"
                    />
                    <span className="text-muted-foreground leading-relaxed">
                      {tip}
                    </span>
                  </li>
                ))}
              </ul>
              <div className="pt-2">
                <Link href="/safety-guide">
                  <Button variant="outline" size="sm">
                    Read Full Safety Guide & 1930 Reporting
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>

          {/* Privacy-First Explanation */}
          <Card className="border-primary/20">
            <CardHeader>
              <div className="mb-1 flex items-center gap-2 text-primary">
                <Lock className="h-4 w-4" aria-hidden="true" />
                <span className="text-xs font-semibold uppercase tracking-wider">
                  Privacy-First Architecture
                </span>
              </div>
              <CardTitle className="text-xl">
                Your Messages Never Leave Your Device
              </CardTitle>
              <CardDescription>
                ScamChecker is engineered so your sensitive chats, links, and
                emails stay private.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-muted-foreground leading-relaxed">
              <p>
                <strong className="text-foreground">No database, no logs:</strong>{" "}
                We do not store submitted messages, URLs, or email contents on
                any server or in browser history by default.
              </p>
              <p>
                <strong className="text-foreground">No URL fetching:</strong>{" "}
                Submitted links are parsed locally with safe URL inspection —
                ScamChecker never opens or visits suspicious links.
              </p>
              <p>
                <strong className="text-foreground">Honest limitations:</strong>{" "}
                Heuristic rules detect known warning signs, not every possible
                scam. A low score never proves something is safe.
              </p>
              <div className="pt-2">
                <Link href="/privacy">
                  <Button variant="outline" size="sm">
                    Read Privacy Policy
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Button>
                </Link>
              </div>
            </CardContent>
          </Card>
        </div>
      </section>

      {/* 7. Open-Source Contribution Section */}
      <section className="mx-auto max-w-6xl px-4 pb-16 pt-4 sm:px-6">
        <Card className="bg-gradient-to-br from-card via-card to-accent/30">
          <CardContent className="flex flex-col items-start justify-between gap-6 p-6 sm:flex-row sm:items-center sm:p-8">
            <div className="max-w-xl space-y-2">
              <Badge variant="secondary">
                <Code2 className="h-3.5 w-3.5" aria-hidden="true" />
                Open Source · MIT License
              </Badge>
              <h2 className="text-2xl font-bold tracking-tight">
                Help Make Digital Safety Accessible to Everyone
              </h2>
              <p className="text-sm text-muted-foreground leading-relaxed">
                ScamChecker is community-driven. Contribute new regional scam
                patterns, improve rule accuracy, add unit tests, or translate
                safety guides.
              </p>
            </div>
            <div className="flex flex-wrap gap-3">
              <Link href="/contribute">
                <Button>
                  Contribute
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Button>
              </Link>
              <a
                href="https://github.com/harishkumar3243/Scam-Checker"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Button variant="outline">
                  <GithubIcon className="h-4 w-4" />
                  View on GitHub
                </Button>
              </a>
            </div>
          </CardContent>
        </Card>
      </section>
    </div>
  );
}
