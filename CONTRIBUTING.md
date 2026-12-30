# Contributing to ScamChecker

Thank you for helping make digital safety more accessible!

## Ways to Contribute

- **Detection Rules**: Add or refine heuristic rules in `src/engine/rules/`. Every new rule must include a unique ID, plain-language explanation, severity, and unit tests (both true positives and false-positive guards).
- **Awareness Content**: Expand or localize scam categories in `src/data/scam-awareness.ts` using anonymized examples (never include real victims' PII).
- **UI & Accessibility**: Improve mobile responsiveness, keyboard navigation, contrast, and screen-reader support.

## Development Workflow

1. Fork the repository and create a feature branch (`git checkout -b feat/your-feature`).
2. Install dependencies: `npm install`.
3. Make your changes and add tests in `src/**/__tests__/`.
4. Verify everything passes:
   ```bash
   npm run lint
   npm run typecheck
   npm run test
   npm run build
   ```
5. Open a Pull Request with a clear summary of your changes.
