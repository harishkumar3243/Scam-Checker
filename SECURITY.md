# Security Policy

## Reporting a Vulnerability

ScamChecker is a privacy-first security tool. If you discover a vulnerability (such as an XSS vector, unsafe URL handling, or input validation bypass), please report it responsibly:

1. **Do not** open a public GitHub issue with exploit details.
2. Contact the maintainers privately via GitHub Security Advisories on this repository.
3. Include steps to reproduce and the affected file(s) if known.

## Security Design Principles

- All analysis runs locally in the browser; no scanned inputs are stored or transmitted.
- Submitted URLs are never fetched, opened, or redirected.
- Email attachments are never downloaded or executed.
- All user-provided strings are validated with Zod and rendered safely as plain text.
