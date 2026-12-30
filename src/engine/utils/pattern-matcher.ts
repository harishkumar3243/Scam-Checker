/**
 * Normalizes whitespace and lowercases text for deterministic heuristic matching.
 */
export function normalizeText(input: string): string {
  return input.replace(/\s+/g, " ").trim().toLowerCase();
}

/**
 * Returns the first matching phrase/regex snippet (truncated safely) or null.
 */
export function matchAnyPattern(
  text: string,
  patterns: RegExp[]
): string | null {
  for (const pattern of patterns) {
    const match = text.match(pattern);
    if (match && match[0]) {
      const snippet = match[0].trim();
      return snippet.length > 60 ? `${snippet.slice(0, 57)}...` : snippet;
    }
  }
  return null;
}

/**
 * Extracts candidate HTTP/HTTPS URLs or bare suspicious short-link domains from text.
 * Never fetches or opens them.
 */
export function extractUrlsFromText(text: string): string[] {
  const urlRegex =
    /(?:https?:\/\/|www\.)[^\s<>"{}|\\^`[\]]+/gi;
  const matches = text.match(urlRegex) ?? [];
  const unique = new Set<string>();
  for (const m of matches) {
    const cleaned = m.replace(/[.,!?;:)]+$/, "");
    if (cleaned.length > 3) {
      unique.add(cleaned);
    }
  }
  return Array.from(unique);
}

/**
 * Known URL shortener hostnames commonly abused in SMS/WhatsApp phishing.
 */
export const KNOWN_URL_SHORTENERS = new Set([
  "bit.ly",
  "tinyurl.com",
  "t.co",
  "goo.gl",
  "ow.ly",
  "is.gd",
  "buff.ly",
  "cutt.ly",
  "rb.gy",
  "shorturl.at",
  "tiny.cc",
  "rebrand.ly",
  "t.ly",
  "s.id",
  "v.gd",
  "lnkd.in",
  "clk.im",
  "short.io",
]);

/**
 * Checks if a hostname is a known URL shortener (exact or subdomain).
 */
export function isUrlShortenerHost(hostname: string): boolean {
  const host = hostname.toLowerCase().replace(/^www\./, "");
  return KNOWN_URL_SHORTENERS.has(host);
}
