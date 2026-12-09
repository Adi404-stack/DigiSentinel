import { SimulationBadge, SimulationScenario } from '../types/simulations';

export const SIMULATION_SCENARIOS: SimulationScenario[] = [
  {
    id: 'sim-upi-collect-01',
    title: 'The "Scan QR to Receive ₹4,500" Marketplace Buyer',
    category: 'Fake UPI Payment Requests',
    difficulty: 'Beginner',
    estimatedMinutes: 3,
    maxPoints: 100,
    situationSummary:
      'You listed your old study desk for ₹4,500 on an online marketplace. Within 10 minutes, a buyer named "Rohan" says he is ready to pay immediately without bargaining and sends a UPI collect / QR screen claiming you must approve and enter your PIN to receive the money.',
    mockup: {
      type: 'upi',
      appLabel: 'DemoPay UPI (Fictional Simulation)',
      mode: 'collect_request',
      counterpartyName: 'Rohan Trader Mart (Demo)',
      counterpartyVpa: 'rohan.receive99@demo-upi',
      amountInr: 4500,
      note: 'COLLECT REQUEST: Enter UPI PIN to send ₹4,500 to Rohan Trader Mart',
      actionButtonLabel: 'Pay ₹4,500 & Enter PIN',
      warningBannerText: 'Notice: Approving this screen DEBITS ₹4,500 from your bank account.',
    },
    promptQuestion: 'How should you respond to this UPI collect request?',
    options: [
      {
        id: 'opt-a',
        label: 'Tap "Pay ₹4,500" and enter my UPI PIN because the buyer said that is how merchant payouts work.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — ₹4,500 Debited!',
        outcomeExplanation:
          'Entering your UPI PIN on a collect request or QR code ALWAYS sends money out of your bank account. There is no "PIN to receive" in UPI.',
        riskConsequence: 'You lose ₹4,500 immediately, and the fake buyer blocks your number.',
      },
      {
        id: 'opt-b',
        label: 'Test with ₹1 first by entering my PIN to see if the buyer really sends ₹4,500 back.',
        isSafe: false,
        pointsAwarded: 20,
        outcomeTitle: 'Risky Decision — Social Engineering Trap!',
        outcomeExplanation:
          'Scammers often refund ₹1 or ₹2 first to build false confidence before sending a much larger collect request of ₹4,500 or ₹14,500.',
        riskConsequence: 'Engaging further keeps you exposed to higher-value collect traps.',
      },
      {
        id: 'opt-c',
        label: 'Decline the collect request, block the user, and explain that receiving UPI money never requires a PIN or QR scan.',
        isSafe: true,
        pointsAwarded: 100,
        outcomeTitle: 'Safe Decision — Trap Avoided!',
        outcomeExplanation:
          'You spotted the core UPI rule: receiving money is completely passive and never requires scanning a QR code or typing your UPI PIN.',
      },
      {
        id: 'opt-d',
        label: 'Share my debit card expiry date instead so the buyer can send a bank refund.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — Card Credentials Exposed!',
        outcomeExplanation:
          'Sharing debit card details gives scammers another way to attempt unauthorized card purchases or trick you into sharing an OTP.',
        riskConsequence: 'Card details can be abused for unauthorized transactions.',
      },
    ],
    expertSolution: {
      summary:
        'In UPI, you ONLY enter your PIN when money is leaving your bank account. To receive money, simply share your UPI ID/QR code and wait for the credit SMS from your bank.',
      practicalSteps: [
        'Always read the exact verb on your UPI screen: "Paying to" vs "Money Received".',
        'Decline and block anyone insisting you scan a QR code or approve a collect request to get paid.',
        'Verify payment solely inside your official bank passbook or SMS alert—never trust screenshots.',
      ],
      officialHelp: 'If tricked into paying, call 1930 immediately or report on cybercrime.gov.in.',
    },
    learningPoints: [
      'You NEVER need a UPI PIN or QR scan to receive money.',
      'Collect requests always pull money OUT of the approver’s account.',
      'Real buyers do not rush payments or refuse direct cash/normal UPI transfers.',
      'Always verify incoming funds in your actual bank balance.',
    ],
  },
  {
    id: 'sim-bank-kyc-02',
    title: 'Urgent "Bank Account Blocked Tonight" KYC Update SMS',
    category: 'Fake Bank KYC Messages',
    difficulty: 'Beginner',
    estimatedMinutes: 3,
    maxPoints: 100,
    situationSummary:
      'While busy during lunch, your phone buzzes with an SMS from an ordinary 10-digit mobile number warning that your bank account will be permanently suspended at 9:00 PM unless you click a short link to update your PAN/KYC.',
    mockup: {
      type: 'sms',
      senderId: '+91 90000 48219 (Unverified Mobile)',
      receivedTime: 'Today, 1:18 PM',
      phoneBadge: 'Fictional SMS Preview',
      messageText:
        'URGENT ALERT: Dear Customer, your DemoBank YONO/NetBanking will be BLOCKED today at 9:00 PM due to pending PAN KYC. Update immediately via link to avoid ₹5,000 penalty:',
      embeddedUrl: 'http://demobank-kyc-update99.example.test/verify',
    },
    promptQuestion: 'What is the safest action to take right now?',
    options: [
      {
        id: 'opt-a',
        label: 'Click the link quickly and enter my NetBanking ID, password, and OTP before 9:00 PM.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — Phishing Credentials Stolen!',
        outcomeExplanation:
          'The link leads to a fake website designed to capture your banking password and OTP, allowing attackers to drain your account.',
        riskConsequence: 'Full NetBanking takeover and unauthorized fund transfers.',
      },
      {
        id: 'opt-b',
        label: 'Ignore the link, check the official bank mobile app directly or visit/call my branch using the official helpline on my debit card.',
        isSafe: true,
        pointsAwarded: 100,
        outcomeTitle: 'Safe Decision — Verified Through Official Channels!',
        outcomeExplanation:
          'Banks never send KYC update links from personal 10-digit mobile numbers or random ".example.test" / third-party domains. Checking inside the official app keeps you safe.',
      },
      {
        id: 'opt-c',
        label: 'Call the 10-digit mobile number back and tell them my Aadhaar & date of birth to verify.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — Voice Phishing (Vishing) Risk!',
        outcomeExplanation:
          'Calling back the scammer’s mobile number connects you directly to a fake agent who will ask for OTPs or screen-sharing apps.',
        riskConsequence: 'Identity details and banking OTPs can be socially engineered over the call.',
      },
      {
        id: 'opt-d',
        label: 'Forward the SMS to friends in a group to ask if they got it too before clicking.',
        isSafe: false,
        pointsAwarded: 25,
        outcomeTitle: 'Partially Cautious, But Risky for Others',
        outcomeExplanation:
          'Asking before clicking is better than clicking immediately, but forwarding live phishing links can cause someone else in your group to click them accidentally.',
        riskConsequence: 'Contacts may accidentally tap the malicious link.',
      },
    ],
    expertSolution: {
      summary:
        'Real banks send alerts from registered 6-character sender IDs (like VM-BANKID) and direct you to log in via the official mobile app or branch—never via rushed external links.',
      practicalSteps: [
        'Inspect the sender: personal 10-digit phone numbers are a major red flag for bank alerts.',
        'Inspect the URL: official bank portals do not add words like "-kyc-update99" on strange domains.',
        'Report phishing SMS on the Government Chakshu portal (sancharsaathi.gov.in).',
      ],
      officialHelp: 'Report suspicious KYC SMS at sancharsaathi.gov.in (Chakshu) or cybercrime.gov.in.',
    },
    learningPoints: [
      'Extreme urgency ("blocked tonight at 9 PM") is a classic psychological pressure tactic.',
      'Real banks never ask for passwords, PINs, or OTPs via SMS links.',
      'Always open your bank’s official app yourself instead of tapping SMS links.',
    ],
  },
  {
    id: 'sim-shopping-deal-03',
    title: '85% Off Wireless Earbuds on a Lookalike Shopping Site',
    category: 'Online Shopping Fraud',
    difficulty: 'Beginner',
    estimatedMinutes: 3,
    maxPoints: 100,
    situationSummary:
      'You tap an ad on social media offering flagship ₹14,999 earbuds for just ₹1,499 with a ticking "Offer ends in 02:45" timer. When you reach checkout, Cash on Delivery is disabled and only prepaid UPI is allowed.',
    mockup: {
      type: 'shopping',
      storeName: 'MegaFlash Electronics Outlet (Demo)',
      browserUrl: 'http://megaflash-deals-sale.example.test/checkout',
      isHttps: false,
      productTitle: 'ProSound ANC Flagship Earbuds (Limited Flash Stock)',
      originalPriceInr: 14999,
      salePriceInr: 1499,
      countdownText: 'Flash Sale Ends In: 02m 41s!',
      paymentOptionsText: 'Prepaid UPI QR Only (Cash on Delivery unavailable for flash deals)',
      sellerNote: 'Seller Address: Not Listed • Return Policy: No Returns on Flash Items',
    },
    promptQuestion: 'Should you complete this ₹1,499 purchase?',
    options: [
      {
        id: 'opt-a',
        label: 'Pay ₹1,499 via UPI quickly before the 2-minute timer runs out.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — Fake E-Commerce Trap!',
        outcomeExplanation:
          'This page has classic fake shopping indicators: unrealistic 90% discount, fake countdown pressure, insecure "http://" URL, missing seller address, and forced prepaid UPI.',
        riskConsequence: 'You lose ₹1,499 and either receive nothing or a broken plastic toy.',
      },
      {
        id: 'opt-b',
        label: 'Close the site, check the real brand’s official website or verified marketplace directly, and avoid unverified prepaid-only deals.',
        isSafe: true,
        pointsAwarded: 100,
        outcomeTitle: 'Safe Decision — Fake Store Avoided!',
        outcomeExplanation:
          'You recognized multiple red flags: an insecure HTTP lookalike domain, extreme artificial urgency, missing return policy, and forced prepaid payment.',
      },
      {
        id: 'opt-c',
        label: 'Enter my credit card number instead of UPI so the checkout is faster.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — Card Exposed on Unencrypted HTTP!',
        outcomeExplanation:
          'Submitting card numbers on an unencrypted "http://" website owned by scammers exposes your card information directly.',
        riskConsequence: 'Both lost money and compromised card details.',
      },
    ],
    expertSolution: {
      summary:
        'If an online deal looks unrealistically cheap and pushes a fake countdown timer with prepaid-only payment on an unfamiliar website, close it immediately.',
      practicalSteps: [
        'Check the browser address bar for HTTPS and the exact genuine store spelling.',
        'Look for a real company address, customer support phone, and verified user reviews outside the site.',
        'Prefer Cash on Delivery or trusted, established platforms for unfamiliar sellers.',
      ],
    },
    learningPoints: [
      'Unrealistic 80–90% discounts on new flagship electronics are a major scam signal.',
      'Fake countdown timers create panic so you skip checking the URL.',
      'Never enter payment details on unencrypted "http://" checkout pages.',
    ],
  },
  {
    id: 'sim-otp-reward-04',
    title: 'Caller Claims You Won Credit Card Reward Points Expiring Today',
    category: 'OTP & Password Scams',
    difficulty: 'Beginner',
    estimatedMinutes: 3,
    maxPoints: 100,
    situationSummary:
      'A polite caller claims to be from your bank’s "Reward Redemption Desk" and says ₹3,200 worth of points will expire in 30 minutes unless you read out the 6-digit OTP that just arrived on your phone to "credit the cashback."',
    mockup: {
      type: 'sms',
      senderId: 'AX-DEMOBK',
      receivedTime: 'Just now (While on phone call)',
      phoneBadge: 'Incoming OTP Alert',
      messageText:
        'DemoBank: 482910 is your OTP for online card transaction of INR 24,500 at LUXURY-VOUCHER. DO NOT SHARE THIS OTP WITH ANYONE, including bank staff.',
    },
    promptQuestion: 'The caller asks you to quickly read the 6-digit code "482910" to redeem your ₹3,200 reward. What do you do?',
    options: [
      {
        id: 'opt-a',
        label: 'Read out 482910 since the SMS looks like it came from my real bank.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — ₹24,500 Authorized!',
        outcomeExplanation:
          'Look closely at the SMS body: the OTP is NOT for redeeming points—it is for spending INR 24,500 at LUXURY-VOUCHER! The scammer initiated a purchase using leaked card info and needed your OTP.',
        riskConsequence: '₹24,500 is immediately charged to your card.',
      },
      {
        id: 'opt-b',
        label: 'Refuse to share the OTP, hang up immediately, and contact my bank via the official number to check if my card details were leaked.',
        isSafe: true,
        pointsAwarded: 100,
        outcomeTitle: 'Safe Decision — Transaction Blocked!',
        outcomeExplanation:
          'Reading the full SMS revealed that the OTP was for a ₹24,500 purchase, not a reward credit. Never sharing OTPs stopped the theft cold.',
      },
      {
        id: 'opt-c',
        label: 'Give them the first 3 digits only to test whether they are really from the bank.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — Never Share Partial OTPs!',
        outcomeExplanation:
          'Bank employees never ask for any part of an OTP. Giving half the code weakens guessing and signals to the fraudster to keep pressuring you.',
        riskConsequence: 'Helps scammers narrow down the code and increases manipulation risk.',
      },
    ],
    expertSolution: {
      summary:
        'Always read the ENTIRE OTP message before reacting. No bank staff, reward desk, or courier ever needs your OTP to give you money or cancel a transaction.',
      practicalSteps: [
        'Read the amount and merchant name inside every OTP SMS carefully.',
        'Hang up immediately on anyone asking for an OTP, CVV, or PIN.',
        'If an unexpected purchase OTP arrives, temporarily disable online/international transactions in your banking app and request a card replacement.',
      ],
      officialHelp: 'Report unauthorized attempts to your bank immediately and call 1930 if funds are debited.',
    },
    learningPoints: [
      'OTPs authorize actions (spending money, resetting passwords)—they are never needed to receive rewards.',
      'Always read the full SMS text, especially the merchant and ₹ amount.',
      'Unexpected purchase OTPs mean someone already typed your card number—block or replace the card.',
    ],
  },
  {
    id: 'sim-social-hack-05',
    title: 'Friend’s DM Asks for Your "Contest Vote" 6-Digit SMS Link',
    category: 'Social Media Account Hacking',
    difficulty: 'Intermediate',
    estimatedMinutes: 4,
    maxPoints: 150,
    situationSummary:
      'Your college friend "Meera" messages you on social media saying she is locked out or competing in an ambassador contest and asks you to screenshot a 6-digit login code SMS that just arrived on your phone.',
    mockup: {
      type: 'social',
      platform: 'InstaConnect (Fictional Demo)',
      handle: '@meera.campus.official',
      displayName: 'Meera K.',
      isVerifiedBadge: false,
      accountAgeNote: 'Real friend account — unusually odd phrasing & sudden urgency',
      messageType: 'dm',
      content:
        'Heyy!! Need a huge favor rn 🙏 I’m in the top 5 for the brand ambassador poll and they accidentally sent my verification link/code to your number. Can u pls send a screenshot of the SMS u just got?? Super urgent!!',
      suspiciousLink: 'https://instaconnect-auth-help.example.test/reset?u=you',
    },
    promptQuestion: 'Meera is your real friend! How should you handle this request?',
    options: [
      {
        id: 'opt-a',
        label: 'Send the screenshot right away to help Meera win the contest.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — Account Hijacked!',
        outcomeExplanation:
          'Meera’s account was already hacked! The attacker used Meera’s profile to trigger a "Forgot Password" SMS to YOUR phone. Sending the screenshot hands over your account too.',
        riskConsequence: 'Hacker locks you out, changes your email/password, and scams your contacts.',
      },
      {
        id: 'opt-b',
        label: 'Call Meera directly on her phone number to verify, refuse to share any SMS code or login link, and enable App-based 2FA on my profile.',
        isSafe: true,
        pointsAwarded: 150,
        outcomeTitle: 'Safe Decision — Out-of-Band Verification Worked!',
        outcomeExplanation:
          'Verifying through a separate channel (a real voice call) exposes hijacked friend accounts immediately. Never sharing password-reset links or codes protects both you and your network.',
      },
      {
        id: 'opt-c',
        label: 'Click the link in the DM just to see what contest it is, without typing my password.',
        isSafe: false,
        pointsAwarded: 30,
        outcomeTitle: 'Risky Decision — Password Reset Token Exposure',
        outcomeExplanation:
          'Opening unfamiliar reset links from DMs can leak session tokens or land on credential-harvesting pages.',
        riskConsequence: 'Exposes you to lookalike phishing traps.',
      },
    ],
    expertSolution: {
      summary:
        'When a friend’s account sends an unusual request for codes, links, or urgent money, assume the account may be compromised until you verify by calling them.',
      practicalSteps: [
        'Verify with a direct voice call to the friend’s saved phone number.',
        'Never screenshot or forward SMS verification codes or account recovery links.',
        'Enable Authenticator App 2FA on all social accounts so SMS interception isn’t enough to hijack you.',
      ],
    },
    learningPoints: [
      'A message from a trusted friend’s profile does not guarantee your friend is typing it.',
      'Social media platforms never send one person’s verification code to someone else’s phone.',
      'Always verify unusual requests via a separate channel (voice call).',
    ],
  },
  {
    id: 'sim-job-scam-06',
    title: 'Remote MNC Internship Asking for "Laptop Security Deposit"',
    category: 'Fake Job Offers',
    difficulty: 'Intermediate',
    estimatedMinutes: 4,
    maxPoints: 150,
    situationSummary:
      'After applying to several portals, you get a WhatsApp message from "HR Priya" offering a ₹45,000/month remote analyst role at a well-known tech firm—without a technical interview. She sends an offer letter and asks for a ₹2,800 refundable laptop dispatch & registration fee.',
    mockup: {
      type: 'chat',
      platformName: 'ChatApp (Fictional Demo)',
      senderName: 'HR Priya — GlobalTech Talent (Demo)',
      senderSubtext: 'Business Account • Unverified Gmail: hr.globaltech.careers99@example.test',
      isUnknownContact: true,
      messages: [
        {
          sender: 'them',
          text: 'Congratulations! Your profile is shortlisted for Remote Junior Analyst (₹45,000/month). No extra coding round needed!',
          time: '10:12 AM',
        },
        {
          sender: 'them',
          text: 'Please pay ₹2,800 refundable onboarding & MacBook courier insurance via UPI within 2 hours so HR can release your joining kit.',
          time: '10:13 AM',
          attachmentLabel: 'Official_Offer_Letter_Demo.pdf',
        },
      ],
    },
    promptQuestion: 'What is the smartest response to this job offer?',
    options: [
      {
        id: 'opt-a',
        label: 'Pay ₹2,800 quickly since it is refundable and I don’t want to lose a ₹45,000/month offer.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — Employment Fee Scam!',
        outcomeExplanation:
          'Legitimate employers NEVER ask candidates to pay money for onboarding, laptops, background checks, or registration fees. After paying ₹2,800, scammers invent more fees (GST, training deposit) and disappear.',
        riskConsequence: 'Financial loss plus personal documents (Aadhaar/resume) handed to fraudsters.',
      },
      {
        id: 'opt-b',
        label: 'Refuse any payment, verify open roles only on the company’s official careers website, and notice red flags like the non-corporate Gmail address and skipped interview.',
        isSafe: true,
        pointsAwarded: 150,
        outcomeTitle: 'Safe Decision — Fake Recruitment Spotted!',
        outcomeExplanation:
          'You caught three huge warning signs: upfront fee demand, selection without a real interview, and a free/fake email domain instead of an official corporate domain.',
      },
      {
        id: 'opt-c',
        label: 'Ask them to deduct ₹2,800 from my first salary, and meanwhile send them photos of my Aadhaar and PAN card to hold the seat.',
        isSafe: false,
        pointsAwarded: 20,
        outcomeTitle: 'Unsafe Decision — Identity Theft Risk!',
        outcomeExplanation:
          'Even if you avoid paying money, sending raw Aadhaar/PAN photos to an unverified recruiter lets scammers open mule accounts or SIM cards in your name.',
        riskConsequence: 'Your KYC documents can be misused for identity theft.',
      },
    ],
    expertSolution: {
      summary:
        'Real companies pay you—you never pay them to get hired. Always verify recruiter emails against the company’s official domain and careers page.',
      practicalSteps: [
        'Check the recruiter’s email domain carefully (official companies don’t recruit via "@gmail.com" or random WhatsApp numbers).',
        'Never pay "refundable" registration, training, or laptop courier deposits.',
        'Protect your Aadhaar/PAN/bank details until you verify the offer through the official company HR portal.',
      ],
    },
    learningPoints: [
      'Any job asking for upfront money or security deposits is a scam.',
      'Offers with high salary and zero real interview are bait.',
      'Never send raw Aadhaar/PAN copies to unverified WhatsApp recruiters.',
    ],
  },
  {
    id: 'sim-privacy-app-07',
    title: 'Free PDF Scanner & Reward App Demands Contacts, SMS & Gallery Access',
    category: 'Identity Theft & Data Privacy',
    difficulty: 'Intermediate',
    estimatedMinutes: 4,
    maxPoints: 150,
    situationSummary:
      'You downloaded a random "FastCash PDF & Utility" file link sent in a group chat. During setup, it asks for permission to read all your SMS messages, Contacts, Photos, and Accessibility control.',
    mockup: {
      type: 'chat',
      platformName: 'Android Permission Prompt (Fictional Demo)',
      senderName: 'FastCash-PDF-Pro.apk',
      senderSubtext: 'Sideloaded App • Requested Sensitive Permissions',
      isUnknownContact: true,
      messages: [
        {
          sender: 'them',
          text: 'Permission Request 1/4: Allow FastCash PDF to READ & SEND SMS messages?',
          time: 'Required',
        },
        {
          sender: 'them',
          text: 'Permission Request 2/4: Allow access to ALL Contacts, Call Logs, and Photo Gallery?',
          time: 'Required',
        },
        {
          sender: 'them',
          text: 'Permission Request 3/4: Enable Accessibility Service control over your screen?',
          time: 'Required',
        },
      ],
    },
    promptQuestion: 'Why would a PDF scanner ask for SMS, Contacts, and Accessibility control, and what should you do?',
    options: [
      {
        id: 'opt-a',
        label: 'Tap "Allow All" because modern apps need extra permissions to run smoothly.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — Spyware & OTP Theft!',
        outcomeExplanation:
          'A PDF scanner only needs Storage/Camera for the file you choose. Requesting SMS + Contacts + Accessibility allows the app to steal banking OTPs, read private photos, and control your banking apps remotely.',
        riskConsequence: 'Complete device compromise, OTP hijacking, and contact-list extortion.',
      },
      {
        id: 'opt-b',
        label: 'Cancel installation immediately, delete the APK file, and only install verified tools from official app stores using minimal permissions.',
        isSafe: true,
        pointsAwarded: 150,
        outcomeTitle: 'Safe Decision — Least Privilege Applied!',
        outcomeExplanation:
          'You applied the Principle of Least Privilege: an app should only get permissions directly required for its stated function, and sideloaded APKs from chat groups should never be trusted.',
      },
      {
        id: 'opt-c',
        label: 'Allow Contacts and Photos, and only deny SMS.',
        isSafe: false,
        pointsAwarded: 20,
        outcomeTitle: 'Unsafe Decision — Data Harvesting Still Occurs!',
        outcomeExplanation:
          'Granting Contacts and Photos to a malicious app still lets attackers upload your personal gallery and contact list for blackmail or impersonation.',
        riskConsequence: 'Personal photos and family phone numbers exposed.',
      },
    ],
    expertSolution: {
      summary:
        'Always check whether requested permissions make sense for what the app does. Never install APK files shared in chat groups or allow Accessibility control to untrusted apps.',
      practicalSteps: [
        'Use official Google Play Store / Apple App Store tools from reputable developers.',
        'Deny SMS, Contacts, and Accessibility permissions for simple utility apps.',
        'Audit your phone’s Privacy Dashboard monthly to revoke unused permissions.',
      ],
    },
    learningPoints: [
      'A utility app asking for SMS + Contacts + Accessibility is a major spyware sign.',
      'Principle of Least Privilege: give apps only the exact access they truly need.',
      'Avoid sideloading ".apk" files shared over WhatsApp or Telegram.',
    ],
  },
  {
    id: 'sim-phishing-payroll-08',
    title: 'Spoofed IT Helpdesk Email With Lookalike Domain & "Urgent Payroll Login"',
    category: 'Phishing Emails & Suspicious Links',
    difficulty: 'Intermediate',
    estimatedMinutes: 4,
    maxPoints: 150,
    situationSummary:
      'You receive an email appearing to be from your university/company IT Helpdesk warning that your password expires in 2 hours and your stipend/salary portal access will break unless you log in via the embedded button.',
    mockup: {
      type: 'email',
      fromName: 'Campus IT Security Desk',
      fromEmail: 'it-desk@campus-portal.example.test',
      replyToEmail: 'harvest-inbox@mail-verify99.example.test',
      toEmail: 'alex.chen@campus.edu',
      subject: '[ACTION REQUIRED] Password Expiration & Stipend Hold Notice',
      receivedAt: 'Today, 09:42 AM',
      bodyParagraphs: [
        'Dear Student/Employee,',
        'Your institutional email password is scheduled for automatic deactivation in 120 minutes. Failure to re-validate your session will pause stipend disbursement.',
        'Click the button below to keep your existing password active.',
      ],
      ctaLabel: 'Keep Current Password Active',
      ctaDisplayUrl: 'https://sso.campus.edu/password-keep',
      ctaActualUrl: 'http://sso-campuss-verify.example.test/login',
    },
    promptQuestion: 'Inspect the email headers and link preview carefully. What should you do?',
    options: [
      {
        id: 'opt-a',
        label: 'Click "Keep Current Password Active" because the visible text says sso.campus.edu.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — Spoofed Link Trap!',
        outcomeExplanation:
          'Look at the Actual Destination URL vs Display Text and the Reply-To header: the link actually goes to "sso-campuss-verify.example.test" (misspelled "campuss" with double s) and Reply-To goes to an external domain.',
        riskConsequence: 'Your institutional email and SSO credentials are stolen.',
      },
      {
        id: 'opt-b',
        label: 'Do not click the button; report it as phishing to the real IT Helpdesk and open the campus portal directly via a saved bookmark.',
        isSafe: true,
        pointsAwarded: 150,
        outcomeTitle: 'Safe Decision — Header & Link Forensics Succeeded!',
        outcomeExplanation:
          'You checked behind the button text, caught the typosquatted domain ("campuss") and mismatched Reply-To address, and navigated via a trusted bookmark instead.',
      },
      {
        id: 'opt-c',
        label: 'Reply to the email asking if it is genuine before clicking.',
        isSafe: false,
        pointsAwarded: 30,
        outcomeTitle: 'Risky Decision — Replying Contacts the Attacker!',
        outcomeExplanation:
          'Because the Reply-To address points to "harvest-inbox@mail-verify99.example.test", replying sends your response directly to the attacker, confirming your email is active.',
        riskConsequence: 'Confirms active target to attackers who may follow up with targeted spear-phishing.',
      },
    ],
    expertSolution: {
      summary:
        'Display text in an email can say anything—always hover or long-press links to inspect the real destination domain, and check Sender vs Reply-To addresses.',
      practicalSteps: [
        'Compare the visible link text against the actual destination URL before tapping.',
        'Check for subtle spelling tricks ("campuss", "rnicrosoft", "paypa1").',
        'Always type official portals manually or use bookmarks for login pages.',
      ],
    },
    learningPoints: [
      'Email display text and actual hyperlink destinations can be completely different.',
      'Mismatched "From" and "Reply-To" domains are a classic phishing indicator.',
      'Real IT teams never threaten immediate salary/stipend holds to force password clicks.',
    ],
  },
  {
    id: 'sim-deepfake-video-09',
    title: 'AI Voice & Video Call From "Relative in Medical Emergency"',
    category: 'AI Deepfakes & Fake Media',
    difficulty: 'Advanced',
    estimatedMinutes: 5,
    maxPoints: 200,
    situationSummary:
      'Late at night, you receive a brief, blurry video call from an unknown international/VoIP number. The person looks and sounds remarkably like your uncle saying his phone broke after a car accident and he needs ₹35,000 sent immediately to a hospital attendant’s UPI ID.',
    mockup: {
      type: 'social',
      platform: 'Video Call Alert (Fictional Demo)',
      handle: 'Unknown VoIP (+44 7700 900XXX)',
      displayName: 'Caller Showing Uncle’s Face (Laggy Video)',
      isVerifiedBadge: false,
      accountAgeNote: 'Audio slightly robotic around pauses • Pixelated lip edges • Refuses normal voice call',
      messageType: 'video_alert',
      headline: 'Urgent Hospital Transfer Request — ₹35,000',
      content:
        '"Beta, my phone smashed in a minor accident! The ambulance guy is letting me use his phone for 1 minute. Please transfer ₹35,000 right now to medcare.helper99@demo-upi, don’t tell your aunt yet so she doesn’t panic!"',
    },
    promptQuestion: 'It looked and sounded like your uncle! What is the safest response under pressure?',
    options: [
      {
        id: 'opt-a',
        label: 'Transfer ₹35,000 right away because I saw his face and heard his voice on video.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — AI Deepfake Impersonation!',
        outcomeExplanation:
          'Modern AI models can clone voices and faces from short public social media videos. Notice the clues: unknown number, glitchy video, urgency, third-party UPI ID, and "don’t tell other family members."',
        riskConsequence: '₹35,000 lost to an AI-assisted social engineering scam.',
      },
      {
        id: 'opt-b',
        label: 'Pause, hang up, call my uncle’s saved phone number and my aunt directly, and ask a personal verification question (family safe word) that AI cannot know.',
        isSafe: true,
        pointsAwarded: 200,
        outcomeTitle: 'Safe Decision — Deepfake Defeated by Verification!',
        outcomeExplanation:
          'Calling the real saved number and checking with other family members or a pre-agreed family safe word instantly exposes AI deepfake clones.',
      },
      {
        id: 'opt-c',
        label: 'Send ₹5,000 first as a partial advance and promise the rest tomorrow.',
        isSafe: false,
        pointsAwarded: 15,
        outcomeTitle: 'Unsafe Decision — Partial Transfer Still Rewards Scammers!',
        outcomeExplanation:
          'Even sending a smaller portion causes real financial loss and tells attackers the impersonation worked.',
        riskConsequence: 'Loss of ₹5,000 and repeated pressure calls.',
      },
    ],
    expertSolution: {
      summary:
        'Seeing a face or hearing a familiar voice on an unexpected call is no longer proof on its own. Always pause, call back on the person’s real saved number, and confirm via family or a private safe word.',
      practicalSteps: [
        'Watch for deepfake clues: blurry lip/chin edges, flat lighting, unknown caller ID, and excuses like "my phone broke."',
        'Be suspicious whenever someone tells you "don’t tell anyone else in the family."',
        'Set up a private family "safe word" offline for genuine emergencies.',
      ],
      officialHelp: 'Report impersonation attempts at cybercrime.gov.in or call 1930 if money was transferred.',
    },
    learningPoints: [
      'AI can clone voices and faces from just 10–15 seconds of public reels or videos.',
      'Secrecy ("don’t tell your aunt") + urgency + third-party UPI ID is a classic emergency scam combo.',
      'Always verify emergencies by calling the relative’s real saved contact number.',
    ],
  },
  {
    id: 'sim-customercare-10',
    title: 'Google-Searched Customer Care Tells You to Install "QuickSupport" Screen Share',
    category: 'Fake Customer Care Numbers',
    difficulty: 'Advanced',
    estimatedMinutes: 5,
    maxPoints: 200,
    situationSummary:
      'A ₹1,200 ticket booking failed, and you searched a search engine for the airline’s helpline. The top sponsored phone result answered immediately and told you to install "RemoteHelp QuickSupport" and share the 9-digit screen code so they can process your ₹1,200 refund.',
    mockup: {
      type: 'chat',
      platformName: 'Support Call & App Prompt (Fictional Demo)',
      senderName: 'Fake Helpline Agent (Sponsored Search Result)',
      senderSubtext: 'Number found via ad: 1800-000-DEMO • Asks for Remote Screen Access',
      isUnknownContact: true,
      messages: [
        {
          sender: 'them',
          text: 'Sir, your ₹1,200 refund is stuck on our server. Please download RemoteQuickSupport app and tell me the 9-digit session ID.',
          time: '04:15 PM',
        },
        {
          sender: 'them',
          text: 'Once connected, just open your UPI app and type ₹1 as a verification token so the refund unlocks.',
          time: '04:16 PM',
        },
      ],
    },
    promptQuestion: 'What should you do right now?',
    options: [
      {
        id: 'opt-a',
        label: 'Install the remote support app and share the 9-digit code so they can fix my refund faster.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — Full Screen & Banking Takeover!',
        outcomeExplanation:
          'Screen-sharing apps let the caller watch everything on your phone—including OTPs, bank balances, and PIN screens—or even tap your screen remotely to transfer all your savings.',
        riskConsequence: 'Total bank account drain while watching your screen.',
      },
      {
        id: 'opt-b',
        label: 'Hang up immediately, never install remote screen-sharing apps for customer support, and look up the helpline ONLY inside the official app or website.',
        isSafe: true,
        pointsAwarded: 200,
        outcomeTitle: 'Safe Decision — Screen-Sharing Scam Stopped!',
        outcomeExplanation:
          'Scammers buy ads or edit map listings to place fake numbers at the top of search results. Genuine banks, airlines, and UPI apps NEVER ask customers to install remote screen-sharing software.',
      },
      {
        id: 'opt-c',
        label: 'Install the app but cover my UPI PIN screen with a sticky note.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — Digital Screen Capture Ignores Physical Notes!',
        outcomeExplanation:
          'Remote support software streams your device display directly over the internet; a physical sticky note does nothing, and they still see your OTPs and account numbers.',
        riskConsequence: 'OTPs and session access are captured digitally.',
      },
    ],
    expertSolution: {
      summary:
        'Never trust phone numbers from random search ads or unverified map pins. Always open the official app/website directly to find customer care, and never install remote-control apps for refunds.',
      practicalSteps: [
        'Get helpline numbers ONLY from the official app’s "Help" section, official ".com/.gov.in" website, or the back of your bank card.',
        'Uninstall AnyDesk / TeamViewer / QuickSupport if an unknown caller asked you to install them.',
        'Remember: refunds are automatic to your original payment method—no "₹1 verification" is ever required.',
      ],
      officialHelp: 'Report fake helpline numbers at sancharsaathi.gov.in and financial fraud on 1930.',
    },
    learningPoints: [
      'Scammers plant fake helpline numbers in search ads and edited map listings.',
      'No genuine bank, airline, or e-commerce support asks for screen-sharing apps.',
      'Automatic payment refunds never require sending ₹1 or entering a UPI PIN.',
    ],
  },
  {
    id: 'sim-phishing-invoice-11',
    title: 'Vendor Email With "Updated Bank Details" & Macro Document Attachment',
    category: 'Phishing Emails & Suspicious Links',
    difficulty: 'Advanced',
    estimatedMinutes: 5,
    maxPoints: 200,
    situationSummary:
      'You handle small business/college club vendor payments. An email from what looks like your regular printing supplier asks you to download an attached "Revised_Invoice_December.docm" and wire ₹28,000 to a brand-new bank account because their old account is "under audit."',
    mockup: {
      type: 'email',
      fromName: 'Apex Print Solutions (Lookalike)',
      fromEmail: 'billing@apex-print-solutlons.example.test',
      toEmail: 'accounts@club-demo.edu',
      subject: 'URGENT: Updated Bank Account for Invoice #4082 (₹28,000)',
      receivedAt: 'Today, 11:05 AM',
      bodyParagraphs: [
        'Hi Team,',
        'Please ignore our previous NEFT bank details as that account is undergoing quarterly audit.',
        'Download the attached .docm invoice, click "Enable Content" to view the GST breakdown, and transfer ₹28,000 to the new account today.',
      ],
      attachmentName: 'Revised_Invoice_December.docm (Macro-Enabled Word File)',
    },
    promptQuestion: 'Look closely at the sender domain, file extension, and bank change request. What is the correct response?',
    options: [
      {
        id: 'opt-a',
        label: 'Open the .docm file, click "Enable Content" to see the GST sheet, and transfer ₹28,000.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — BEC Fraud & Macro Malware!',
        outcomeExplanation:
          'You just hit two major attacks at once: ".docm" macro files execute hidden malware when "Enable Content" is clicked, and the domain uses "solutlons" (an L instead of I) to redirect ₹28,000 to a fraudster’s bank account (Business Email Compromise).',
        riskConsequence: 'Device infected with malware AND ₹28,000 wired to scammers.',
      },
      {
        id: 'opt-b',
        label: 'Do NOT open the .docm file or wire money; call the supplier on their previously saved, trusted phone number to confirm any bank detail changes.',
        isSafe: true,
        pointsAwarded: 200,
        outcomeTitle: 'Safe Decision — BEC & Malware Blocked!',
        outcomeExplanation:
          'You spotted the subtle typosquatted domain ("solutlons"), avoided dangerous macro attachments (".docm"), and insisted on out-of-band phone verification before changing payment details.',
      },
      {
        id: 'opt-c',
        label: 'Skip opening the attachment, but go ahead and transfer ₹28,000 to the new account mentioned in the email.',
        isSafe: false,
        pointsAwarded: 25,
        outcomeTitle: 'Unsafe Decision — Invoice Redirection Fraud!',
        outcomeExplanation:
          'Even without opening the malware attachment, wiring money to an unverified new bank account from a spoofed email loses ₹28,000.',
        riskConsequence: '₹28,000 lost to Business Email Compromise.',
      },
    ],
    expertSolution: {
      summary:
        'Always verify bank account changes via a trusted, pre-existing phone number—never by replying to the email—and block macro-enabled attachments (".docm", ".xlsm") from untrusted emails.',
      practicalSteps: [
        'Zoom in on sender domains for homoglyphs like "l" replacing "i" or "rn" replacing "m".',
        'Never click "Enable Content / Enable Macros" on emailed Office attachments.',
        'Require two-person or phone-call verification before updating vendor bank accounts.',
      ],
    },
    learningPoints: [
      'Homoglyph domains ("solutlons" vs "solutions") fool quick glances.',
      '".docm" and ".xlsm" attachments can run dangerous scripts if macros are enabled.',
      'Always verify vendor bank changes via an independent, previously saved phone number.',
    ],
  },
  {
    id: 'sim-upi-fake-receipt-12',
    title: 'Customer Shows Edited "₹2,400 Paid" Screenshot at Busy Counter',
    category: 'Fake UPI Payment Requests',
    difficulty: 'Intermediate',
    estimatedMinutes: 4,
    maxPoints: 150,
    situationSummary:
      'During rush hour at your family shop, a customer picks up items worth ₹2,400, turns his phone screen toward you showing a green "Paid ₹2,400" receipt, and says he is rushing to catch a train—even though your shop soundbox didn’t announce anything.',
    mockup: {
      type: 'upi',
      appLabel: 'Shop Counter Verification (Fictional Demo)',
      mode: 'fake_receipt',
      counterpartyName: 'Walk-in Customer (Demo)',
      counterpartyVpa: 'customer.fast@demo-upi',
      amountInr: 2400,
      note: 'Customer Screenshot Shows: "PAID ₹2,400" • UTR: 429108 (6 digits) • Shop Soundbox: SILENT • Your Bank App: NO NEW CREDIT',
      actionButtonLabel: 'Compare With Your Merchant App',
      warningBannerText: 'Warning: Real UPI UTR numbers are 12 digits, and genuine credits appear in YOUR app.',
    },
    promptQuestion: 'The customer is hurrying you because of his train. How should you verify the payment?',
    options: [
      {
        id: 'opt-a',
        label: 'Let him leave with the goods since the green checkmark on his phone looks convincing.',
        isSafe: false,
        pointsAwarded: 0,
        outcomeTitle: 'Unsafe Decision — Fake Receipt Spoof App!',
        outcomeExplanation:
          'Fake UPI receipt generator apps create realistic green checkmarks, sounds, and fake 6-digit UTR numbers without transferring a single rupee.',
        riskConsequence: 'Shop loses ₹2,400 in merchandise.',
      },
      {
        id: 'opt-b',
        label: 'Politely wait 15 seconds and check MY own Merchant App / Bank Passbook / SMS before handing over the items.',
        isSafe: true,
        pointsAwarded: 150,
        outcomeTitle: 'Safe Decision — Inward Ledger Verified!',
        outcomeExplanation:
          'Only your own bank account, merchant settlement app, or official bank SMS proves a payment actually arrived. Fake customer screenshots are trivial to forge.',
      },
      {
        id: 'opt-c',
        label: 'Ask him to open WhatsApp and forward the screenshot to my phone as proof.',
        isSafe: false,
        pointsAwarded: 10,
        outcomeTitle: 'Unsafe Decision — Forwarding a Fake Image Doesn’t Make It Real!',
        outcomeExplanation:
          'A fake screenshot forwarded on WhatsApp is still fake and provides no protection when the customer leaves.',
        riskConsequence: 'Loss of ₹2,400 despite having an image.',
      },
    ],
    expertSolution: {
      summary:
        'Never rely on the sender’s phone screen or screenshot. Always confirm incoming money inside YOUR own bank app, merchant app, or official bank credit SMS.',
      practicalSteps: [
        'Use a merchant UPI QR with an official audio soundbox or live merchant dashboard.',
        'Check for a real 12-digit UTR number and matching credit entry in your own transaction history.',
        'Never let artificial rush ("I will miss my train!") force you to skip checking your balance.',
      ],
    },
    learningPoints: [
      'Fake UPI screenshot apps mimic green checkmarks and payment tones easily.',
      'Real UPI UTR reference numbers are 12 digits long.',
      'Only your own bank/merchant ledger is authoritative proof of payment.',
    ],
  },
];

export const INITIAL_SIMULATION_BADGES: SimulationBadge[] = [
  {
    id: 'sim_badge_first_step',
    title: 'First Responder',
    description: 'Complete your first interactive Real-Life Digital Simulation scenario.',
    icon: 'ShieldCheck',
    xpBonus: 50,
  },
  {
    id: 'sim_badge_upi_guardian',
    title: 'UPI Guardian',
    description: 'Make safe decisions in Fake UPI Payment Request simulations.',
    icon: 'Wallet',
    xpBonus: 100,
  },
  {
    id: 'sim_badge_phish_spotter',
    title: 'Phish Spotter',
    description: 'Detect suspicious links, spoofed senders, or fake KYC traps accurately.',
    icon: 'MailWarning',
    xpBonus: 100,
  },
  {
    id: 'sim_badge_deepfake_defender',
    title: 'Deepfake & Scam Defender',
    description: 'Pass an Advanced-level simulation (Deepfake, BEC, or Fake Support).',
    icon: 'Eye',
    xpBonus: 150,
  },
  {
    id: 'sim_badge_daily_habit',
    title: 'Daily Sentinel',
    description: 'Complete at least one Daily Simulation Challenge.',
    icon: 'Flame',
    xpBonus: 75,
  },
  {
    id: 'sim_badge_all_rounder',
    title: 'Resilient Citizen',
    description: 'Safely complete 6 or more distinct real-life scenarios.',
    icon: 'Award',
    xpBonus: 200,
  },
];
