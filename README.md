# ScamChecker

**Check first. Trust wisely.**

ScamChecker is an open-source, privacy-first scam detection and digital safety platform designed primarily for users in India, with support for global users. It helps people inspect suspicious messages, URLs, and emails for warning signs locally in their browser before taking action.

---

## Key Features

- **Message Scanner (`/scan?tab=message`)**: Inspects WhatsApp, SMS, Telegram, and social media messages for OTP/UPI PIN requests, remote-access app lures (AnyDesk/TeamViewer), KYC/account suspension threats, fake job/task offers, lottery claims, investment traps, and shortened links.
- **URL Scanner (`/scan?tab=url`)**: Parses URLs locally without ever opening, fetching, or following redirects. Checks for IP-address URLs, URL shorteners, lookalike/misspelled brand domains, excessive subdomains, HTTP vs HTTPS, `@` credential tricks, Punycode/homographs, and deceptive paths.
- **Email Scanner (`/scan?tab=email`)**: Analyzes sender display-name vs domain mismatches, free webmail impersonation, credential requests, fake account warnings, and suspicious links inside the body. Never downloads or executes attachments.
- **Explainable Risk Report**: Generates a 0–100 indicator score, risk classification (`Low`, `Moderate`, `High`, or `Inconclusive`), plain-language explanations for every detected rule, critical warning overrides, copy/download `.txt` actions, and next-step guidance.
- **Scam Awareness Library (`/awareness`)**: 11 educational categories covering UPI, OTP, fake jobs, investments, online shopping, phishing, social media impersonation, lottery, romance, customer support, and international BEC scams.
- **Digital Safety Guide (`/safety-guide`)**: Practical safety habits and official reporting resources including India's **1930** Cyber Financial Fraud Helpline and **https://cybercrime.gov.in/**, plus international portals.
- **Privacy-First Architecture**: 100% client-side analysis, zero database, no scan history stored, Zod input validation, and XSS-safe plain-text rendering.

---

## Tech Stack

- **Framework**: Next.js (App Router)
- **Language**: TypeScript (strict mode)
- **Styling**: Tailwind CSS
- **UI Primitives**: Modular shadcn/ui-style components + Lucide React
- **Validation**: Zod
- **Testing**: Vitest + React Testing Library
- **Deployment**: Vercel (zero paid services or API keys required)

---

## Detection Engine Architecture

```text
src/engine/
├── rules/
│   ├── message.rules.ts
│   ├── url.rules.ts
│   └── email.rules.ts
├── analyzers/
│   ├── message.analyzer.ts
│   ├── url.analyzer.ts
│   └── email.analyzer.ts
├── scoring/
│   └── risk-scoring.ts
├── recommendations/
│   └── safety-recommendations.ts
├── utils/
│   └── pattern-matcher.ts
└── index.ts
```

Each rule has a unique ID (e.g., `MSG-001`, `URL-003`, `EML-001`), severity (`low`, `medium`, `high`, `critical`), category, weight, and explanation. Overlapping indicators within a category are bounded, and total scores are capped at 100.

---

## Known Limitations

- ScamChecker uses **rule-based heuristics**, not live threat-intelligence feeds, WHOIS lookups, or AI.
- The score represents **detected warning signs**, not the probability that something is fraudulent.
- A low score **never proves** a message, link, or email is safe.
- HTTPS (the padlock icon) only encrypts traffic—phishing websites also use HTTPS.

---

## Getting Started

```bash
# 1. Install dependencies
npm install

# 2. Run the development server
npm run dev
```

Open `http://localhost:3000` in your browser.

### Quality & Testing Commands

```bash
npm run lint       # ESLint checks
npm run typecheck  # TypeScript strict type-checking
npm run test       # Vitest + React Testing Library unit & UI tests
npm run build      # Production build verification
```

---

## Deployment on Vercel

1. Push this repository to GitHub.
2. Import the project in [Vercel](https://vercel.com/).
3. No environment variables or external API keys are required for the MVP.
4. Deploy.

---

## License

Released under the [MIT License](./LICENSE).
