import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/layout/navbar";
import { Footer } from "@/components/layout/footer";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "https://scamchecker.vercel.app"
  ),
  title: {
    default: "ScamChecker — Check first. Trust wisely.",
    template: "%s | ScamChecker",
  },
  description:
    "Open-source, privacy-first scam detection and digital safety platform for India and global users. Analyze suspicious messages, URLs, and emails locally.",
  keywords: [
    "scam checker",
    "phishing detector",
    "UPI scam",
    "OTP scam",
    "cyber safety India",
    "1930 cybercrime",
    "URL analyzer",
    "open source security",
  ],
  openGraph: {
    title: "ScamChecker — Check first. Trust wisely.",
    description:
      "Check suspicious messages, links, and emails for warning signs locally in your browser. Zero data stored.",
    type: "website",
    locale: "en_IN",
    siteName: "ScamChecker",
  },
  twitter: {
    card: "summary_large_image",
    title: "ScamChecker — Check first. Trust wisely.",
    description:
      "Open-source, privacy-first scam detection for messages, URLs, and emails.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} dark h-full antialiased`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider>
          <a
            href="#main-content"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
          >
            Skip to main content
          </a>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
