import { NewsArticle, NewsCategory } from '../types/news';

/**
 * Generates a reliable, offline-safe SVG illustration data URI tailored to each news category.
 * Ensures every article card renders a crisp visual thumbnail with zero broken external image links.
 */
export function createCategoryBannerSvg(category: NewsCategory, accentLabel: string): string {
  const palette: Record<NewsCategory, { bg1: string; bg2: string; accent: string; badge: string }> = {
    'Cyber Frauds & Scams': { bg1: '#1e1b4b', bg2: '#31102f', accent: '#f43f5e', badge: 'SCAM ALERT' },
    'Online Banking & UPI Frauds': { bg1: '#0c2340', bg2: '#1e293b', accent: '#f59e0b', badge: 'PAYMENT SAFETY' },
    'Social Media Scams': { bg1: '#2e1065', bg2: '#1e1b4b', accent: '#c084fc', badge: 'SOCIAL TRUST' },
    'Data Privacy & Security': { bg1: '#062c30', bg2: '#0f172a', accent: '#06b6d4', badge: 'PRIVACY SHIELD' },
    'AI & Technology Innovations': { bg1: '#0f172a', bg2: '#1e1b4b', accent: '#38bdf8', badge: 'TECH BRIEF' },
    'Government Digital Initiatives': { bg1: '#064e3b', bg2: '#0f172a', accent: '#10b981', badge: 'CITIZEN PORTAL' },
    'Latest Cybersecurity Updates': { bg1: '#172554', bg2: '#090d16', accent: '#60a5fa', badge: 'SECURITY ADVISORY' },
  };
  const c = palette[category];
  const safeLabel = accentLabel.replace(/[<>&"']/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="420" viewBox="0 0 800 420">
    <defs>
      <linearGradient id="g" x1="0%" y1="0%" x2="100%" y2="100%">
        <stop offset="0%" stop-color="${c.bg1}"/>
        <stop offset="100%" stop-color="${c.bg2}"/>
      </linearGradient>
    </defs>
    <rect width="800" height="420" fill="url(#g)"/>
    <circle cx="670" cy="95" r="140" fill="${c.accent}" fill-opacity="0.14"/>
    <circle cx="130" cy="340" r="110" fill="${c.accent}" fill-opacity="0.1"/>
    <path d="M0 320 Q 220 270 430 330 T 800 290" fill="none" stroke="${c.accent}" stroke-opacity="0.35" stroke-width="2"/>
    <rect x="48" y="48" width="190" height="32" rx="16" fill="${c.accent}" fill-opacity="0.2" stroke="${c.accent}" stroke-opacity="0.6"/>
    <text x="143" y="69" font-family="system-ui, -apple-system, sans-serif" font-size="13" font-weight="700" fill="#ffffff" text-anchor="middle" letter-spacing="1.2">${c.badge}</text>
    <text x="48" y="210" font-family="system-ui, -apple-system, sans-serif" font-size="28" font-weight="800" fill="#f8fafc">${safeLabel}</text>
    <text x="48" y="248" font-family="system-ui, -apple-system, sans-serif" font-size="16" fill="#94a3b8">${category}</text>
    <text x="48" y="372" font-family="monospace" font-size="13" fill="${c.accent}">DIGISENTINEL DIGITAL AWARENESS BRIEFING</text>
  </svg>`;
  return `data:image/svg+xml;utf8,${encodeURIComponent(svg)}`;
}

export const CURATED_NEWS_ARTICLES: NewsArticle[] = [
  {
    id: 'news-digital-arrest-2026',
    title: 'Rise in "Digital Arrest" Video Call Scams Impersonating Police & Customs Officials',
    category: 'Cyber Frauds & Scams',
    publicationDate: '2026-12-08',
    shortDescription:
      'Fraudsters are using fake courtrooms, police uniforms, and forged legal notices over video calls to frighten citizens into transferring savings for "verification."',
    source: 'Indian Cyber Crime Coordination Centre (I4C) Advisory',
    sourceUrl: 'https://cybercrime.gov.in',
    imageUrl: createCategoryBannerSvg('Cyber Frauds & Scams', 'Digital Arrest Scam Alert'),
    isFeatured: true,
    isLive: false,
    tags: ['digital arrest', 'impersonation', 'video call', 'extortion', 'I4C'],
    expertAnalysis: {
      kind: 'fraud_or_threat',
      whatHappened:
        'Scammers call citizens posing as courier agents, customs officers, or cyber police, claiming a parcel linked to their Aadhaar contains illegal items. They then switch to a video call showing a fake police station and threaten immediate arrest unless the victim stays on camera and transfers money to a "safe government verification account."',
      howItTookPlace:
        'Attackers combine leaked phone numbers with urgent fear tactics. Once on video, they forbid the victim from calling family or lawyers, show forged arrest warrants with official-looking logos, and pressure them to move money via RTGS/UPI to clear their name.',
      warningSigns: [
        'Indian law enforcement and courts NEVER conduct "digital arrests" or demand money over WhatsApp, Skype, or video calls.',
        'Caller pressures you to stay isolated and not speak to family members or local police.',
        'Demands to transfer funds to "RBI/Court verification accounts" with a promise of refund.',
        'Poorly edited PDF warrants or mobile-number calls claiming to be government departments.',
      ],
      howToProtect: [
        'Disconnect the call immediately if anyone threatens arrest over video or asks for money to settle a legal case.',
        'Verify any legal notice directly by visiting your nearest local police station in person.',
        'Never share Aadhaar, PAN, bank details, or live screen access with unknown callers.',
        'Discuss this scam pattern with elderly family members who are frequently targeted.',
      ],
      whatIfVictim: [
        'Stop all ongoing bank transfers immediately and inform your bank branch to freeze the transaction.',
        'Take screenshots of the caller number, fake warrant, UPI IDs, and bank account details used by the fraudster.',
        'Report the incident within the golden window (first 1–2 hours) on the National Cyber Helpline 1930.',
      ],
      officialContacts: [
        { name: 'National Cyber Crime Helpline', detail: 'Call 1930 (24x7 Financial Fraud Response)', url: 'tel:1930' },
        { name: 'National Cyber Crime Portal', detail: 'File an online complaint at cybercrime.gov.in', url: 'https://cybercrime.gov.in' },
        { name: 'Sanchar Saathi (Chakshu)', detail: 'Report suspected fraud calls & messages', url: 'https://sancharsaathi.gov.in' },
      ],
    },
  },
  {
    id: 'news-upi-collect-qr-2026',
    title: 'UPI QR & Collect-Request Traps Target Second-Hand Marketplace Sellers',
    category: 'Online Banking & UPI Frauds',
    publicationDate: '2026-12-07',
    shortDescription:
      'Security teams warn online sellers about buyers sending "Receive Money" QR codes or collect requests that actually debit money once a UPI PIN is entered.',
    source: 'NPCI & RBI Digital Payment Safety Bulletin',
    sourceUrl: 'https://www.npci.org.in',
    imageUrl: createCategoryBannerSvg('Online Banking & UPI Frauds', 'UPI PIN & QR Code Safety'),
    isFeatured: true,
    isLive: false,
    tags: ['UPI', 'QR code', 'collect request', 'marketplace', 'PIN'],
    expertAnalysis: {
      kind: 'fraud_or_threat',
      whatHappened:
        'Individuals selling furniture, bikes, or electronics on classified marketplaces were tricked into scanning QR codes or approving UPI collect requests sent by fake buyers who claimed it was required to "receive" advance payment.',
      howItTookPlace:
        'A scammer agrees to buy an item without bargaining, sends a ₹1 test transfer to gain trust, and then sends a QR code or collect notification labeled "Click Pay & enter PIN to receive ₹12,000." In reality, entering a UPI PIN always authorizes sending money out of your account, never receiving it.',
      warningSigns: [
        'Someone asks you to scan a QR code or enter your UPI PIN in order to RECEIVE money.',
        'A buyer claims they use a "merchant account" or "army account" that requires PIN verification to credit funds.',
        'Collect request message says "Paying to..." even though the sender insists it is a refund or payment to you.',
      ],
      howToProtect: [
        'Remember the golden rule: You NEVER need to enter your UPI PIN or scan a QR code to receive money.',
        'Carefully read whether your UPI app says "Paying" or "Requesting money from you" before tapping anything.',
        'Only confirm receipt of payment by checking your actual bank balance or bank passbook, never a screenshot.',
      ],
      whatIfVictim: [
        'Immediately call 1930 and your bank customer care (from the official number on the back of your debit card) to report unauthorized UPI debit.',
        'Lodge a complaint on your UPI app dispute section and note down the UTR / Transaction Reference ID.',
        'File a detailed report at cybercrime.gov.in with chat logs and transaction receipts.',
      ],
      officialContacts: [
        { name: 'National Cyber Helpline', detail: 'Call 1930 immediately to freeze disputed funds', url: 'tel:1930' },
        { name: 'RBI Sachet Portal', detail: 'Verify & report unauthorized financial entities', url: 'https://sachet.rbi.org.in' },
        { name: 'NPCI UPI Dispute Portal', detail: 'UPI safety guidance & grievance escalation', url: 'https://www.npci.org.in' },
      ],
    },
  },
  {
    id: 'news-ai-passkeys-2026',
    title: 'Passkeys & Hardware-Backed Biometrics Replace Traditional Passwords Across Major Apps',
    category: 'AI & Technology Innovations',
    publicationDate: '2026-12-08',
    shortDescription:
      'Major browsers, banking portals, and email providers are rolling out FIDO2 Passkeys so users can log in with device biometrics without typing phishable passwords.',
    source: 'FIDO Alliance & Google Security Blog',
    sourceUrl: 'https://fidoalliance.org/passkeys/',
    imageUrl: createCategoryBannerSvg('AI & Technology Innovations', 'Passkeys & Phishing-Resistant Login'),
    isFeatured: true,
    isLive: false,
    tags: ['passkeys', 'biometrics', 'authentication', 'FIDO2', 'phishing defense'],
    expertAnalysis: {
      kind: 'tech_innovation',
      whatIsTechnology:
        'Passkeys are a modern, passwordless sign-in method built on public-key cryptography. Instead of typing a secret password, you unlock your account using your phone or laptop fingerprint, Face ID, or device PIN.',
      howItWorks:
        'When you create a passkey, your device generates two mathematically linked keys: a private key that never leaves your device, and a public key stored by the website. Even if a fake phishing website looks identical to your bank, your device verifies the real domain name and refuses to sign in on fake sites.',
      benefitsForPeople: [
        'Eliminates the need to remember dozens of complex passwords.',
        'Stops fake phishing websites from stealing your login credentials.',
        'Protects against password-reuse attacks where one leaked site exposes other accounts.',
      ],
      possibleRisks: [
        'Losing access to your only registered device without a synced backup could lock you out temporarily.',
        'Sharing your phone unlock PIN with others could allow them to approve logins on that device.',
      ],
      safeResponsibleUse: [
        'Keep a strong screen lock (fingerprint + unique PIN) on your phone before enabling passkeys.',
        'Register at least one backup recovery method (such as a synced cloud keychain or secondary device).',
        'Never disable two-factor authentication until your backup recovery codes are safely stored offline.',
      ],
    },
  },
  {
    id: 'news-social-account-hijack-2026',
    title: 'Instagram & WhatsApp Hijacking Wave Uses "Vote For My Contest" Verification Codes',
    category: 'Social Media Scams',
    publicationDate: '2026-12-06',
    shortDescription:
      'Attackers hijack one friend\'s social media account and message their contacts asking for a 6-digit SMS code or "ambassador poll" link to steal additional profiles.',
    source: 'Cyber Peace Foundation & Consumer Alerts',
    sourceUrl: 'https://www.cyberpeace.org',
    imageUrl: createCategoryBannerSvg('Social Media Scams', 'Social Account Hijack Defense'),
    isLive: false,
    tags: ['WhatsApp', 'Instagram', 'hijacking', '6-digit code', '2FA'],
    expertAnalysis: {
      kind: 'fraud_or_threat',
      whatHappened:
        'Users received friendly direct messages from known contacts asking them to "send a screenshot of a link" or forward a 6-digit SMS verification code to help them win an online contest or regain access to an account.',
      howItTookPlace:
        'The friend\'s account was already compromised. The attacker triggers a "Forgot Password" or "Link Device" request for YOUR account, causing the platform to send a 6-digit OTP to your phone. When you share that code or link, the attacker takes full control of your account and repeats the trap on your friends.',
      warningSigns: [
        'A friend suddenly asks you to forward an SMS verification code or screenshot a login link.',
        'Urgent DMs promising cash prizes, ambassador roles, or "click to see who viewed your profile."',
        'Unexpected login alerts or "New WhatsApp Web session linked" notifications.',
      ],
      howToProtect: [
        'Enable Two-Step Verification (6-digit PIN) inside WhatsApp Settings -> Account, and an Authenticator App on Instagram.',
        'Never forward any OTP, login link, or QR code to anyone—even a close friend—without calling them directly to verify.',
        'Periodically review "Linked Devices" in WhatsApp and "Where You\'re Logged In" on social apps.',
      ],
      whatIfVictim: [
        'Immediately use "Linked Devices" or "Log out of all sessions" if you still have access, and reset your password.',
        'Warn close friends and family via phone call/SMS so they ignore scam money requests sent from your compromised profile.',
        'Use the official platform account recovery flow (never pay third-party "account recovery hackers" on social media).',
      ],
      officialContacts: [
        { name: 'National Cyber Crime Portal', detail: 'Report social media impersonation & financial loss', url: 'https://cybercrime.gov.in' },
        { name: 'WhatsApp Help Center', detail: 'Official stolen account recovery steps', url: 'https://faq.whatsapp.com' },
        { name: 'National Helpline 1930', detail: 'If friends sent money to the hacker', url: 'tel:1930' },
      ],
    },
  },
  {
    id: 'news-sanchar-saathi-2026',
    title: 'Citizens Can Now Audit Mobile Connections & Report Fraud Calls via Sanchar Saathi Portal',
    category: 'Government Digital Initiatives',
    publicationDate: '2026-12-05',
    shortDescription:
      'Department of Telecommunications highlights TAFCOP & Chakshu tools on Sanchar Saathi allowing citizens to spot unauthorized SIMs registered under their ID and block stolen phones.',
    source: 'Department of Telecommunications (DoT) / PIB India',
    sourceUrl: 'https://sancharsaathi.gov.in',
    imageUrl: createCategoryBannerSvg('Government Digital Initiatives', 'Sanchar Saathi Citizen Tools'),
    isLive: false,
    tags: ['Sanchar Saathi', 'TAFCOP', 'Chakshu', 'SIM security', 'government'],
    expertAnalysis: {
      kind: 'tech_innovation',
      whatIsTechnology:
        'Sanchar Saathi is an official citizen-centric web portal created by the Government of India\'s Department of Telecommunications to help mobile users track SIM cards issued in their name, block lost/stolen phones (CEIR), and report suspected scam calls or SMS (Chakshu).',
      howItWorks:
        'By entering your mobile number and verifying with an OTP on the official .gov.in portal, you can view all active mobile numbers linked to your ID. You can flag numbers you do not recognize for disconnection or submit IMEI details to block a stolen handset across Indian telecom networks.',
      benefitsForPeople: [
        'Prevents identity misuse where scammers obtain SIM cards using someone else\'s Aadhaar documents.',
        'Helps recover or disable lost/stolen smartphones nationwide using IMEI blocking.',
        'Gives everyday citizens a direct channel (Chakshu) to report bank/KYC phishing SMS and fraud callers.',
      ],
      possibleRisks: [
        'Scammers sometimes create fake lookalike websites mimicking government portals to steal OTPs.',
        'Always double-check that the website URL ends strictly with ".gov.in" before entering any phone number.',
      ],
      safeResponsibleUse: [
        'Access the portal only via the official address https://sancharsaathi.gov.in.',
        'Audit mobile numbers linked to your name every 3–6 months and report unknown connections.',
        'Never share your Sanchar Saathi login OTP with anyone claiming to assist you over phone.',
      ],
    },
  },
  {
    id: 'news-certin-browser-patch-2026',
    title: 'CERT-In Issues High-Severity Advisory for Unpatched Desktop & Mobile Browsers',
    category: 'Latest Cybersecurity Updates',
    publicationDate: '2026-12-08',
    shortDescription:
      'Multiple vulnerabilities in Chromium-based browsers and PDF viewers could allow malicious websites to execute unauthorized code if devices are not updated.',
    source: 'CERT-In (Indian Computer Emergency Response Team)',
    sourceUrl: 'https://www.cert-in.org.in',
    imageUrl: createCategoryBannerSvg('Latest Cybersecurity Updates', 'Browser Security Patch Advisory'),
    isLive: false,
    tags: ['CERT-In', 'browser update', 'vulnerability', 'patch', 'zero-day'],
    expertAnalysis: {
      kind: 'fraud_or_threat',
      whatHappened:
        'Cybersecurity agencies published a high-severity advisory warning that outdated versions of popular web browsers contain memory-corruption flaws. Visiting a specially crafted malicious web page could allow attackers to bypass security protections.',
      howItTookPlace:
        'When users click deceptive ads or links in spam emails using an unpatched browser, hidden JavaScript payloads exploit bugs in the browser\'s rendering engine before the user even downloads a file.',
      warningSigns: [
        'Browser displays an "Update" or "Relaunch to update" badge in the top-right corner.',
        'Unexpected browser extensions appearing or search engine changing on its own.',
        'Frequent browser crashes when visiting unfamiliar websites.',
      ],
      howToProtect: [
        'Open Browser Settings -> About and apply pending updates immediately, then restart the browser.',
        'Keep Automatic Updates turned on for Windows, macOS, Android, and iOS.',
        'Remove unused browser extensions and avoid downloading cracked software or unverified APKs.',
      ],
      whatIfVictim: [
        'Disconnect the suspected device from Wi-Fi/mobile data if unusual pop-ups or unauthorized activity occur.',
        'Run a full scan using built-in Windows Defender or a trusted security scanner and change critical banking/email passwords from a clean device.',
        'Review active sessions on your Google, Apple, and banking accounts and sign out unknown devices.',
      ],
      officialContacts: [
        { name: 'CERT-In Advisories', detail: 'View official vulnerability notes & patch guidance', url: 'https://www.cert-in.org.in' },
        { name: 'CISA Known Exploited Catalog', detail: 'Global security patch tracking', url: 'https://www.cisa.gov' },
      ],
    },
  },
  {
    id: 'news-loan-app-privacy-2026',
    title: 'Predatory Instant Loan Apps Harvest Contacts & Gallery Permissions for Harassment',
    category: 'Data Privacy & Security',
    publicationDate: '2026-12-04',
    shortDescription:
      'Privacy researchers caution users against sideloaded APK loan and utility apps that silently upload phonebooks, call logs, and photos during installation.',
    source: 'BleepingComputer & Digital Rights Watch',
    sourceUrl: 'https://www.bleepingcomputer.com',
    imageUrl: createCategoryBannerSvg('Data Privacy & Security', 'App Permission & Data Privacy'),
    isLive: false,
    tags: ['privacy', 'permissions', 'loan apps', 'APK', 'data theft'],
    expertAnalysis: {
      kind: 'fraud_or_threat',
      whatHappened:
        'Unregulated mobile apps promoted via social media ads promised 5-minute instant loans with minimal paperwork, but quietly copied the user\'s entire contact list and photo gallery to remote servers to later blackmail them.',
      howItTookPlace:
        'Users are asked to download an APK outside the official Play Store or click "Allow All" on Contacts, Storage, Location, and Camera permissions—none of which are legitimately needed for basic verification.',
      warningSigns: [
        'App is shared via a WhatsApp/Telegram APK link instead of official Google Play or Apple App Store.',
        'App demands access to your Contacts, Photos, and Call Logs before showing terms.',
        'No verifiable RBI-registered NBFC/Bank partner name listed on the app or website.',
      ],
      howToProtect: [
        'Install apps ONLY from official app stores and check developer reviews and RBI registration.',
        'Deny Contacts, Storage, and Camera permissions unless strictly required for the core feature.',
        'Regularly audit Android/iOS Privacy Dashboard to revoke permissions from unused apps.',
      ],
      whatIfVictim: [
        'Do NOT transfer extortion money; paying blackmailers usually leads to repeated demands.',
        'Revoke all app permissions, uninstall the malicious app, and inform trusted contacts not to engage with threatening messages.',
        'File a complaint at cybercrime.gov.in and RBI Sachet with the app name, APK link, and payment details.',
      ],
      officialContacts: [
        { name: 'National Cyber Helpline', detail: 'Call 1930 or report harassment online', url: 'https://cybercrime.gov.in' },
        { name: 'RBI Sachet', detail: 'Report illegal lending apps', url: 'https://sachet.rbi.org.in' },
      ],
    },
  },
  {
    id: 'news-deepfake-voice-clone-2026',
    title: 'AI Voice Cloning & Real-Time Deepfake Filters Used in Family Emergency & CEO Frauds',
    category: 'AI & Technology Innovations',
    publicationDate: '2026-12-07',
    shortDescription:
      'Modern AI audio models can replicate a person\'s voice from just 10–15 seconds of public social media video, prompting security experts to recommend family "safe words."',
    source: 'The Hacker News & AI Safety Research',
    sourceUrl: 'https://thehackernews.com',
    imageUrl: createCategoryBannerSvg('AI & Technology Innovations', 'Deepfake & AI Voice Defense'),
    isLive: false,
    tags: ['deepfake', 'AI voice', 'scam', 'family safe word', 'verification'],
    expertAnalysis: {
      kind: 'tech_innovation',
      whatIsTechnology:
        'Generative AI voice synthesis and real-time face-swapping models analyze short audio/video clips of a person and reproduce realistic speech or video expressions saying things the real person never said.',
      howItWorks:
        'Public reels, voice notes, or YouTube clips provide enough voice tone data for neural networks to clone speech patterns. Scammers pair cloned audio with spoofed caller IDs or muffled background noise to fake an emergency call from a loved one or workplace manager.',
      benefitsForPeople: [
        'Legitimate uses include assistive speech tools for people who lost their voice, dubbing educational content into regional languages, and accessible audiobooks.',
      ],
      possibleRisks: [
        'Urgent fake emergency calls claiming a relative was in an accident and needs immediate UPI payment.',
        'Fake celebrity investment/crypto endorsement videos circulating on social media feeds.',
      ],
      safeResponsibleUse: [
        'Agree on a private family verification "safe word" that is never posted online.',
        'Hang up and call your relative or colleague back on their saved phone number before sending any money.',
        'Keep social media voice/video posts restricted to trusted friends rather than fully public if concerned about cloning.',
      ],
    },
  },
  {
    id: 'news-apk-wedding-card-2026',
    title: 'Fake "Wedding Invitation" & "Traffic Challan" APK Malware Spreads via WhatsApp Groups',
    category: 'Cyber Frauds & Scams',
    publicationDate: '2026-12-03',
    shortDescription:
      'Cyber attackers send malicious Android files disguised as Wedding_Invite.apk or E-Challan.apk that hijack SMS OTPs once installed.',
    source: 'I4C (Indian Cyber Crime Coordination Centre) & State Cyber Cell Advisories',
    sourceUrl: 'https://i4c.mha.gov.in',
    imageUrl: createCategoryBannerSvg('Cyber Frauds & Scams', 'Malicious APK File Warning'),
    isLive: false,
    tags: ['APK', 'malware', 'wedding invite', 'challan', 'WhatsApp'],
    expertAnalysis: {
      kind: 'fraud_or_threat',
      whatHappened:
        'Users received files named "Wedding_Invitation.apk" or "Traffic_Challan_Notice.apk" in WhatsApp chats. Opening the file installed hidden spyware instead of opening a document.',
      howItTookPlace:
        'Legitimate wedding cards and traffic challans are PDFs or images, never ".apk" files (which are Android app installers). Once installed, the hidden app requests SMS and Accessibility permissions to read banking OTPs silently and forward them to attackers.',
      warningSigns: [
        'File ends with ".apk" even though the sender calls it a PDF card, photo, or challan.',
        'Android displays a warning: "For your security, your phone is not allowed to install unknown apps from this source."',
        'Sender is a hijacked acquaintance\'s WhatsApp account sending files without context.',
      ],
      howToProtect: [
        'Never install ".apk" files received via WhatsApp, SMS, or Telegram.',
        'Keep "Install unknown apps" disabled for messaging apps and browsers in Android settings.',
        'Verify traffic challans only on the official Parivahan portal (echallan.parivahan.gov.in).',
      ],
      whatIfVictim: [
        'Turn on Airplane Mode immediately so the malware cannot forward OTPs or receive remote commands.',
        'Check Settings -> Apps -> Special App Access -> Device Admin / Accessibility Services, revoke suspicious apps, and uninstall them.',
        'Call your bank and 1930 immediately if any money was debited, and reset banking/UPI passwords from a clean device.',
      ],
      officialContacts: [
        { name: 'National Cyber Helpline', detail: 'Call 1930 for financial fraud', url: 'tel:1930' },
        { name: 'Official Parivahan E-Challan', detail: 'Verify traffic fines safely', url: 'https://echallan.parivahan.gov.in' },
      ],
    },
  },
  {
    id: 'news-digilocker-kyc-2026',
    title: 'DigiLocker & Paperless Document Sharing Reduce Physical ID Photocopy Leaks',
    category: 'Government Digital Initiatives',
    publicationDate: '2026-12-02',
    shortDescription:
      'Security experts encourage citizens to use Masked Aadhaar and DigiLocker verified digital documents instead of handing over unmasked paper photocopies.',
    source: 'MeitY & DigiLocker Official Guidance',
    sourceUrl: 'https://www.digilocker.gov.in',
    imageUrl: createCategoryBannerSvg('Government Digital Initiatives', 'DigiLocker & Masked Aadhaar'),
    isLive: false,
    tags: ['DigiLocker', 'Masked Aadhaar', 'KYC', 'identity protection', 'MeitY'],
    expertAnalysis: {
      kind: 'tech_innovation',
      whatIsTechnology:
        'DigiLocker is an official Government of India digital document wallet linked to authentic issuing departments, while Masked Aadhaar hides the first 8 digits of your Aadhaar number on downloaded IDs.',
      howItWorks:
        'Instead of printing paper copies or emailing raw photos of PAN/Aadhaar that can be misused for fake SIMs or loans, DigiLocker shares cryptographically signed document verification directly with authorized organizations.',
      benefitsForPeople: [
        'Reduces identity theft caused by discarded hotel or shop ID photocopies.',
        'Carries legally valid digital driving licenses, marksheets, and RC documents on your phone.',
        'Lets you share Masked Aadhaar where only the last 4 digits are visible.',
      ],
      possibleRisks: [
        'Entering your DigiLocker PIN or Aadhaar OTP on unofficial websites can compromise account access.',
      ],
      safeResponsibleUse: [
        'Download Masked Aadhaar only from official UIDAI portal (myaadhaar.uidai.gov.in) when basic identity proof is needed.',
        'Enable 2-step authentication and never share DigiLocker OTPs over phone calls.',
      ],
    },
  },
  {
    id: 'news-rbi-mule-accounts-2026',
    title: 'Banks Flag "Rent Your Bank Account" & Telegram Task Scams Leading to Account Freezes',
    category: 'Online Banking & UPI Frauds',
    publicationDate: '2026-12-01',
    shortDescription:
      'Students and job seekers are warned against Telegram "part-time rating tasks" and offers to receive commission for letting strangers route funds through their bank account.',
    source: 'Reserve Bank of India (RBI) Awareness Campaign',
    sourceUrl: 'https://www.rbi.org.in',
    imageUrl: createCategoryBannerSvg('Online Banking & UPI Frauds', 'Mule Account & Task Scam Warning'),
    isLive: false,
    tags: ['mule account', 'task scam', 'Telegram', 'bank freeze', 'RBI'],
    expertAnalysis: {
      kind: 'fraud_or_threat',
      whatHappened:
        'College students and job seekers were lured with "earn ₹1,500 daily by liking YouTube videos or reviewing hotels" on Telegram. Initially paid small amounts, victims were later asked to deposit larger "prepaid VIP task" amounts or pass stolen money through their own bank accounts.',
      howItTookPlace:
        'Scammers use stolen money from other victims to pay small initial rewards, building false trust. Once the victim invests larger sums, the scammers vanish—or worse, police freeze the victim\'s bank account because stolen funds were routed through it as a "money mule."',
      warningSigns: [
        'Unsolicited WhatsApp/Telegram messages offering high daily pay for simple likes or reviews.',
        'Requiring you to deposit your own money to "unlock" higher-commission tasks.',
        'Anyone offering commission to receive and forward money using your personal bank account.',
      ],
      howToProtect: [
        'Never accept commission to receive or forward money on behalf of strangers—it is illegal and risks freezing all your accounts.',
        'Legitimate employers never ask candidates to pay deposits to earn salary.',
        'Block and report unsolicited Telegram/WhatsApp task offers.',
      ],
      whatIfVictim: [
        'Stop sending any further deposits immediately, even if told it is needed to "withdraw your trapped earnings."',
        'Preserve Telegram chats, bank statements, and UPI handles, and report promptly via 1930 and cybercrime.gov.in.',
      ],
      officialContacts: [
        { name: 'National Cyber Helpline', detail: 'Call 1930 to report task fraud', url: 'tel:1930' },
        { name: 'RBI Kehta Hai Portal', detail: 'Official RBI financial safety awareness', url: 'https://www.rbi.org.in' },
      ],
    },
  },
  {
    id: 'news-public-wifi-privacy-2026',
    title: 'How Encrypted DNS & HTTPS Protect Everyday Users on Airport & Café Public Wi-Fi',
    category: 'Data Privacy & Security',
    publicationDate: '2026-11-29',
    shortDescription:
      'Security guides break down simple phone settings like Private DNS and HTTPS-Only Mode to stop eavesdropping on shared public networks.',
    source: 'Electronic Frontier Foundation (EFF) Surveillance Self-Defense',
    sourceUrl: 'https://ssd.eff.org',
    imageUrl: createCategoryBannerSvg('Data Privacy & Security', 'Public Wi-Fi & Encrypted DNS'),
    isLive: false,
    tags: ['public Wi-Fi', 'DNS', 'HTTPS', 'encryption', 'travel safety'],
    expertAnalysis: {
      kind: 'tech_innovation',
      whatIsTechnology:
        'HTTPS and Encrypted Private DNS (DNS-over-TLS / DNS-over-HTTPS) encrypt the connection between your device and websites so onlookers on shared Wi-Fi networks cannot read your passwords or alter pages.',
      howItWorks:
        'Normally on open Wi-Fi, unencrypted requests can be intercepted by rogue hotspots ("Evil Twin" Wi-Fi). HTTPS locks the website content in transit, while Private DNS hides which domain names your device looks up.',
      benefitsForPeople: [
        'Protects logins and personal messages while traveling at airports, cafes, or hostels.',
        'Built natively into modern Android, iOS, Chrome, Edge, and Firefox without extra cost.',
      ],
      possibleRisks: [
        'Free shady "VPN" apps from unknown developers can actually log and sell your browsing history instead of protecting it.',
      ],
      safeResponsibleUse: [
        'Avoid logging into netbanking on open public Wi-Fi; switch to mobile 4G/5G hotspot for financial transactions.',
        'Turn on "Always use secure connections (HTTPS-Only)" in your browser settings.',
        'Disable auto-connect to open Wi-Fi networks on your smartphone.',
      ],
    },
  },
  {
    id: 'news-social-fake-giveaway-2026',
    title: 'Fake Brand Giveaway & Phishing "Copyright Violation" Alerts Target Creators on Social Platforms',
    category: 'Social Media Scams',
    publicationDate: '2026-12-05',
    shortDescription:
      'Impersonator accounts message small creators and everyday users with fake "Copyright Infringement" forms or smartphone giveaway links to steal login credentials.',
    source: 'CISA & Social Safety Alliance',
    sourceUrl: 'https://www.cisa.gov/secure-our-world',
    imageUrl: createCategoryBannerSvg('Social Media Scams', 'Fake Copyright & Giveaway Traps'),
    isLive: false,
    tags: ['copyright scam', 'giveaway', 'phishing', 'social media', 'creator safety'],
    expertAnalysis: {
      kind: 'fraud_or_threat',
      whatHappened:
        'Users received official-looking notifications or DMs claiming their account would be deleted in 24 hours for a copyright violation unless they appealed via an external link, or celebrating a fake giveaway prize requiring shipping fees.',
      howItTookPlace:
        'Attackers create handles like "@meta_support_appeal09" and link to lookalike login pages hosted on free domains. Entering your username, password, and 2FA code hands the account directly to the attacker.',
      warningSigns: [
        'Support alerts sent via direct messages or comments instead of the platform\'s official in-app Security Settings.',
        'External links pointing to unfamiliar domains (e.g., ".blogspot", ".netlify", or misspelled brand URLs).',
        'Giveaways demanding a small "courier/customs fee" via UPI to claim a free phone or cash prize.',
      ],
      howToProtect: [
        'Always inspect official account alerts inside your app\'s Settings -> Security / Support Inbox rather than clicking DM links.',
        'Use an Authenticator App (TOTP) or hardware key instead of SMS-only 2FA where supported.',
        'Check the exact website URL in your browser bar before typing any social password.',
      ],
      whatIfVictim: [
        'Use the platform\'s official Hacked Account recovery flow immediately and revoke suspicious third-party app permissions.',
        'Change your email password too if you reused the same password across email and social accounts.',
      ],
      officialContacts: [
        { name: 'National Cyber Crime Portal', detail: 'Report social media fraud & impersonation', url: 'https://cybercrime.gov.in' },
        { name: 'CISA Secure Our World', detail: 'Official phishing & account protection tips', url: 'https://www.cisa.gov/secure-our-world' },
      ],
    },
  },
  {
    id: 'news-sim-swap-2fa-update-2026',
    title: 'Telecom & Banking Security Update: Defending Against SIM Swap & SMS OTP Interception',
    category: 'Latest Cybersecurity Updates',
    publicationDate: '2026-12-04',
    shortDescription:
      'Security advisories urge users to switch critical accounts from SMS-based OTPs to authenticator apps and watch for sudden "No Service" signal drops.',
    source: 'CERT-In & Telecom Security Guidelines',
    sourceUrl: 'https://www.cert-in.org.in/s2cMainServlet?pageid=PUBADVISORIES',
    imageUrl: createCategoryBannerSvg('Latest Cybersecurity Updates', 'SIM Swap & 2FA Hardening'),
    isLive: false,
    tags: ['SIM swap', '2FA', 'authenticator', 'OTP security', 'telecom'],
    expertAnalysis: {
      kind: 'fraud_or_threat',
      whatHappened:
        'Attackers using leaked personal identity details convinced telecom outlets or tricked victims into approving eSIM transfers, hijacking their mobile number to intercept banking and email SMS OTPs.',
      howItTookPlace:
        'Once a victim\'s mobile signal suddenly disappears ("No Service" or "SOS Only"), the attacker\'s duplicate SIM receives all calls and SMS OTPs, enabling password resets on poorly protected accounts.',
      warningSigns: [
        'Your phone suddenly loses mobile network completely while others nearby on the same carrier have full signal.',
        'You receive an unexpected SMS from your telecom operator about a "SIM upgrade" or "eSIM activation" you did not request.',
        'Repeated missed calls from unknown numbers late at night (used to distract victims from noticing network loss).',
      ],
      howToProtect: [
        'Use an Authenticator App (like Google Authenticator or Microsoft Authenticator) or Passkeys for email and key accounts instead of SMS OTP.',
        'Contact your telecom provider immediately if you receive any unsolicited SIM change or eSIM notification.',
        'Set a SIM PIN lock on your phone and keep Aadhaar biometrics locked via mAadhaar when not actively needed.',
      ],
      whatIfVictim: [
        'Call your telecom operator from another phone immediately to block the unauthorized SIM and freeze outgoing transfers.',
        'Contact your bank right away to temporarily freeze netbanking/UPI access and report any unauthorized debits to 1930.',
      ],
      officialContacts: [
        { name: 'National Cyber Helpline', detail: 'Call 1930 for urgent financial fraud', url: 'tel:1930' },
        { name: 'Sanchar Saathi Portal', detail: 'Verify active SIMs & report misuse', url: 'https://sancharsaathi.gov.in' },
        { name: 'CERT-In', detail: 'National cybersecurity incident advisories', url: 'https://www.cert-in.org.in' },
      ],
    },
  },
];
