export interface ScamCategory {
  id: string;
  title: string;
  regionTag: string;
  description: string;
  warningSigns: string[];
  exampleScenario: string;
  howToAvoid: string[];
  whatToDoIfAffected: string[];
}

export const SCAM_CATEGORIES: ScamCategory[] = [
  {
    id: "upi-payment-scams",
    title: "UPI & Payment Scams",
    regionTag: "India Focus",
    description:
      "Fraudsters trick victims into approving UPI collect requests or scanning QR codes under the false claim that doing so is required to receive a refund, prize, or marketplace payment.",
    warningSigns: [
      "Buyer or caller insists you enter your UPI PIN to 'receive' money.",
      "Unexpected UPI collect request notifications in Google Pay, PhonePe, or Paytm.",
      "QR code sent via WhatsApp with instructions to scan and confirm.",
    ],
    exampleScenario:
      "You list furniture on a classifieds site. A 'buyer' agrees immediately, sends a QR code, and says scanning it and entering your UPI PIN will credit ₹12,000 to your account.",
    howToAvoid: [
      "Remember: Entering a UPI PIN is ONLY for sending money, never for receiving it.",
      "Decline unknown collect requests immediately.",
      "Verify incoming funds by checking your bank balance directly.",
    ],
    whatToDoIfAffected: [
      "Call 1930 immediately and report at cybercrime.gov.in.",
      "Contact your bank's fraud helpline to freeze or flag the transaction.",
      "Save the fraudster's UPI ID, phone number, and transaction reference (UTR).",
    ],
  },
  {
    id: "otp-scams",
    title: "OTP & Verification Code Scams",
    regionTag: "India & Global",
    description:
      "Scammers impersonate bank staff, delivery agents, or KYC officers and pressure you into reading out a One-Time Password (OTP) sent to your phone.",
    warningSigns: [
      "Urgent claim that your bank card, SIM, or KYC will be blocked today.",
      "Caller asks you to read out a 6-digit SMS code to 'cancel' a transaction or 'verify' a parcel.",
      "SMS contains a shortened link asking for OTP confirmation.",
    ],
    exampleScenario:
      "A caller claiming to be from your bank's fraud desk says an unauthorized ₹25,000 charge is pending and asks for the OTP you just received to 'stop' it—actually using it to authorize the transfer.",
    howToAvoid: [
      "Never share an OTP with anyone, even if they know your name, card digits, or address.",
      "Hang up and call the official customer care number printed on the back of your card.",
    ],
    whatToDoIfAffected: [
      "Block your card and net-banking access immediately through your bank's official app or helpline.",
      "Report the incident on 1930 and cybercrime.gov.in.",
    ],
  },
  {
    id: "fake-job-offers",
    title: "Fake Job & Telegram Task Offers",
    regionTag: "India Focus",
    description:
      "Unsolicited WhatsApp or Telegram messages offer easy daily income for liking YouTube videos, rating hotels, or completing 'prepaid tasks', then trap victims into depositing larger sums.",
    warningSigns: [
      "Promises of ₹2,000–₹8,000 per day for simple social media clicks.",
      "Recruiter moves conversation to Telegram groups.",
      "Requests for 'security deposits', 'training fees', or 'prepaid merchant tasks' to unlock earnings.",
    ],
    exampleScenario:
      "After paying you ₹150 for liking three videos, the Telegram handler asks you to deposit ₹5,000 into a 'VIP task' promising ₹7,500 back—then demands ₹20,000 more to 'unfreeze' your payout.",
    howToAvoid: [
      "Legitimate employers never ask candidates to pay money to get a job or unlock wages.",
      "Verify job openings on the company's official careers page.",
    ],
    whatToDoIfAffected: [
      "Stop sending any additional money immediately (do not pay 'recovery' or 'tax' fees).",
      "Report the Telegram handles, bank accounts, and UPI IDs at 1930 / cybercrime.gov.in.",
    ],
  },
  {
    id: "investment-scams",
    title: "Investment & Crypto Trading Scams",
    regionTag: "Global & India",
    description:
      "Fraudulent WhatsApp/Telegram trading groups and fake stock or crypto apps promise guaranteed daily profits, often showing fabricated dashboard gains.",
    warningSigns: [
      "Claims of 'guaranteed', 'risk-free', or '100% accurate' VIP trading signals.",
      "Apps downloaded via APK links outside Google Play or Apple App Store.",
      "Withdrawal blocked until you pay 'taxes' or 'margin fees'.",
    ],
    exampleScenario:
      "You are added to a WhatsApp group impersonating a SEBI-registered analyst. You install a custom trading APK, see fake profits grow, and are blocked when you try to withdraw.",
    howToAvoid: [
      "Verify brokers and advisors on SEBI's official website before investing.",
      "Never install investment apps from direct APK links.",
    ],
    whatToDoIfAffected: [
      "Cease all transfers and preserve chat logs, APK names, and bank statements.",
      "Report immediately on 1930 and cybercrime.gov.in.",
    ],
  },
  {
    id: "online-shopping-scams",
    title: "Online Shopping & Fake Store Scams",
    regionTag: "India & Global",
    description:
      "Social media ads promote branded electronics, clothing, or gadgets at 70–90% off on disposable websites that take prepaid orders and never deliver.",
    warningSigns: [
      "Unbelievably low prices on newly launched websites.",
      "Only prepaid UPI/wallet accepted—no Cash on Delivery or verifiable seller address.",
      "Broken links, copied product photos, or no customer support email.",
    ],
    exampleScenario:
      "An Instagram ad offers a flagship smartphone for ₹4,999 on a 'clearance sale' site ending in `.top`. After UPI payment, the site disappears.",
    howToAvoid: [
      "Check the exact domain age/spelling and search independent reviews before paying.",
      "Prefer established marketplaces or Cash on Delivery for unfamiliar sellers.",
    ],
    whatToDoIfAffected: [
      "Report the merchant UPI/payment to your payment app and bank.",
      "File a cyber complaint at cybercrime.gov.in or the National Consumer Helpline (1915).",
    ],
  },
  {
    id: "phishing-fake-websites",
    title: "Phishing & Fake Websites",
    regionTag: "Global",
    description:
      "Lookalike websites copy the design of banks, courier companies, or government portals (like income tax or electricity boards) to steal login credentials and card details.",
    warningSigns: [
      "Subtle misspellings in the domain (e.g., `sb1-kyc.top` instead of `onlinesbi.sbi`).",
      "Excessive subdomains or shortened URLs in SMS/email.",
      "Urgent prompts to log in or pay a small 'redelivery' fee.",
    ],
    exampleScenario:
      "An SMS claims your India Post or FedEx parcel is on hold and links to `indiapost-track-fee.xyz` asking for a ₹25 card payment—capturing your full card number and CVV.",
    howToAvoid: [
      "Never click login links in unexpected SMS or emails; type the official address yourself.",
      "Remember that HTTPS (padlock) only encrypts traffic—phishing sites also use HTTPS.",
    ],
    whatToDoIfAffected: [
      "Change passwords immediately and enable 2FA on affected accounts.",
      "Freeze compromised cards and report at 1930 / cybercrime.gov.in.",
    ],
  },
  {
    id: "social-media-impersonation",
    title: "Social Media Impersonation",
    regionTag: "Global & India",
    description:
      "Attackers clone a friend's, relative's, or boss's WhatsApp/Instagram profile photo and message contacts asking for an urgent loan or medical emergency transfer.",
    warningSigns: [
      "Message comes from a 'new number' claiming the old phone is broken.",
      "Urgent request for UPI/bank transfer with an excuse why they cannot take a voice call.",
      "Different account name on the recipient UPI ID.",
    ],
    exampleScenario:
      "A WhatsApp message with your friend's photo says: 'Hey, my UPI isn't working, can you send ₹15,000 to this number for a hospital bill? I'll return it tonight.'",
    howToAvoid: [
      "Always call the person on their known, saved phone number before sending money.",
      "Enable two-step verification on WhatsApp and social accounts.",
    ],
    whatToDoIfAffected: [
      "Warn mutual contacts and report the impersonating account on the platform.",
      "Report any financial loss to 1930 and cybercrime.gov.in.",
    ],
  },
  {
    id: "lottery-prize-scams",
    title: "Lottery & Prize Scams",
    regionTag: "India & Global",
    description:
      "Messages announce you won a KBC lottery, Jio lucky draw, or international sweepstakes, then demand 'GST', 'processing', or 'courier' fees before releasing the prize.",
    warningSigns: [
      "You never entered the contest or lottery.",
      "Sender uses personal WhatsApp numbers with edited celebrity/logo graphics.",
      "Requires advance payment to claim winnings.",
    ],
    exampleScenario:
      "A WhatsApp audio/image claims you won ₹25 lakh in a KBC lucky draw and asks for ₹12,500 in 'processing charges' via UPI.",
    howToAvoid: [
      "Legitimate prizes never require winners to pay upfront fees via UPI or gift cards.",
      "Block and report the sender immediately.",
    ],
    whatToDoIfAffected: [
      "Stop all payments and report the incident at 1930 / cybercrime.gov.in.",
    ],
  },
  {
    id: "romance-scams",
    title: "Romance & Relationship Scams",
    regionTag: "Global",
    description:
      "Scammers build emotional trust over weeks on dating apps or social media, then fabricate emergencies, travel costs, or customs fees to extract money.",
    warningSigns: [
      "Professes strong affection very quickly while avoiding live video calls or in-person meetings.",
      "Asks for money for medical emergencies, plane tickets, or 'customs clearance' for a gift.",
      "Requests payment via crypto, gift cards, or wire transfers.",
    ],
    exampleScenario:
      "An online match claims they sent you an expensive gift parcel from abroad, followed by a fake 'customs officer' message demanding ₹45,000 to release it.",
    howToAvoid: [
      "Never send money or financial details to someone you have never met in person.",
      "Reverse-search profile photos and verify claims independently.",
    ],
    whatToDoIfAffected: [
      "Cut off contact, preserve all chat and payment records, and report to local cybercrime authorities.",
    ],
  },
  {
    id: "fake-customer-support-scams",
    title: "Fake Customer Support & Remote-Access Scams",
    regionTag: "India & Global",
    description:
      "Fraudsters post fake helpline numbers on search engines or maps. When victims call for a refund, the scammer instructs them to install AnyDesk or TeamViewer.",
    warningSigns: [
      "Helpline number found via an unverified blog, comment, or ad instead of the official app.",
      "Agent asks you to install AnyDesk, TeamViewer, or QuickSupport.",
      "Agent asks you to open your banking/UPI app while screen-sharing.",
    ],
    exampleScenario:
      "Searching for a courier helpline, you call a top result. The 'agent' sends a link to install QuickSupport to 'process a ₹200 refund', then watches you enter your PIN.",
    howToAvoid: [
      "Only use customer support numbers listed inside the official app or on the official website.",
      "Never install screen-sharing apps for customer support.",
    ],
    whatToDoIfAffected: [
      "Uninstall the remote-access app immediately and disconnect from the internet.",
      "Call 1930 and your bank's fraud desk right away.",
    ],
  },
  {
    id: "international-phishing-examples",
    title: "International Phishing & BEC Examples",
    regionTag: "Global",
    description:
      "Cross-border phishing targets travelers, remote workers, and businesses using fake IRS/HMRC tax refunds, Microsoft 365 password resets, and Business Email Compromise (BEC) invoice fraud.",
    warningSigns: [
      "Lookalike corporate domains (e.g., `rnicrosoft.com` or `company-billing.co`).",
      "Urgent CFO/vendor email requesting a change in bank wire details.",
      "HTML attachments or QR codes inside emails ('quishing').",
    ],
    exampleScenario:
      "An email from `billing@vendor-portal.top` mimics a known supplier and asks your finance team to wire an overdue invoice to a new bank account.",
    howToAvoid: [
      "Verify bank-account or wire-instruction changes via a known phone number.",
      "Inspect the actual sender email domain, not just the display name.",
    ],
    whatToDoIfAffected: [
      "Notify your bank immediately to attempt a wire recall.",
      "Report to national portals (IC3.gov in the US, Action Fraud in the UK, Scamwatch in Australia, or cybercrime.gov.in in India).",
    ],
  },
];
