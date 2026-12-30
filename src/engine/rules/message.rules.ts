import type { MessageRule } from "../types";
import {
  extractUrlsFromText,
  isUrlShortenerHost,
  matchAnyPattern,
} from "../utils/pattern-matcher";

const DO_NOT_SHARE_OTP_GUARD =
  /\b(?:do not|don't|never)\s+share\s+(?:this\s+|your\s+)?(?:otp|pin|cvv|password)\b/i;

export const MESSAGE_RULES: MessageRule[] = [
  {
    id: "MSG-001",
    title: "Request for One-Time Password (OTP)",
    explanation:
      "The message asks you to share, send, or enter an OTP. Legitimate banks, delivery agents, and government officials never ask you to share an OTP.",
    severity: "critical",
    category: "credential-theft",
    weight: 45,
    isCritical: true,
    evaluate: (text) => {
      if (DO_NOT_SHARE_OTP_GUARD.test(text) && !/\b(?:send|tell|give|forward|provide|reply)\s+(?:me\s+|us\s+)?(?:the\s+|your\s+)?otp\b/i.test(text)) {
        return null;
      }
      return matchAnyPattern(text, [
        /\b(?:share|send|give|tell|provide|forward|reply(?:\s+with)?|enter|submit)\s+(?:me\s+|us\s+)?(?:the\s+|your\s+)?(?:6[- ]?digit\s+)?otp\b/i,
        /\botp\s+(?:required|needed|is\s+needed)\s+(?:to|for)\b/i,
        /\bconfirm\s+(?:your\s+)?otp\b/i,
      ]);
    },
  },
  {
    id: "MSG-002",
    title: "Request for UPI PIN or MPIN",
    explanation:
      "The message asks for your UPI PIN, MPIN, or ATM PIN—or asks you to enter a PIN to receive money. Entering a UPI PIN only authorizes outgoing payments.",
    severity: "critical",
    category: "credential-theft",
    weight: 50,
    isCritical: true,
    evaluate: (text) =>
      matchAnyPattern(text, [
        /\b(?:enter|share|send|provide|type|put)\s+(?:your\s+)?(?:upi\s*pin|mpin|atm\s*pin|tpin)\b/i,
        /\b(?:upi\s*pin|mpin)\s+(?:to|for)\s+(?:receive|claim|accept|verify|refund|credit)\b/i,
        /\bscan\s+(?:this\s+|the\s+)?qr(?:\s+code)?\s+(?:to|and)\s+(?:receive|get|claim)\b/i,
      ]),
  },
  {
    id: "MSG-003",
    title: "Remote-Access App Installation Request",
    explanation:
      "Scammers use screen-sharing or remote-access apps (such as AnyDesk, TeamViewer, or QuickSupport) to watch your screen and drain bank accounts.",
    severity: "critical",
    category: "remote-access",
    weight: 50,
    isCritical: true,
    evaluate: (text) =>
      matchAnyPattern(text, [
        /\b(?:anydesk|teamviewer|quicksupport|rustdesk|ammyy|ultraviewer|airdroid)\b/i,
        /\b(?:install|download)\s+(?:this\s+)?(?:remote\s+access|screen\s*shar(?:e|ing)|support)\s+app\b/i,
      ]),
  },
  {
    id: "MSG-004",
    title: "Urgent Payment or Advance Fee Request",
    explanation:
      "Requests for immediate payment, processing fees, registration deposits, or customs charges are a primary indicator of payment and advance-fee fraud.",
    severity: "high",
    category: "payment-fraud",
    weight: 28,
    evaluate: (text) =>
      matchAnyPattern(text, [
        /\b(?:pay|transfer|send|deposit)\s+(?:rs\.?|inr|₹|\$|usd)?\s*\d[\d,]*(?:\s*(?:immediately|urgent|urgently|now|today|within\s+\d+\s*(?:min|hour|hr)))/i,
        /\b(?:processing|registration|security|customs|clearance|verification|release)\s+(?:fee|charge|deposit|amount)\b/i,
        /\b(?:approve|accept)\s+(?:the\s+)?(?:upi|payment|collect)\s+request\b/i,
      ]),
  },
  {
    id: "MSG-005",
    title: "Account, KYC, or Service Suspension Threat",
    explanation:
      "Threatening that your bank account, SIM card, electricity connection, or PAN/KYC will be blocked today is a classic coercion tactic to make you click phishing links.",
    severity: "high",
    category: "urgency-coercion",
    weight: 26,
    evaluate: (text) =>
      matchAnyPattern(text, [
        /\b(?:account|card|sim|number|electricity|power|kyc|pan|upi)\s+(?:will\s+be|has\s+been|is\s+about\s+to\s+be)\s+(?:blocked|suspended|deactivated|disconnected|frozen|terminated)\b/i,
        /\b(?:update|complete|verify)\s+(?:your\s+)?(?:kyc|pan|aadhaar|bank\s+details)\s+(?:immediately|today|within\s+\d+|urgently)\b/i,
        /\belectricity\s+(?:bill|power)\s+(?:will\s+be\s+)?(?:disconnected|cut)\s+(?:tonight|today)\b/i,
      ]),
  },
  {
    id: "MSG-006",
    title: "Lottery, Prize, or Cashback Claim",
    explanation:
      "Unsolicited messages claiming you won a lottery, KBC prize, lucky draw, or huge cashback—especially when asking for fees or details—are almost always scams.",
    severity: "high",
    category: "lottery-prize",
    weight: 30,
    evaluate: (text) =>
      matchAnyPattern(text, [
        /\b(?:congratulations|congrats)[!,\s]+you\s+(?:have\s+)?(?:won|been\s+selected)\b/i,
        /\b(?:kbc|kaun\s+banega\s+crorepati|jio\s+lottery|whatsapp\s+lottery|lucky\s+draw|bumper\s+prize|mega\s+prize)\b/i,
        /\bclaim\s+(?:your\s+)?(?:prize|lottery|reward|winning\s+amount|cashback)\b/i,
      ]),
  },
  {
    id: "MSG-007",
    title: "Suspicious Job or Task-Based Earning Offer",
    explanation:
      "Unsolicited part-time job offers promising high daily pay for liking videos, rating hotels/products, or joining Telegram task groups are a widespread scam.",
    severity: "high",
    category: "job-scam",
    weight: 28,
    evaluate: (text) =>
      matchAnyPattern(text, [
        /\b(?:earn|make)\s+(?:rs\.?|inr|₹|\$)\s*\d[\d,]*(?:\s*[-–to]+\s*(?:rs\.?|inr|₹|\$)?\s*\d[\d,]*)?\s*(?:per\s+day|daily|weekly)\b/i,
        /\b(?:like\s+(?:youtube\s+)?videos|subscribe\s+channels|rate\s+(?:hotels|products)|prepaid\s+task|telegram\s+task)\b/i,
        /\bpart[- ]time\s+(?:online\s+)?job\b.*\b(?:whatsapp|telegram)\b/i,
      ]),
  },
  {
    id: "MSG-008",
    title: "Unrealistic Investment or Guaranteed Return Promise",
    explanation:
      "Promises of guaranteed, risk-free, or doubled returns in crypto, forex, or stock trading groups are hallmark signs of investment fraud.",
    severity: "high",
    category: "investment-scam",
    weight: 28,
    evaluate: (text) =>
      matchAnyPattern(text, [
        /\b(?:guaranteed|assured|100%|risk[- ]free)\s+(?:profit|return|returns|income)\b/i,
        /\b(?:double|triple)\s+(?:your\s+)?(?:money|investment|crypto)\b/i,
        /\b(?:vip|insider)\s+(?:trading|stock|crypto)\s+(?:group|signals|tips)\b/i,
      ]),
  },
  {
    id: "MSG-009",
    title: "Authority or Organization Impersonation Cue",
    explanation:
      "The message claims to be from law enforcement, customs, RBI, a courier, or a bank threatening legal action or 'digital arrest'. Real agencies do not conduct arrests or demand money over chat/video calls.",
    severity: "high",
    category: "impersonation",
    weight: 26,
    evaluate: (text) =>
      matchAnyPattern(text, [
        /\b(?:digital\s+arrest|cbi|ncb|ed\s+notice|cyber\s+cell\s+arrest|arrest\s+warrant)\b/i,
        /\b(?:customs|fedex|dhl|bluedart|india\s+post)\b.*\b(?:illegal\s+parcel|drugs|seized|clearance\s+fee)\b/i,
        /\b(?:rbi|reserve\s+bank)\s+(?:penalty|fee|clearance|fine)\b/i,
      ]),
  },
  {
    id: "MSG-010",
    title: "Request for Sensitive Banking or Identity Details",
    explanation:
      "Asking for your CVV, card expiry, net-banking password, Aadhaar, or PAN over chat or SMS puts you at high risk of identity theft and financial loss.",
    severity: "critical",
    category: "credential-theft",
    weight: 42,
    isCritical: true,
    evaluate: (text) =>
      matchAnyPattern(text, [
        /\b(?:share|send|enter|provide|verify)\s+(?:your\s+)?(?:cvv|card\s+number|net\s*banking\s+password|atm\s+card\s+details|aadhaar\s+(?:and|&)\s+pan)\b/i,
        /\b(?:card\s+number|cvv|expiry\s+date)\b.*\b(?:send|share|enter|reply)\b/i,
      ]),
  },
  {
    id: "MSG-011",
    title: "Suspicious Shortened Link Detected",
    explanation:
      "The message contains a shortened URL (such as bit.ly or tinyurl), which hides the true destination website and is frequently used to disguise phishing pages.",
    severity: "medium",
    category: "suspicious-link",
    weight: 18,
    evaluate: (_text, rawText) => {
      const urls = extractUrlsFromText(rawText);
      for (const candidate of urls) {
        try {
          const withProto = /^https?:\/\//i.test(candidate)
            ? candidate
            : `https://${candidate}`;
          const parsed = new URL(withProto);
          if (isUrlShortenerHost(parsed.hostname)) {
            return parsed.hostname;
          }
        } catch {
          // Ignore unparseable tokens
        }
      }
      return null;
    },
  },
  {
    id: "MSG-012",
    title: "Artificial Urgency or Secrecy Pressure",
    explanation:
      "Phrases pushing you to act immediately or keep the conversation secret are designed to stop you from verifying with family, friends, or your bank.",
    severity: "medium",
    category: "urgency-coercion",
    weight: 14,
    evaluate: (text) =>
      matchAnyPattern(text, [
        /\b(?:act\s+now|urgent\s+action\s+required|last\s+chance|within\s+(?:10|15|30)\s+minutes|expires\s+in\s+\d+\s*(?:min|hour))\b/i,
        /\b(?:do\s+not\s+tell\s+anyone|keep\s+this\s+confidential|stay\s+on\s+the\s+call)\b/i,
      ]),
  },
];
