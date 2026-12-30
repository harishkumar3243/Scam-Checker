"use client";

import * as React from "react";
import { useSearchParams } from "next/navigation";
import {
  MessageSquareWarning,
  Link2,
  MailWarning,
  ShieldCheck,
  Eraser,
  Lock,
  Sparkles,
} from "lucide-react";
import {
  analyzeMessage,
  analyzeUrl,
  analyzeEmail,
  MESSAGE_MAX_LENGTH,
  URL_MAX_LENGTH,
  EMAIL_BODY_MAX_LENGTH,
  type ScanResult,
  type ScanType,
} from "@/engine";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { RiskReport } from "@/components/scanner/risk-report";
import { cn } from "@/lib/utils";

type Platform = "whatsapp" | "sms" | "telegram" | "social" | "other";

const TABS: Array<{ id: ScanType; label: string; icon: typeof Link2 }> = [
  { id: "message", label: "Message", icon: MessageSquareWarning },
  { id: "url", label: "URL", icon: Link2 },
  { id: "email", label: "Email", icon: MailWarning },
];

export function ScannerWorkspace() {
  const searchParams = useSearchParams();
  const initialTab = searchParams.get("tab");
  const validInitialTab: ScanType =
    initialTab === "url" || initialTab === "email" ? initialTab : "message";

  const [activeTab, setActiveTab] = React.useState<ScanType>(validInitialTab);
  const [result, setResult] = React.useState<ScanResult | null>(null);
  const [error, setError] = React.useState<string | null>(null);

  // Message state
  const [platform, setPlatform] = React.useState<Platform>("whatsapp");
  const [messageText, setMessageText] = React.useState("");

  // URL state
  const [urlText, setUrlText] = React.useState("");

  // Email state
  const [emailSender, setEmailSender] = React.useState("");
  const [emailSubject, setEmailSubject] = React.useState("");
  const [emailBody, setEmailBody] = React.useState("");

  const handleTabChange = (tab: ScanType) => {
    setActiveTab(tab);
    setResult(null);
    setError(null);
  };

  const handleClear = () => {
    setError(null);
    setResult(null);
    if (activeTab === "message") setMessageText("");
    if (activeTab === "url") setUrlText("");
    if (activeTab === "email") {
      setEmailSender("");
      setEmailSubject("");
      setEmailBody("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    try {
      if (activeTab === "message") {
        setResult(analyzeMessage({ content: messageText, platform }));
      } else if (activeTab === "url") {
        setResult(analyzeUrl({ url: urlText }));
      } else {
        setResult(
          analyzeEmail({
            sender: emailSender,
            subject: emailSubject,
            body: emailBody,
          })
        );
      }
    } catch (err) {
      if (err && typeof err === "object" && "issues" in err) {
        const zodErr = err as { issues: Array<{ message: string }> };
        setError(zodErr.issues[0]?.message ?? "Invalid input.");
      } else if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Could not analyze input. Please check your entry.");
      }
      setResult(null);
    }
  };

  const loadSample = () => {
    setError(null);
    setResult(null);
    if (activeTab === "message") {
      setPlatform("sms");
      setMessageText(
        "Dear customer, your SBI account will be blocked today. Share your OTP immediately to complete KYC at http://bit.ly/sbi-kyc-now"
      );
    } else if (activeTab === "url") {
      setUrlText("http://login.secure.sbi-kyc.example.top/verify-account");
    } else {
      setEmailSender("HDFC Bank Security <hdfc.alert99@gmail.com>");
      setEmailSubject("Urgent: Your account will be suspended");
      setEmailBody(
        "Your KYC will be suspended within 24 hours. Reply with your OTP or visit http://bit.ly/hdfc-kyc immediately."
      );
    }
  };

  return (
    <div className="space-y-6">
      {/* JSMON-inspired Scanner Card */}
      <Card className="border-border bg-card/95 shadow-lg">
        <CardContent className="p-5 sm:p-6">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
            {/* Mode Switcher Pills */}
            <div
              role="tablist"
              aria-label="Scanner type"
              className="inline-flex flex-wrap gap-1.5 rounded-xl bg-muted/60 p-1"
            >
              {TABS.map((tab) => {
                const Icon = tab.icon;
                const isSelected = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    role="tab"
                    type="button"
                    aria-selected={isSelected}
                    onClick={() => handleTabChange(tab.id)}
                    className={cn(
                      "inline-flex items-center gap-1.5 rounded-lg px-3.5 py-2 text-sm font-medium transition-colors cursor-pointer",
                      isSelected
                        ? "bg-primary text-primary-foreground shadow-sm"
                        : "text-muted-foreground hover:text-foreground"
                    )}
                  >
                    <Icon className="h-4 w-4" aria-hidden="true" />
                    {tab.label}
                  </button>
                );
              })}
            </div>

            <Badge variant="low" className="gap-1.5">
              <Lock className="h-3 w-3" aria-hidden="true" />
              Local Browser Scan · Zero Storage
            </Badge>
          </div>

          <form onSubmit={handleSubmit} className="mt-5 space-y-4">
            {activeTab === "message" && (
              <>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <label
                    htmlFor="platform-select"
                    className="text-xs font-medium uppercase tracking-wider text-muted-foreground"
                  >
                    Source Platform
                  </label>
                  <select
                    id="platform-select"
                    value={platform}
                    onChange={(e) => setPlatform(e.target.value as Platform)}
                    className="h-9 rounded-lg border border-border bg-surface-elevated px-3 text-xs text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  >
                    <option value="whatsapp">WhatsApp</option>
                    <option value="sms">SMS</option>
                    <option value="telegram">Telegram</option>
                    <option value="social">Social Media</option>
                    <option value="other">Other</option>
                  </select>
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="message-input" className="sr-only">
                    Suspicious message content
                  </label>
                  <Textarea
                    id="message-input"
                    value={messageText}
                    onChange={(e) => setMessageText(e.target.value)}
                    maxLength={MESSAGE_MAX_LENGTH}
                    placeholder="Paste suspicious WhatsApp, SMS, Telegram, or social media message here..."
                    rows={5}
                  />
                  <div className="flex justify-between text-xs text-muted-foreground">
                    <span>Analyzed locally; never sent to a server.</span>
                    <span className="tabular-nums">
                      {messageText.length} / {MESSAGE_MAX_LENGTH}
                    </span>
                  </div>
                </div>
              </>
            )}

            {activeTab === "url" && (
              <div className="space-y-2">
                <label
                  htmlFor="url-input"
                  className="block text-sm font-medium text-foreground"
                >
                  Enter Suspicious URL
                </label>
                <Input
                  id="url-input"
                  type="text"
                  value={urlText}
                  onChange={(e) => setUrlText(e.target.value)}
                  maxLength={URL_MAX_LENGTH}
                  placeholder="https://example-verify-kyc.top/login"
                  className="font-mono"
                />
                <p className="text-xs text-muted-foreground leading-relaxed">
                  Security guarantee: ScamChecker parses URLs locally and{" "}
                  <strong className="text-foreground">never</strong> opens,
                  fetches, or follows redirects. Note that HTTPS does not
                  guarantee a site is legitimate.
                </p>
              </div>
            )}

            {activeTab === "email" && (
              <div className="space-y-3.5">
                <div className="grid gap-3.5 sm:grid-cols-2">
                  <div className="space-y-1.5">
                    <label
                      htmlFor="email-sender"
                      className="block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                    >
                      Sender Email / Display Name
                    </label>
                    <Input
                      id="email-sender"
                      type="text"
                      value={emailSender}
                      onChange={(e) => setEmailSender(e.target.value)}
                      maxLength={320}
                      placeholder="Bank Support <alert@gmail.com>"
                    />
                  </div>
                  <div className="space-y-1.5">
                    <label
                      htmlFor="email-subject"
                      className="block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                    >
                      Email Subject
                    </label>
                    <Input
                      id="email-subject"
                      type="text"
                      value={emailSubject}
                      onChange={(e) => setEmailSubject(e.target.value)}
                      maxLength={300}
                      placeholder="Urgent: Account verification required"
                    />
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label
                    htmlFor="email-body"
                    className="block text-xs font-medium uppercase tracking-wider text-muted-foreground"
                  >
                    Email Body
                  </label>
                  <Textarea
                    id="email-body"
                    value={emailBody}
                    onChange={(e) => setEmailBody(e.target.value)}
                    maxLength={EMAIL_BODY_MAX_LENGTH}
                    placeholder="Paste the email text here (attachments are never downloaded or executed)..."
                    rows={5}
                  />
                  <div className="flex justify-end text-xs text-muted-foreground tabular-nums">
                    {emailBody.length} / {EMAIL_BODY_MAX_LENGTH}
                  </div>
                </div>
              </div>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-xl border border-red-500/40 bg-red-500/10 px-3.5 py-2.5 text-sm text-red-600 dark:text-red-300"
              >
                {error}
              </p>
            )}

            <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
              <div className="flex flex-wrap gap-2">
                <Button type="button" variant="ghost" size="sm" onClick={loadSample}>
                  <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                  Try Example
                </Button>
                <Button type="button" variant="ghost" size="sm" onClick={handleClear}>
                  <Eraser className="h-3.5 w-3.5" aria-hidden="true" />
                  Clear
                </Button>
              </div>

              <Button type="submit" size="lg">
                <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                Analyze {activeTab === "url" ? "URL" : activeTab === "email" ? "Email" : "Message"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>

      {result && <RiskReport result={result} onReset={handleClear} />}
    </div>
  );
}
