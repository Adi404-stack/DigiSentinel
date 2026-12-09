import {
  ExpertAnalysis,
  NewsArticle,
  NewsCategory,
  NewsNotification,
  NotificationPreferences,
  NEWS_CATEGORIES,
} from '../types/news';
import { CURATED_NEWS_ARTICLES, createCategoryBannerSvg } from '../data/newsData';

export interface NewsFeedResult {
  articles: NewsArticle[];
  status: 'live' | 'fallback';
  lastUpdated: string;
  liveCount: number;
  statusMessage: string;
}

interface Rss2JsonItem {
  title?: string;
  pubDate?: string;
  link?: string;
  guid?: string;
  author?: string;
  thumbnail?: string;
  description?: string;
  categories?: string[];
}

interface Rss2JsonResponse {
  status?: string;
  feed?: {
    title?: string;
    link?: string;
  };
  items?: Rss2JsonItem[];
}

const RSS_SOURCES: { name: string; rssUrl: string; defaultCategory: NewsCategory }[] = [
  {
    name: 'The Hacker News',
    rssUrl: 'https://feeds.feedburner.com/TheHackersNews',
    defaultCategory: 'Latest Cybersecurity Updates',
  },
  {
    name: 'BleepingComputer',
    rssUrl: 'https://www.bleepingcomputer.com/feed/',
    defaultCategory: 'Cyber Frauds & Scams',
  },
];

function stripHtml(raw: string): string {
  return raw
    .replace(/<[^>]*>/g, ' ')
    .replace(/&nbsp;/g, ' ')
    .replace(/&amp;/g, '&')
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

export function classifyArticleCategory(text: string, fallback: NewsCategory): NewsCategory {
  const lower = text.toLowerCase();
  if (/(upi|banking|bank|payment|credit card|debit|rbi|npci|wallet|crypto scam)/.test(lower)) {
    return 'Online Banking & UPI Frauds';
  }
  if (/(whatsapp|instagram|facebook|telegram|social media|influencer|tiktok|x\.com)/.test(lower)) {
    return 'Social Media Scams';
  }
  if (/(government|cert-in|cisa|uidai|aadhaar|ministry|sanchar|portal|regulation|policy)/.test(lower)) {
    return 'Government Digital Initiatives';
  }
  if (/(privacy|data leak|breach|tracking|permission|surveillance|encryption|gdpr)/.test(lower)) {
    return 'Data Privacy & Security';
  }
  if (/(scam|phishing|fraud|impersonat|deepfake|extortion|ransomware|smishing)/.test(lower)) {
    return 'Cyber Frauds & Scams';
  }
  if (/(ai |artificial intelligence|passkey|quantum|llm|model|innovation|biometric)/.test(lower)) {
    return 'AI & Technology Innovations';
  }
  return fallback;
}

export function buildBeginnerExpertAnalysis(
  title: string,
  description: string,
  category: NewsCategory,
  source: string
): ExpertAnalysis {
  const isTechBrief =
    category === 'AI & Technology Innovations' || category === 'Government Digital Initiatives';

  if (isTechBrief) {
    return {
      kind: 'tech_innovation',
      whatIsTechnology: `${title}. According to ${source}, this development highlights how modern digital tools and safeguards are evolving for everyday users.`,
      howItWorks:
        description ||
        'This technology introduces updated digital verification, automation, or platform controls designed to streamline online services and strengthen protection.',
      benefitsForPeople: [
        'Helps everyday users complete digital tasks with stronger built-in safety or convenience.',
        'Reduces reliance on error-prone manual steps when configured through official channels.',
      ],
      possibleRisks: [
        'Scammers often impersonate new technologies or government portals using lookalike websites.',
        'Misunderstanding privacy or recovery settings can expose personal information.',
      ],
      safeResponsibleUse: [
        'Verify updates only through official apps, verified .gov.in/.org domains, or trusted developer blogs.',
        'Enable two-factor authentication (2FA) and review privacy permissions before adopting any new tool.',
      ],
    };
  }

  return {
    kind: 'fraud_or_threat',
    whatHappened: `${title}. ${description ? description : `Reported by ${source} as an active digital safety development.`}`,
    howItTookPlace:
      'Threat actors typically combine urgency, deceptive links, unpatched software, or spoofed identities to trick users into sharing sensitive codes, credentials, or installing untrusted files.',
    warningSigns: [
      'Unexpected messages creating extreme urgency, fear, or promising unrealistic rewards.',
      'Links to unfamiliar domains, shortened URLs, or requests to install ".apk" / unknown files.',
      'Requests for OTPs, UPI PINs, passwords, or remote screen-sharing access.',
    ],
    howToProtect: [
      'Keep your phone, computer, and web browsers updated with the latest security patches.',
      'Never click unverified links or enter banking/login details on sites opened from SMS or DMs.',
      'Use unique passwords and app-based Two-Factor Authentication (2FA) across email and financial accounts.',
    ],
    whatIfVictim: [
      'Disconnect compromised devices or freeze affected banking/UPI accounts immediately via official bank support.',
      'Change passwords from a clean, trusted device and preserve screenshots of messages, URLs, and transaction IDs.',
      'Report financial cyber fraud within the first hour via helpline 1930 or cybercrime.gov.in.',
    ],
    officialContacts: [
      { name: 'National Cyber Helpline (India)', detail: 'Call 1930 (24x7 Financial Cyber Fraud)', url: 'tel:1930' },
      { name: 'National Cyber Crime Portal', detail: 'Report online incidents at cybercrime.gov.in', url: 'https://cybercrime.gov.in' },
      { name: 'CERT-In', detail: 'Official Indian Computer Emergency Response Team', url: 'https://www.cert-in.org.in' },
    ],
  };
}

export function deduplicateArticles(articles: NewsArticle[]): NewsArticle[] {
  const seenTitles = new Set<string>();
  const seenUrls = new Set<string>();
  const unique: NewsArticle[] = [];

  for (const article of articles) {
    const normTitle = article.title.toLowerCase().replace(/[^a-z0-9]+/g, ' ').trim();
    const normUrl = article.sourceUrl.toLowerCase().replace(/\/+$/, '');
    if (!normTitle || !normUrl) continue;
    if (seenTitles.has(normTitle) || seenUrls.has(normUrl)) continue;
    seenTitles.add(normTitle);
    seenUrls.add(normUrl);
    unique.push(article);
  }

  return unique.sort(
    (a, b) => new Date(b.publicationDate).getTime() - new Date(a.publicationDate).getTime()
  );
}

export function filterNewsArticles(
  articles: NewsArticle[],
  selectedCategory: NewsCategory | 'All',
  searchQuery: string
): NewsArticle[] {
  const query = searchQuery.trim().toLowerCase();
  return articles.filter((article) => {
    const matchesCat = selectedCategory === 'All' || article.category === selectedCategory;
    if (!matchesCat) return false;
    if (!query) return true;
    return (
      article.title.toLowerCase().includes(query) ||
      article.shortDescription.toLowerCase().includes(query) ||
      article.source.toLowerCase().includes(query) ||
      article.category.toLowerCase().includes(query) ||
      article.tags.some((t) => t.toLowerCase().includes(query))
    );
  });
}

function isValidHttpsUrl(url: string): boolean {
  try {
    const parsed = new URL(url);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}

export function createNotificationsForArticles(
  articles: NewsArticle[],
  prefs: NotificationPreferences,
  existingNotifications: NewsNotification[]
): NewsNotification[] {
  if (!prefs.enabled) return existingNotifications;

  const existingArticleIds = new Set(existingNotifications.map((n) => n.articleId));
  const subscribedSet = new Set(prefs.subscribedCategories);

  const candidates = articles.filter(
    (a) =>
      !existingArticleIds.has(a.id) &&
      (subscribedSet.size === 0 || subscribedSet.has(a.category)) &&
      (a.isFeatured || a.isLive || prefs.frequency === 'instant')
  );

  const newAlerts: NewsNotification[] = candidates.slice(0, 4).map((article) => ({
    id: `notif_${article.id}`,
    articleId: article.id,
    title: article.title,
    category: article.category,
    message: `${article.category} • ${article.source}`,
    createdAt: article.publicationDate,
    isRead: false,
    priority: article.isFeatured ? 'high' : 'normal',
  }));

  return [...newAlerts, ...existingNotifications].slice(0, 20);
}

export class NewsService {
  /**
   * Attempts to fetch live cybersecurity & digital safety headlines from verified RSS feeds
   * via CORS-safe rss2json conversion, with strict validation, deduplication, and transparent
   * fallback to properly dated curated reference articles if live fetch is unavailable.
   */
  public static async fetchDailyNews(timeoutMs = 4500): Promise<NewsFeedResult> {
    const liveArticles: NewsArticle[] = [];
    const nowIso = new Date().toISOString();
    const cutoffMs = Date.now() - 45 * 24 * 60 * 60 * 1000;

    try {
      const fetchPromises = RSS_SOURCES.map(async (src) => {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), timeoutMs);
        try {
          const endpoint = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(src.rssUrl)}`;
          const res = await fetch(endpoint, { signal: controller.signal });
          if (!res.ok) return [];
          const json: Rss2JsonResponse = await res.json();
          if (json.status !== 'ok' || !Array.isArray(json.items)) return [];

          const parsed: NewsArticle[] = [];
          for (const item of json.items.slice(0, 5)) {
            const title = stripHtml(item.title || '');
            const link = (item.link || '').trim();
            if (!title || !isValidHttpsUrl(link)) continue;

            const parsedDate = item.pubDate ? new Date(item.pubDate) : new Date();
            if (Number.isNaN(parsedDate.getTime()) || parsedDate.getTime() < cutoffMs) continue;

            const cleanDesc = stripHtml(item.description || '').slice(0, 220);
            const category = classifyArticleCategory(`${title} ${cleanDesc}`, src.defaultCategory);
            const validImg =
              item.thumbnail && isValidHttpsUrl(item.thumbnail)
                ? item.thumbnail
                : createCategoryBannerSvg(category, title.slice(0, 34));

            parsed.push({
              id: `live_${btoa(link).replace(/[^a-zA-Z0-9]/g, '').slice(0, 16)}`,
              title,
              category,
              publicationDate: parsedDate.toISOString().split('T')[0],
              shortDescription: cleanDesc || `Latest update reported by ${src.name}.`,
              source: src.name,
              sourceUrl: link,
              imageUrl: validImg,
              isFeatured: parsed.length === 0,
              isLive: true,
              tags: (item.categories || []).slice(0, 4).map((c) => stripHtml(c)),
              expertAnalysis: buildBeginnerExpertAnalysis(title, cleanDesc, category, src.name),
            });
          }
          return parsed;
        } finally {
          clearTimeout(timer);
        }
      });

      const results = await Promise.allSettled(fetchPromises);
      for (const r of results) {
        if (r.status === 'fulfilled') {
          liveArticles.push(...r.value);
        }
      }
    } catch {
      // Network unavailable or blocked; fallback handled cleanly below
    }

    if (liveArticles.length > 0) {
      const merged = deduplicateArticles([...liveArticles, ...CURATED_NEWS_ARTICLES]);
      return {
        articles: merged,
        status: 'live',
        lastUpdated: nowIso,
        liveCount: liveArticles.length,
        statusMessage: `Live feed active: ${liveArticles.length} verified articles fetched alongside curated citizen safety briefings.`,
      };
    }

    const curatedSorted = deduplicateArticles(CURATED_NEWS_ARTICLES);
    return {
      articles: curatedSorted,
      status: 'fallback',
      lastUpdated: nowIso,
      liveCount: 0,
      statusMessage:
        'Live news feed is currently unreachable or offline. Displaying curated, properly dated safety & technology briefings instead of pretending sample items are live.',
    };
  }

  public static getDefaultNotificationPreferences(): NotificationPreferences {
    return {
      enabled: true,
      frequency: 'instant',
      browserAlertsEnabled: false,
      subscribedCategories: [...NEWS_CATEGORIES],
    };
  }
}
