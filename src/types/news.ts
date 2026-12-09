export type NewsCategory =
  | 'Cyber Frauds & Scams'
  | 'Online Banking & UPI Frauds'
  | 'Social Media Scams'
  | 'Data Privacy & Security'
  | 'AI & Technology Innovations'
  | 'Government Digital Initiatives'
  | 'Latest Cybersecurity Updates';

export const NEWS_CATEGORIES: NewsCategory[] = [
  'Cyber Frauds & Scams',
  'Online Banking & UPI Frauds',
  'Social Media Scams',
  'Data Privacy & Security',
  'AI & Technology Innovations',
  'Government Digital Initiatives',
  'Latest Cybersecurity Updates',
];

export type NewsAnalysisKind = 'fraud_or_threat' | 'tech_innovation';

export interface FraudExpertAnalysis {
  kind: 'fraud_or_threat';
  whatHappened: string;
  howItTookPlace: string;
  warningSigns: string[];
  howToProtect: string[];
  whatIfVictim: string[];
  officialContacts: {
    name: string;
    detail: string;
    url?: string;
  }[];
}

export interface TechExpertAnalysis {
  kind: 'tech_innovation';
  whatIsTechnology: string;
  howItWorks: string;
  benefitsForPeople: string[];
  possibleRisks: string[];
  safeResponsibleUse: string[];
}

export type ExpertAnalysis = FraudExpertAnalysis | TechExpertAnalysis;

export interface NewsArticle {
  id: string;
  title: string;
  category: NewsCategory;
  publicationDate: string; // ISO date string YYYY-MM-DD or full ISO
  shortDescription: string;
  source: string;
  sourceUrl: string;
  imageUrl?: string;
  isFeatured?: boolean;
  isLive?: boolean; // true only when fetched from a live external feed
  tags: string[];
  expertAnalysis: ExpertAnalysis;
}

export interface NewsNotification {
  id: string;
  articleId: string;
  title: string;
  category: NewsCategory;
  message: string;
  createdAt: string;
  isRead: boolean;
  priority: 'high' | 'normal';
}

export type NotificationFrequency = 'instant' | 'daily_digest' | 'weekly_summary';

export interface NotificationPreferences {
  enabled: boolean;
  frequency: NotificationFrequency;
  browserAlertsEnabled: boolean;
  subscribedCategories: NewsCategory[];
}
