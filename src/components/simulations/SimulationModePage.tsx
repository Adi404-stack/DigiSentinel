import React, { useMemo, useState } from 'react';
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from 'recharts';
import {
  ShieldAlert,
  ShieldCheck,
  Flame,
  Trophy,
  Award,
  Play,
  CheckCircle2,
  Calendar,
  TrendingUp,
  Lock,
  Sparkles,
  Wallet,
  MailWarning,
  Eye,
  MessageSquare,
  Smartphone,
  Mail,
  QrCode,
  Share2,
  ShoppingBag,
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import {
  SIMULATION_CATEGORIES,
  SimulationCategory,
  SimulationDifficulty,
  SimulationScenario,
} from '../../types/simulations';
import { SIMULATION_SCENARIOS } from '../../data/simulationsData';
import {
  computeSimulationProgress,
  computeWeeklySummary,
  getDailySimulationScenario,
  getLocalDateKey,
} from '../../services/simulationService';
import { SimulationPlayer } from './SimulationPlayer';

export const SimulationModePage: React.FC = () => {
  const { simulationAttempts, simulationBadges, recordSimulationAttempt, theme } = useApp();

  const [activeScenario, setActiveScenario] = useState<{
    scenario: SimulationScenario;
    isDaily: boolean;
  } | null>(null);
  const [selectedDifficulty, setSelectedDifficulty] = useState<SimulationDifficulty | 'All'>('All');
  const [selectedCategory, setSelectedCategory] = useState<SimulationCategory | 'All'>('All');
  const [selectedStatus, setSelectedStatus] = useState<'All' | 'Completed' | 'Uncompleted'>('All');

  const dailyScenario = useMemo(() => getDailySimulationScenario(new Date()), []);
  const todayKey = getLocalDateKey(new Date());
  const isDailyCompletedToday = useMemo(
    () =>
      simulationAttempts.some(
        (a) =>
          a.isDailyChallenge &&
          a.scenarioId === dailyScenario.id &&
          getLocalDateKey(new Date(a.completedAt)) === todayKey
      ),
    [simulationAttempts, dailyScenario.id, todayKey]
  );

  const progress = useMemo(
    () => computeSimulationProgress(simulationAttempts),
    [simulationAttempts]
  );

  const weeklySummary = useMemo(
    () => computeWeeklySummary(simulationAttempts, new Date()),
    [simulationAttempts]
  );

  const completedScenarioIds = useMemo(
    () => new Set(simulationAttempts.map((a) => a.scenarioId)),
    [simulationAttempts]
  );

  const safeScenarioIds = useMemo(
    () => new Set(simulationAttempts.filter((a) => a.isSafe).map((a) => a.scenarioId)),
    [simulationAttempts]
  );

  const filteredScenarios = useMemo(() => {
    return SIMULATION_SCENARIOS.filter((sc) => {
      if (selectedDifficulty !== 'All' && sc.difficulty !== selectedDifficulty) return false;
      if (selectedCategory !== 'All' && sc.category !== selectedCategory) return false;
      const done = completedScenarioIds.has(sc.id);
      if (selectedStatus === 'Completed' && !done) return false;
      if (selectedStatus === 'Uncompleted' && done) return false;
      return true;
    });
  }, [selectedDifficulty, selectedCategory, selectedStatus, completedScenarioIds]);

  const badgeIconMap: Record<string, React.ElementType> = {
    ShieldCheck,
    Wallet,
    MailWarning,
    Eye,
    Flame,
    Award,
  };

  const mockupIconMap: Record<string, React.ElementType> = {
    chat: MessageSquare,
    sms: Smartphone,
    email: Mail,
    upi: QrCode,
    social: Share2,
    shopping: ShoppingBag,
  };

  if (activeScenario) {
    const currentIndex = SIMULATION_SCENARIOS.findIndex(
      (s) => s.id === activeScenario.scenario.id
    );
    const nextScenario =
      SIMULATION_SCENARIOS[(currentIndex + 1) % SIMULATION_SCENARIOS.length];

    return (
      <div className="px-2 sm:px-4 py-6">
        <SimulationPlayer
          key={activeScenario.scenario.id}
          scenario={activeScenario.scenario}
          isDailyChallenge={activeScenario.isDaily}
          onCompleteAttempt={recordSimulationAttempt}
          onBack={() => setActiveScenario(null)}
          onNextScenario={() =>
            setActiveScenario({ scenario: nextScenario, isDaily: false })
          }
        />
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-2 sm:px-4 py-6 space-y-8">
      {/* Hero Banner */}
      <div className="p-6 sm:p-8 rounded-3xl bg-sentinel-900/90 border border-sentinel-800 shadow-xl space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-500/10 border border-emerald-500/30 text-emerald-600 dark:text-emerald-400 text-xs font-semibold">
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>Interactive Safe Training Environment</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-900 dark:text-white tracking-tight font-display">
              Real-Life Digital Simulation Mode
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-slate-300 max-w-2xl leading-relaxed">
              Practice handling realistic scams, suspicious messages, deepfakes, and payment traps in a 100% fictional, zero-risk environment through 5 guided steps.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 text-xs font-mono">
            <div className="px-4 py-2.5 rounded-2xl bg-sentinel-950 border border-sentinel-800">
              <div className="text-[10px] text-slate-500 uppercase">Total Score</div>
              <div className="text-base font-extrabold text-sky-500">
                {progress.totalPointsEarned} pts
              </div>
            </div>
            <div className="px-4 py-2.5 rounded-2xl bg-sentinel-950 border border-sentinel-800">
              <div className="text-[10px] text-slate-500 uppercase">Completed</div>
              <div className="text-base font-extrabold text-emerald-500">
                {progress.completedUniqueCount}/{progress.totalScenarios}
              </div>
            </div>
            <div className="px-4 py-2.5 rounded-2xl bg-sentinel-950 border border-sentinel-800">
              <div className="text-[10px] text-slate-500 uppercase">Accuracy</div>
              <div className="text-base font-extrabold text-amber-500">
                {progress.accuracyPercent}%
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Daily Challenge Spotlight */}
      <div className="p-6 rounded-3xl bg-gradient-to-r from-sky-600/15 via-indigo-600/10 to-emerald-600/10 border border-sky-500/30 shadow-lg flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="space-y-2.5 max-w-2xl">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-600 dark:text-amber-300 font-bold">
              <Flame className="w-3.5 h-3.5" />
              <span>Today&apos;s Daily Simulation Challenge</span>
            </span>
            <span className="inline-flex items-center gap-1 font-mono text-slate-500 dark:text-slate-300">
              <Calendar className="w-3.5 h-3.5" />
              {todayKey}
            </span>
            {isDailyCompletedToday && (
              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-600 dark:text-emerald-300 font-bold">
                <CheckCircle2 className="w-3.5 h-3.5" />
                Completed Today
              </span>
            )}
          </div>
          <h2 className="text-lg sm:text-xl font-extrabold text-slate-900 dark:text-white font-display">
            {dailyScenario.title}
          </h2>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {dailyScenario.situationSummary}
          </p>
          <div className="flex flex-wrap items-center gap-2 text-[11px] font-mono text-slate-500 dark:text-slate-400">
            <span>Category: {dailyScenario.category}</span>
            <span>•</span>
            <span>Difficulty: {dailyScenario.difficulty}</span>
            <span>•</span>
            <span className="text-amber-500 font-bold">+{dailyScenario.maxPoints + 50} Points Available</span>
          </div>
        </div>

        <button
          onClick={() => setActiveScenario({ scenario: dailyScenario, isDaily: true })}
          className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-bold shadow-lg shadow-sky-600/25 transition shrink-0"
        >
          <Play className="w-4 h-4 fill-current" />
          <span>{isDailyCompletedToday ? 'Replay Daily Challenge' : 'Start Daily Challenge'}</span>
        </button>
      </div>

      {/* Learning Progress + Weekly Performance Summary */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Progress Breakdown (5 cols) */}
        <div className="lg:col-span-5 p-6 rounded-3xl bg-sentinel-900 border border-sentinel-800 space-y-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TrendingUp className="w-4 h-4 text-sky-500" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white font-display">
                Learning Progress
              </h2>
            </div>
            <span className="text-xs font-mono font-bold text-sky-500">
              {progress.completionPercent}% Overall
            </span>
          </div>

          <div className="w-full h-2.5 rounded-full bg-sentinel-850 overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-sky-500 to-emerald-500 rounded-full transition-all duration-500"
              style={{ width: `${progress.completionPercent}%` }}
            />
          </div>

          <div className="space-y-3">
            {(['Beginner', 'Intermediate', 'Advanced'] as SimulationDifficulty[]).map((level) => {
              const stat = progress.byDifficulty[level];
              const pct = stat.total > 0 ? Math.round((stat.completed / stat.total) * 100) : 0;
              return (
                <div key={level} className="space-y-1">
                  <div className="flex justify-between text-xs">
                    <span className="font-semibold text-slate-700 dark:text-slate-200">{level}</span>
                    <span className="font-mono text-slate-500 dark:text-slate-400">
                      {stat.completed}/{stat.total} completed ({stat.safe} safe)
                    </span>
                  </div>
                  <div className="w-full h-1.5 rounded-full bg-sentinel-850 overflow-hidden">
                    <div
                      className={`h-full rounded-full ${
                        level === 'Beginner'
                          ? 'bg-emerald-500'
                          : level === 'Intermediate'
                          ? 'bg-amber-500'
                          : 'bg-rose-500'
                      }`}
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>

          <div className="pt-2 border-t border-sentinel-800 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
            <div className="p-3 rounded-xl bg-sentinel-950 border border-sentinel-800">
              <div className="text-[10px] font-mono text-slate-500 uppercase">Strongest Area</div>
              <div className="font-semibold text-emerald-500 mt-0.5 truncate">
                {progress.strongestCategory || 'Complete a scenario'}
              </div>
            </div>
            <div className="p-3 rounded-xl bg-sentinel-950 border border-sentinel-800">
              <div className="text-[10px] font-mono text-slate-500 uppercase">Needs Practice</div>
              <div className="font-semibold text-amber-500 mt-0.5 truncate">
                {progress.needsPracticeCategory || 'None flagged yet'}
              </div>
            </div>
          </div>
        </div>

        {/* Weekly Performance Summary (7 cols) */}
        <div className="lg:col-span-7 p-6 rounded-3xl bg-sentinel-900 border border-sentinel-800 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4 text-amber-400" />
              <h2 className="text-base font-bold text-slate-900 dark:text-white font-display">
                Weekly Performance Summary (Last 7 Days)
              </h2>
            </div>
            <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
              {weeklySummary.reduce((s, d) => s + d.scenariosCompleted, 0)} runs this week •{' '}
              {weeklySummary.reduce((s, d) => s + d.pointsEarned, 0)} pts
            </span>
          </div>

          <div className="h-52 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={weeklySummary} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                <XAxis
                  dataKey="dayLabel"
                  stroke={theme === 'dark' ? '#94a3b8' : '#475569'}
                  fontSize={12}
                  tickLine={false}
                  axisLine={false}
                />
                <YAxis
                  stroke={theme === 'dark' ? '#94a3b8' : '#475569'}
                  fontSize={11}
                  tickLine={false}
                  axisLine={false}
                />
                <Tooltip
                  contentStyle={{
                    backgroundColor: theme === 'dark' ? '#0f172a' : '#ffffff',
                    borderColor: theme === 'dark' ? '#334155' : '#cbd5e1',
                    borderRadius: '12px',
                    fontSize: '12px',
                  }}
                />
                <Bar
                  dataKey="pointsEarned"
                  name="Points Earned"
                  fill="#38bdf8"
                  radius={[8, 8, 0, 0]}
                />
              </BarChart>
            </ResponsiveContainer>
          </div>

          <p className="text-[11px] text-slate-500 dark:text-slate-400">
            {simulationAttempts.length === 0
              ? 'No simulated scenarios completed yet. Complete your first scenario below to see your live 7-day learning curve.'
              : 'Chart tracks your actual completed simulations and points earned per day in this browser.'}
          </p>
        </div>
      </div>

      {/* Achievement Badges */}
      <section className="p-6 rounded-3xl bg-sentinel-900 border border-sentinel-800 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Award className="w-4 h-4 text-amber-400" />
            <h2 className="text-base font-bold text-slate-900 dark:text-white font-display">
              Simulation Achievement Badges
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-500 dark:text-slate-400">
            {simulationBadges.filter((b) => !!b.unlockedAt).length} / {simulationBadges.length} Unlocked
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {simulationBadges.map((badge) => {
            const unlocked = !!badge.unlockedAt;
            const Icon = badgeIconMap[badge.icon] || Award;
            return (
              <div
                key={badge.id}
                className={`p-4 rounded-2xl border flex items-start gap-3 transition ${
                  unlocked
                    ? 'bg-emerald-500/10 border-emerald-500/30'
                    : 'bg-sentinel-950/60 border-sentinel-800 opacity-75'
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                    unlocked
                      ? 'bg-emerald-500 text-white'
                      : 'bg-sentinel-850 text-slate-500 border border-sentinel-800'
                  }`}
                >
                  {unlocked ? <Icon className="w-5 h-5" /> : <Lock className="w-4 h-4" />}
                </div>
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-bold text-slate-900 dark:text-white truncate">
                      {badge.title}
                    </span>
                    <span className="text-[10px] font-mono text-amber-500 font-bold shrink-0">
                      +{badge.xpBonus} XP
                    </span>
                  </div>
                  <p className="text-[11px] text-slate-500 dark:text-slate-400 leading-snug">
                    {badge.description}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Filters & Scenario Catalog */}
      <section className="space-y-5">
        <div className="p-5 rounded-3xl bg-sentinel-900 border border-sentinel-800 space-y-4">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="space-y-1">
              <h2 className="text-lg font-bold text-slate-900 dark:text-white font-display">
                Choose a Real-Life Scenario ({filteredScenarios.length})
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Covering all 10 everyday digital threat categories across Beginner, Intermediate, and Advanced levels.
              </p>
            </div>

            {/* Difficulty & Status Tabs */}
            <div className="flex flex-wrap items-center gap-2">
              {(['All', 'Beginner', 'Intermediate', 'Advanced'] as const).map((diff) => (
                <button
                  key={diff}
                  onClick={() => setSelectedDifficulty(diff)}
                  className={`px-3 py-1.5 rounded-xl text-xs font-semibold border transition ${
                    selectedDifficulty === diff
                      ? 'bg-sky-600 text-white border-sky-500'
                      : 'bg-sentinel-950 border-sentinel-800 text-slate-600 dark:text-slate-300'
                  }`}
                >
                  {diff}
                </button>
              ))}
              <select
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value as 'All' | 'Completed' | 'Uncompleted')}
                aria-label="Filter by completion status"
                className="px-3 py-1.5 rounded-xl text-xs font-semibold bg-sentinel-950 border border-sentinel-800 text-slate-700 dark:text-slate-200"
              >
                <option value="All">All Statuses</option>
                <option value="Uncompleted">Not Completed</option>
                <option value="Completed">Completed</option>
              </select>
            </div>
          </div>

          {/* 10 Scenario Categories Filter Pills */}
          <div className="flex flex-wrap gap-2 pt-2 border-t border-sentinel-850">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold border transition ${
                selectedCategory === 'All'
                  ? 'bg-indigo-600 text-white border-indigo-500'
                  : 'bg-sentinel-950 border-sentinel-800 text-slate-600 dark:text-slate-300'
              }`}
            >
              All 10 Categories
            </button>
            {SIMULATION_CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1.5 rounded-xl text-[11px] font-semibold border transition ${
                  selectedCategory === cat
                    ? 'bg-indigo-600 text-white border-indigo-500'
                    : 'bg-sentinel-950 border-sentinel-800 text-slate-600 dark:text-slate-300'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Scenarios Grid */}
        {filteredScenarios.length === 0 ? (
          <div className="p-10 rounded-3xl bg-sentinel-900 border border-sentinel-800 text-center space-y-3">
            <Sparkles className="w-8 h-8 text-slate-400 mx-auto" />
            <p className="text-sm font-semibold text-slate-900 dark:text-white">
              No scenarios match these filters.
            </p>
            <button
              onClick={() => {
                setSelectedDifficulty('All');
                setSelectedCategory('All');
                setSelectedStatus('All');
              }}
              className="px-4 py-2 rounded-xl bg-sky-600 text-white text-xs font-semibold"
            >
              Reset Scenario Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {filteredScenarios.map((scenario) => {
              const MockupIcon = mockupIconMap[scenario.mockup.type] || ShieldAlert;
              const isCompleted = completedScenarioIds.has(scenario.id);
              const isSafePassed = safeScenarioIds.has(scenario.id);
              const diffStyle =
                scenario.difficulty === 'Beginner'
                  ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
                  : scenario.difficulty === 'Intermediate'
                  ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30'
                  : 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30';

              return (
                <div
                  key={scenario.id}
                  className="p-5 rounded-3xl bg-sentinel-900 border border-sentinel-800 hover:border-sky-500/40 transition flex flex-col justify-between space-y-4 shadow-sm"
                >
                  <div className="space-y-3">
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold border ${diffStyle}`}
                      >
                        {scenario.difficulty}
                      </span>
                      <span className="inline-flex items-center gap-1 text-[10px] font-mono text-slate-500 dark:text-slate-400 uppercase px-2 py-0.5 rounded bg-sentinel-950 border border-sentinel-800">
                        <MockupIcon className="w-3 h-3 text-sky-400" />
                        {scenario.mockup.type} UI
                      </span>
                    </div>

                    <div className="text-[11px] font-semibold text-sky-600 dark:text-sky-400">
                      {scenario.category}
                    </div>

                    <h3 className="text-base font-bold text-slate-900 dark:text-white leading-snug font-display">
                      {scenario.title}
                    </h3>

                    <p className="text-xs text-slate-600 dark:text-slate-400 leading-relaxed line-clamp-3">
                      {scenario.situationSummary}
                    </p>
                  </div>

                  <div className="pt-3 border-t border-sentinel-850 flex items-center justify-between gap-2">
                    <div className="text-xs font-mono">
                      {isSafePassed ? (
                        <span className="inline-flex items-center gap-1 text-emerald-500 font-bold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Passed
                        </span>
                      ) : isCompleted ? (
                        <span className="text-amber-500 font-semibold">Tried</span>
                      ) : (
                        <span className="text-slate-500">{scenario.maxPoints} pts</span>
                      )}
                    </div>

                    <button
                      onClick={() => setActiveScenario({ scenario, isDaily: false })}
                      className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition"
                    >
                      <Play className="w-3.5 h-3.5 fill-current" />
                      <span>{isCompleted ? 'Replay' : 'Start Simulation'}</span>
                    </button>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
