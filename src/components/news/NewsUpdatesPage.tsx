import React, { useEffect, useMemo, useState } from 'react';
import {
  Newspaper,
  Search,
  Bell,
  BellOff,
  ExternalLink,
  RefreshCw,
  ShieldCheck,
  Sparkles,
  Calendar,
  AlertCircle,
  CheckCircle2,
  X,
  SlidersHorizontal,
  Wifi,
  WifiOff,
  BookOpen,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  NEWS_CATEGORIES,
  NewsArticle,
  NewsCategory,
  NotificationFrequency,
} from '../../types/news';
import { CURATED_NEWS_ARTICLES, createCategoryBannerSvg } from '../../data/newsData';
import { NewsService, NewsFeedResult, filterNewsArticles } from '../../services/newsService';
import { ExpertAnalysisPanel } from './ExpertAnalysisPanel';

export const NewsUpdatesPage: React.FC = () => {
  const {
    newsNotifications,
    unreadNotificationCount,
    notificationPreferences,
    selectedNewsArticleId,
    setSelectedNewsArticleId,
    syncNewsNotifications,
    markNotificationRead,
    markAllNotificationsRead,
    updateNotificationPreferences,
    navigateTo,
  } = useApp();

  const [feed, setFeed] = useState<NewsFeedResult>({
    articles: CURATED_NEWS_ARTICLES,
    status: 'fallback',
    lastUpdated: new Date().toISOString(),
    liveCount: 0,
    statusMessage: 'Checking live news sources...',
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [fetchError, setFetchError] = useState<string | null>(null);
  const [selectedCategory, setSelectedCategory] = useState<NewsCategory | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [activeArticle, setActiveArticle] = useState<NewsArticle | null>(null);
  const [showPrefsPanel, setShowPrefsPanel] = useState<boolean>(false);
  const [browserPermStatus, setBrowserPermStatus] = useState<string | null>(null);

  const loadNews = async () => {
    setIsLoading(true);
    setFetchError(null);
    try {
      const result = await NewsService.fetchDailyNews();
      setFeed(result);
      syncNewsNotifications(result.articles);
    } catch {
      setFetchError('Could not reach live news endpoints. Showing curated, dated reference briefings.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadNews();
  }, []);

  // Open an article automatically if user clicked a notification from the TopBar
  useEffect(() => {
    if (selectedNewsArticleId) {
      const found = feed.articles.find((a) => a.id === selectedNewsArticleId);
      if (found) {
        setActiveArticle(found);
      }
      setSelectedNewsArticleId(null);
    }
  }, [selectedNewsArticleId, feed.articles]);

  const featuredArticles = useMemo(
    () => feed.articles.filter((a) => a.isFeatured).slice(0, 3),
    [feed.articles]
  );

  const filteredArticles = useMemo(
    () => filterNewsArticles(feed.articles, selectedCategory, searchQuery),
    [feed.articles, selectedCategory, searchQuery]
  );

  const handleToggleCategorySubscription = (cat: NewsCategory) => {
    const exists = notificationPreferences.subscribedCategories.includes(cat);
    const updated = exists
      ? notificationPreferences.subscribedCategories.filter((c) => c !== cat)
      : [...notificationPreferences.subscribedCategories, cat];
    updateNotificationPreferences({ subscribedCategories: updated });
  };

  const handleRequestBrowserNotifications = async () => {
    if (typeof window === 'undefined' || !('Notification' in window)) {
      setBrowserPermStatus('Browser push notifications are not supported in this browser. In-app alerts remain active.');
      return;
    }
    try {
      const perm = await Notification.requestPermission();
      if (perm === 'granted') {
        updateNotificationPreferences({ browserAlertsEnabled: true, enabled: true });
        setBrowserPermStatus('Browser alerts enabled! You will be notified about important digital updates.');
      } else {
        updateNotificationPreferences({ browserAlertsEnabled: false });
        setBrowserPermStatus('Browser permission declined. In-app DigiSentinel notifications remain active.');
      }
    } catch {
      setBrowserPermStatus('Unable to request browser permission here. In-app alerts remain active.');
    }
  };

  const getCategoryBadgeStyle = (category: NewsCategory) => {
    switch (category) {
      case 'Cyber Frauds & Scams':
        return 'bg-rose-500/15 text-rose-500 dark:text-rose-400 border-rose-500/30';
      case 'Online Banking & UPI Frauds':
        return 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30';
      case 'Social Media Scams':
        return 'bg-purple-500/15 text-purple-600 dark:text-purple-400 border-purple-500/30';
      case 'Data Privacy & Security':
        return 'bg-cyan-500/15 text-cyan-600 dark:text-cyan-400 border-cyan-500/30';
      case 'AI & Technology Innovations':
        return 'bg-sky-500/15 text-sky-600 dark:text-sky-400 border-sky-500/30';
      case 'Government Digital Initiatives':
        return 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30';
      case 'Latest Cybersecurity Updates':
        return 'bg-indigo-500/15 text-indigo-600 dark:text-indigo-400 border-indigo-500/30';
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 py-6 space-y-8">
      {/* Header Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-sentinel-900/90 border border-sentinel-800 shadow-xl space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/30 text-sky-600 dark:text-sky-400 text-xs font-semibold">
              <Newspaper className="w-3.5 h-3.5" />
              <span>Daily Digital News & Awareness Hub</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
              Digital News & Updates
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Stay ahead of digital scams, banking traps, cybersecurity patches, and emerging technologies—each explained in simple language with an actionable{' '}
              <span className="font-semibold text-sky-600 dark:text-sky-400">Expert Analysis & Safety Guide</span>.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <button
              onClick={() => setShowPrefsPanel((prev) => !prev)}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sentinel-850 border border-sentinel-700 text-slate-800 dark:text-slate-200 hover:border-sky-500/50 text-xs font-semibold transition"
            >
              {notificationPreferences.enabled ? (
                <Bell className="w-4 h-4 text-sky-500" />
              ) : (
                <BellOff className="w-4 h-4 text-slate-400" />
              )}
              <span>Notification Preferences</span>
              {unreadNotificationCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-rose-500 text-white text-[10px] font-bold">
                  {unreadNotificationCount}
                </span>
              )}
            </button>

            <button
              onClick={loadNews}
              disabled={isLoading}
              className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-60 text-white text-xs font-semibold shadow-sm transition"
            >
              <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
              <span>{isLoading ? 'Refreshing...' : 'Refresh Updates'}</span>
            </button>
          </div>
        </div>

        {/* Feed Transparency Status Bar */}
        <div
          className={`flex flex-col sm:flex-row sm:items-center justify-between gap-2 px-4 py-3 rounded-2xl border text-xs ${
            feed.status === 'live'
              ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-700 dark:text-emerald-300'
              : 'bg-amber-500/10 border-amber-500/30 text-amber-700 dark:text-amber-300'
          }`}
        >
          <div className="flex items-center gap-2">
            {feed.status === 'live' ? (
              <Wifi className="w-4 h-4 shrink-0" />
            ) : (
              <WifiOff className="w-4 h-4 shrink-0" />
            )}
            <span>{fetchError || feed.statusMessage}</span>
          </div>
          <span className="text-[11px] font-mono opacity-80 shrink-0">
            Updated: {new Date(feed.lastUpdated).toLocaleDateString()}
          </span>
        </div>
      </div>

      {/* Notification Preferences & Unread Alerts Drawer */}
      {showPrefsPanel && (
        <div className="p-6 rounded-3xl bg-sentinel-900 border border-sky-500/30 shadow-xl space-y-6 animate-in fade-in duration-200">
          <div className="flex items-center justify-between gap-4 border-b border-sentinel-800 pb-4">
            <div className="flex items-center gap-2.5">
              <div className="p-2 rounded-xl bg-sky-500/10 text-sky-500">
                <SlidersHorizontal className="w-4 h-4" />
              </div>
              <div>
                <h2 className="text-base font-bold text-slate-900 dark:text-white font-display">
                  Daily Safety Alert & Notification Preferences
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Control when and which categories trigger DigiSentinel awareness alerts.
                </p>
              </div>
            </div>
            <button
              onClick={() => setShowPrefsPanel(false)}
              className="p-1.5 rounded-lg text-slate-400 hover:text-slate-900 dark:hover:text-white"
              aria-label="Close preferences"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Controls */}
            <div className="space-y-4">
              <div className="flex items-center justify-between p-4 rounded-2xl bg-sentinel-950/70 border border-sentinel-800">
                <div>
                  <div className="text-sm font-semibold text-slate-900 dark:text-white">
                    Enable Daily News & Threat Alerts
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">
                    Show alert badges when important fraud warnings or updates appear.
                  </div>
                </div>
                <button
                  onClick={() =>
                    updateNotificationPreferences({ enabled: !notificationPreferences.enabled })
                  }
                  className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition ${
                    notificationPreferences.enabled
                      ? 'bg-emerald-500 text-white'
                      : 'bg-sentinel-800 text-slate-400'
                  }`}
                >
                  {notificationPreferences.enabled ? 'Enabled' : 'Paused'}
                </button>
              </div>

              <div className="p-4 rounded-2xl bg-sentinel-950/70 border border-sentinel-800 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Alert Frequency
                </div>
                <div className="grid grid-cols-3 gap-2">
                  {(
                    [
                      { id: 'instant', label: 'Instant Alerts' },
                      { id: 'daily_digest', label: 'Daily Digest' },
                      { id: 'weekly_summary', label: 'Weekly Summary' },
                    ] as { id: NotificationFrequency; label: string }[]
                  ).map((freq) => (
                    <button
                      key={freq.id}
                      onClick={() => updateNotificationPreferences({ frequency: freq.id })}
                      className={`px-3 py-2 rounded-xl text-xs font-semibold border transition ${
                        notificationPreferences.frequency === freq.id
                          ? 'bg-sky-500/15 border-sky-500 text-sky-600 dark:text-sky-400'
                          : 'bg-sentinel-900 border-sentinel-800 text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {freq.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="p-4 rounded-2xl bg-sentinel-950/70 border border-sentinel-800 space-y-2">
                <div className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Subscribed News Categories
                </div>
                <div className="flex flex-wrap gap-2">
                  {NEWS_CATEGORIES.map((cat) => {
                    const active = notificationPreferences.subscribedCategories.includes(cat);
                    return (
                      <button
                        key={cat}
                        onClick={() => handleToggleCategorySubscription(cat)}
                        className={`px-2.5 py-1.5 rounded-xl text-[11px] font-semibold border transition ${
                          active
                            ? 'bg-sky-500/15 border-sky-500/40 text-sky-600 dark:text-sky-300'
                            : 'bg-sentinel-900 border-sentinel-800 text-slate-500'
                        }`}
                      >
                        {active ? '✓ ' : '+ '}
                        {cat}
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  onClick={handleRequestBrowserNotifications}
                  className="px-4 py-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 text-white text-xs font-semibold transition"
                >
                  {notificationPreferences.browserAlertsEnabled
                    ? 'Browser Push Active'
                    : 'Enable Browser Push Alerts'}
                </button>
                {browserPermStatus && (
                  <span className="text-xs text-slate-500 dark:text-slate-400">
                    {browserPermStatus}
                  </span>
                )}
              </div>
            </div>

            {/* Recent Alert Feed */}
            <div className="p-4 rounded-2xl bg-sentinel-950/70 border border-sentinel-800 space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                  Recent Safety Notifications ({newsNotifications.length})
                </span>
                {unreadNotificationCount > 0 && (
                  <button
                    onClick={markAllNotificationsRead}
                    className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                  >
                    Mark all as read
                  </button>
                )}
              </div>
              <div className="space-y-2 max-h-64 overflow-y-auto pr-1">
                {newsNotifications.length === 0 ? (
                  <p className="text-xs text-slate-500 py-4 text-center">
                    No active notifications yet. Enable alerts to receive updates.
                  </p>
                ) : (
                  newsNotifications.map((notif) => (
                    <button
                      key={notif.id}
                      onClick={() => {
                        markNotificationRead(notif.id);
                        const match = feed.articles.find((a) => a.id === notif.articleId);
                        if (match) setActiveArticle(match);
                      }}
                      className={`w-full text-left p-3 rounded-xl border transition flex items-start gap-3 ${
                        notif.isRead
                          ? 'bg-sentinel-900/50 border-sentinel-800 opacity-75'
                          : 'bg-sky-500/10 border-sky-500/30'
                      }`}
                    >
                      <span
                        className={`w-2 h-2 rounded-full mt-1.5 shrink-0 ${
                          notif.isRead ? 'bg-slate-500' : 'bg-rose-500'
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <div className="text-xs font-semibold text-slate-900 dark:text-white line-clamp-1">
                          {notif.title}
                        </div>
                        <div className="text-[11px] text-slate-500 dark:text-slate-400">
                          {notif.message} • {notif.createdAt}
                        </div>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Featured Section */}
      {featuredArticles.length > 0 && (
        <section className="space-y-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                Featured Priority Updates
              </h2>
            </div>
            <button
              onClick={() => navigateTo('simulations')}
              className="text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
            >
              Practice these scenarios in Simulation Mode →
            </button>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-5">
            {featuredArticles.map((article) => (
              <div
                key={article.id}
                className="rounded-3xl bg-sentinel-900 border border-sentinel-800 overflow-hidden flex flex-col justify-between hover:border-sky-500/40 transition shadow-sm"
              >
                <div>
                  <div className="relative h-40 bg-sentinel-950 overflow-hidden">
                    <img
                      src={
                        article.imageUrl ||
                        createCategoryBannerSvg(article.category, article.title.slice(0, 30))
                      }
                      alt={article.title}
                      onError={(e) => {
                        e.currentTarget.src = createCategoryBannerSvg(
                          article.category,
                          article.title.slice(0, 30)
                        );
                      }}
                      className="w-full h-full object-cover"
                    />
                    <div className="absolute top-3 left-3 flex items-center gap-2">
                      <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-slate-950/80 text-white border border-white/15 backdrop-blur-sm">
                        {article.isLive ? 'Live Update' : 'Curated Briefing'}
                      </span>
                    </div>
                  </div>
                  <div className="p-5 space-y-3">
                    <div className="flex items-center justify-between gap-2 text-[11px]">
                      <span
                        className={`px-2.5 py-0.5 rounded-full font-semibold border ${getCategoryBadgeStyle(
                          article.category
                        )}`}
                      >
                        {article.category}
                      </span>
                      <span className="text-slate-500 dark:text-slate-400 font-mono flex items-center gap-1">
                        <Calendar className="w-3 h-3" />
                        {article.publicationDate}
                      </span>
                    </div>
                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug font-display">
                      {article.title}
                    </h3>
                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                      {article.shortDescription}
                    </p>
                  </div>
                </div>

                <div className="px-5 pb-5 pt-2 flex flex-wrap items-center justify-between gap-2 border-t border-sentinel-850">
                  <button
                    onClick={() => setActiveArticle(article)}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition"
                  >
                    <ShieldCheck className="w-3.5 h-3.5" />
                    <span>Expert Analysis</span>
                  </button>
                  <a
                    href={article.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-sky-500 transition"
                  >
                    <span>Read More</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* Search & 7 Category Filters */}
      <section className="p-5 rounded-3xl bg-sentinel-900/80 border border-sentinel-800 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div className="relative flex-1">
            <Search className="w-4 h-4 text-slate-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search news by topic, scam type, source, or keyword (e.g., UPI, passkey, KYC, CERT-In)..."
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-sentinel-950 border border-sentinel-800 text-sm text-slate-900 dark:text-white placeholder-slate-500 focus:outline-none focus:border-sky-500 transition"
            />
          </div>
          <div className="text-xs font-mono text-slate-500 dark:text-slate-400 shrink-0">
            Showing {filteredArticles.length} of {feed.articles.length} articles
          </div>
        </div>

        <div className="flex flex-wrap gap-2">
          <button
            onClick={() => setSelectedCategory('All')}
            className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
              selectedCategory === 'All'
                ? 'bg-sky-600 text-white border-sky-500'
                : 'bg-sentinel-950 border-sentinel-800 text-slate-600 dark:text-slate-300 hover:border-slate-500'
            }`}
          >
            All Categories
          </button>
          {NEWS_CATEGORIES.map((category) => (
            <button
              key={category}
              onClick={() => setSelectedCategory(category)}
              className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                selectedCategory === category
                  ? 'bg-sky-600 text-white border-sky-500'
                  : 'bg-sentinel-950 border-sentinel-800 text-slate-600 dark:text-slate-300 hover:border-slate-500'
              }`}
            >
              {category}
            </button>
          ))}
        </div>
      </section>

      {/* Main News Articles Feed */}
      {isLoading && feed.articles.length === 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {[1, 2, 3, 4].map((i) => (
            <div
              key={i}
              className="h-72 rounded-3xl bg-sentinel-900 border border-sentinel-800 animate-pulse"
            />
          ))}
        </div>
      ) : filteredArticles.length === 0 ? (
        <div className="p-12 rounded-3xl bg-sentinel-900 border border-sentinel-800 text-center space-y-3">
          <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
          <h3 className="text-base font-bold text-slate-900 dark:text-white">
            No matching news articles found
          </h3>
          <p className="text-xs text-slate-500 dark:text-slate-400">
            Try clearing your search query or selecting All Categories.
          </p>
          <button
            onClick={() => {
              setSelectedCategory('All');
              setSearchQuery('');
            }}
            className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold"
          >
            Reset Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {filteredArticles.map((article) => (
            <article
              key={article.id}
              className="rounded-3xl bg-sentinel-900/90 border border-sentinel-800 overflow-hidden flex flex-col justify-between hover:border-sky-500/40 transition shadow-sm"
            >
              <div className="flex flex-col sm:flex-row">
                <div className="sm:w-44 h-44 sm:h-auto shrink-0 bg-sentinel-950 relative overflow-hidden">
                  <img
                    src={
                      article.imageUrl ||
                      createCategoryBannerSvg(article.category, article.title.slice(0, 26))
                    }
                    alt={article.title}
                    onError={(e) => {
                      e.currentTarget.src = createCategoryBannerSvg(
                        article.category,
                        article.title.slice(0, 26)
                      );
                    }}
                    className="w-full h-full object-cover"
                  />
                  <span className="absolute bottom-2 left-2 px-2 py-0.5 rounded-md bg-slate-950/80 text-white text-[10px] font-mono">
                    {article.isLive ? 'LIVE' : 'DATED BRIEF'}
                  </span>
                </div>

                <div className="p-5 flex-1 space-y-2.5">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-[11px]">
                    <span
                      className={`px-2 py-0.5 rounded-full font-semibold border ${getCategoryBadgeStyle(
                        article.category
                      )}`}
                    >
                      {article.category}
                    </span>
                    <span className="text-slate-500 dark:text-slate-400 font-mono">
                      {article.publicationDate}
                    </span>
                  </div>

                  <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug font-display">
                    {article.title}
                  </h3>

                  <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                    {article.shortDescription}
                  </p>

                  <div className="text-[11px] font-medium text-slate-500 dark:text-slate-400">
                    Source: <span className="text-slate-700 dark:text-slate-200">{article.source}</span>
                  </div>
                </div>
              </div>

              <div className="px-5 py-3.5 bg-sentinel-950/60 border-t border-sentinel-800 flex flex-wrap items-center justify-between gap-3">
                <button
                  onClick={() => setActiveArticle(article)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition"
                >
                  <BookOpen className="w-3.5 h-3.5" />
                  <span>Expert Analysis & Safety Guide</span>
                </button>

                <a
                  href={article.sourceUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-sentinel-900 border border-sentinel-800 text-slate-700 dark:text-slate-200 hover:border-sky-500/40 text-xs font-semibold transition"
                >
                  <span>Read More</span>
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              </div>
            </article>
          ))}
        </div>
      )}

      {/* Article Detail & Expert Analysis Modal */}
      {activeArticle && (
        <div
          onClick={() => setActiveArticle(null)}
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 overflow-y-auto"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl max-h-[90vh] overflow-y-auto rounded-3xl bg-sentinel-900 border border-sentinel-700 shadow-2xl p-6 sm:p-8 space-y-6"
          >
            <div className="flex items-start justify-between gap-4 border-b border-sentinel-800 pb-4">
              <div className="space-y-2">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span
                    className={`px-2.5 py-0.5 rounded-full font-semibold border ${getCategoryBadgeStyle(
                      activeArticle.category
                    )}`}
                  >
                    {activeArticle.category}
                  </span>
                  <span className="font-mono text-slate-500 dark:text-slate-400">
                    Published: {activeArticle.publicationDate}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-sentinel-850 border border-sentinel-700 text-[10px] font-mono text-slate-500 dark:text-slate-300">
                    {activeArticle.isLive ? 'Live Feed Article' : 'Curated Dated Reference'}
                  </span>
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-display leading-snug">
                  {activeArticle.title}
                </h2>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Source: <strong className="text-slate-800 dark:text-slate-200">{activeArticle.source}</strong>
                </p>
              </div>
              <button
                onClick={() => setActiveArticle(null)}
                className="p-2 rounded-xl bg-sentinel-850 border border-sentinel-800 text-slate-500 hover:text-slate-900 dark:hover:text-white"
                aria-label="Close article modal"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {activeArticle.shortDescription}
            </p>

            {/* Expert Analysis & Safety Guide Section */}
            <ExpertAnalysisPanel analysis={activeArticle.expertAnalysis} />

            <div className="pt-4 border-t border-sentinel-800 flex flex-wrap items-center justify-between gap-3">
              <a
                href={activeArticle.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition"
              >
                <span>Read Original Source Article</span>
                <ExternalLink className="w-4 h-4" />
              </a>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => {
                    setActiveArticle(null);
                    navigateTo('simulations');
                  }}
                  className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition"
                >
                  <CheckCircle2 className="w-4 h-4" />
                  <span>Try Real-Life Simulation Mode</span>
                </button>
                <button
                  onClick={() => setActiveArticle(null)}
                  className="px-4 py-2.5 rounded-xl bg-sentinel-850 border border-sentinel-800 text-xs font-semibold text-slate-700 dark:text-slate-300"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
