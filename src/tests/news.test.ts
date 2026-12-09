import { describe, it, expect, vi, afterEach } from 'vitest';
import { CURATED_NEWS_ARTICLES } from '../data/newsData';
import { NEWS_CATEGORIES } from '../types/news';
import {
  NewsService,
  classifyArticleCategory,
  createNotificationsForArticles,
  deduplicateArticles,
  filterNewsArticles,
} from '../services/newsService';

describe('Daily Digital News & Awareness Hub', () => {
  afterEach(() => {
    vi.restoreAllMocks();
  });

  it('covers all 7 required news categories with properly dated curated articles', () => {
    const presentCategories = new Set(CURATED_NEWS_ARTICLES.map((a) => a.category));
    for (const category of NEWS_CATEGORIES) {
      expect(presentCategories.has(category)).toBe(true);
    }

    for (const article of CURATED_NEWS_ARTICLES) {
      expect(article.title.length).toBeGreaterThan(10);
      expect(article.publicationDate).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(article.sourceUrl).toMatch(/^https?:\/\//);
      expect(article.isLive).toBe(false);
    }
  });

  it('provides complete Expert Analysis & Safety Guides for both fraud and technology articles', () => {
    for (const article of CURATED_NEWS_ARTICLES) {
      const ea = article.expertAnalysis;
      if (ea.kind === 'fraud_or_threat') {
        expect(ea.whatHappened.length).toBeGreaterThan(20);
        expect(ea.howItTookPlace.length).toBeGreaterThan(20);
        expect(ea.warningSigns.length).toBeGreaterThanOrEqual(2);
        expect(ea.howToProtect.length).toBeGreaterThanOrEqual(2);
        expect(ea.whatIfVictim.length).toBeGreaterThanOrEqual(2);
        expect(ea.officialContacts.length).toBeGreaterThanOrEqual(1);
      } else {
        expect(ea.whatIsTechnology.length).toBeGreaterThan(20);
        expect(ea.howItWorks.length).toBeGreaterThan(20);
        expect(ea.benefitsForPeople.length).toBeGreaterThanOrEqual(1);
        expect(ea.possibleRisks.length).toBeGreaterThanOrEqual(1);
        expect(ea.safeResponsibleUse.length).toBeGreaterThanOrEqual(2);
      }
    }
  });

  it('deduplicates articles by title and URL and sorts newest first', () => {
    const sample = [
      { ...CURATED_NEWS_ARTICLES[1] },
      { ...CURATED_NEWS_ARTICLES[0] },
      { ...CURATED_NEWS_ARTICLES[0], id: 'duplicate-id' },
    ];
    const result = deduplicateArticles(sample);
    expect(result.length).toBe(2);
    expect(
      new Date(result[0].publicationDate).getTime() >=
        new Date(result[1].publicationDate).getTime()
    ).toBe(true);
  });

  it('filters articles accurately by category and search query', () => {
    const upiOnly = filterNewsArticles(
      CURATED_NEWS_ARTICLES,
      'Online Banking & UPI Frauds',
      ''
    );
    expect(upiOnly.length).toBeGreaterThanOrEqual(1);
    expect(upiOnly.every((a) => a.category === 'Online Banking & UPI Frauds')).toBe(true);

    const passkeySearch = filterNewsArticles(CURATED_NEWS_ARTICLES, 'All', 'passkey');
    expect(passkeySearch.some((a) => a.id === 'news-ai-passkeys-2026')).toBe(true);
  });

  it('respects notification preferences when generating alerts', () => {
    const disabledPrefs = {
      ...NewsService.getDefaultNotificationPreferences(),
      enabled: false,
    };
    expect(createNotificationsForArticles(CURATED_NEWS_ARTICLES, disabledPrefs, []).length).toBe(
      0
    );

    const filteredPrefs = {
      ...NewsService.getDefaultNotificationPreferences(),
      subscribedCategories: ['Online Banking & UPI Frauds' as const],
    };
    const alerts = createNotificationsForArticles(CURATED_NEWS_ARTICLES, filteredPrefs, []);
    expect(alerts.length).toBeGreaterThanOrEqual(1);
    expect(alerts.every((n) => n.category === 'Online Banking & UPI Frauds')).toBe(true);
  });

  it('falls back cleanly to dated curated briefings when live news fetch fails', async () => {
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('Network offline')));
    const feed = await NewsService.fetchDailyNews(100);
    expect(feed.status).toBe('fallback');
    expect(feed.liveCount).toBe(0);
    expect(feed.articles.length).toBe(CURATED_NEWS_ARTICLES.length);
    expect(feed.articles.every((a) => a.isLive === false)).toBe(true);
  });

  it('classifies live headline text into appropriate digital awareness categories', () => {
    expect(
      classifyArticleCategory('New UPI QR scam targets online bank customers', 'Latest Cybersecurity Updates')
    ).toBe('Online Banking & UPI Frauds');
    expect(
      classifyArticleCategory('Passkeys and AI biometrics replace passwords', 'Latest Cybersecurity Updates')
    ).toBe('AI & Technology Innovations');
  });
});
