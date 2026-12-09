export type SimulationCategory =
  | 'Fake UPI Payment Requests'
  | 'Phishing Emails & Suspicious Links'
  | 'Fake Bank KYC Messages'
  | 'Social Media Account Hacking'
  | 'Online Shopping Fraud'
  | 'Fake Job Offers'
  | 'OTP & Password Scams'
  | 'AI Deepfakes & Fake Media'
  | 'Identity Theft & Data Privacy'
  | 'Fake Customer Care Numbers';

export const SIMULATION_CATEGORIES: SimulationCategory[] = [
  'Fake UPI Payment Requests',
  'Phishing Emails & Suspicious Links',
  'Fake Bank KYC Messages',
  'Social Media Account Hacking',
  'Online Shopping Fraud',
  'Fake Job Offers',
  'OTP & Password Scams',
  'AI Deepfakes & Fake Media',
  'Identity Theft & Data Privacy',
  'Fake Customer Care Numbers',
];

export type SimulationDifficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export type MockupType =
  | 'chat'
  | 'sms'
  | 'email'
  | 'upi'
  | 'social'
  | 'shopping';

export interface ChatMockupData {
  type: 'chat';
  platformName: string; // e.g. "WhatsApp-style Chat (Fictional Demo)"
  senderName: string;
  senderSubtext: string;
  isUnknownContact: boolean;
  messages: {
    sender: 'them' | 'you';
    text: string;
    time: string;
    suspiciousLink?: string;
    attachmentLabel?: string;
  }[];
}

export interface SmsMockupData {
  type: 'sms';
  senderId: string;
  receivedTime: string;
  messageText: string;
  embeddedUrl?: string;
  phoneBadge?: string;
}

export interface EmailMockupData {
  type: 'email';
  fromName: string;
  fromEmail: string;
  replyToEmail?: string;
  toEmail: string;
  subject: string;
  receivedAt: string;
  bodyParagraphs: string[];
  ctaLabel?: string;
  ctaDisplayUrl?: string;
  ctaActualUrl?: string;
  attachmentName?: string;
}

export interface UpiMockupData {
  type: 'upi';
  appLabel: string;
  mode: 'collect_request' | 'qr_pay' | 'fake_receipt';
  counterpartyName: string;
  counterpartyVpa: string;
  amountInr: number;
  note: string;
  actionButtonLabel: string;
  warningBannerText?: string;
}

export interface SocialMockupData {
  type: 'social';
  platform: string;
  handle: string;
  displayName: string;
  isVerifiedBadge: boolean;
  accountAgeNote: string;
  messageType: 'dm' | 'video_alert' | 'post';
  headline?: string;
  content: string;
  suspiciousLink?: string;
  mediaCaption?: string;
}

export interface ShoppingMockupData {
  type: 'shopping';
  storeName: string;
  browserUrl: string;
  isHttps: boolean;
  productTitle: string;
  originalPriceInr: number;
  salePriceInr: number;
  countdownText: string;
  paymentOptionsText: string;
  sellerNote: string;
}

export type MockupPayload =
  | ChatMockupData
  | SmsMockupData
  | EmailMockupData
  | UpiMockupData
  | SocialMockupData
  | ShoppingMockupData;

export interface SimulationOption {
  id: string;
  label: string;
  isSafe: boolean;
  pointsAwarded: number;
  outcomeTitle: string;
  outcomeExplanation: string;
  riskConsequence?: string;
}

export interface SimulationScenario {
  id: string;
  title: string;
  category: SimulationCategory;
  difficulty: SimulationDifficulty;
  estimatedMinutes: number;
  maxPoints: number;
  situationSummary: string;
  mockup: MockupPayload;
  promptQuestion: string;
  options: SimulationOption[];
  expertSolution: {
    summary: string;
    practicalSteps: string[];
    officialHelp?: string;
  };
  learningPoints: string[];
}

export interface SimulationAttempt {
  scenarioId: string;
  category: SimulationCategory;
  difficulty: SimulationDifficulty;
  selectedOptionId: string;
  isSafe: boolean;
  pointsEarned: number;
  maxPoints: number;
  isDailyChallenge: boolean;
  completedAt: string; // ISO timestamp
}

export interface SimulationBadge {
  id: string;
  title: string;
  description: string;
  icon: string;
  xpBonus: number;
  unlockedAt?: string;
}

export interface WeeklyDaySummary {
  dateKey: string; // YYYY-MM-DD
  dayLabel: string; // Mon, Tue, etc.
  scenariosCompleted: number;
  safeDecisions: number;
  pointsEarned: number;
}
