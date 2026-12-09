import {
  SimulationAttempt,
  SimulationBadge,
  SimulationDifficulty,
  SimulationScenario,
  WeeklyDaySummary,
} from '../types/simulations';
import { INITIAL_SIMULATION_BADGES, SIMULATION_SCENARIOS } from '../data/simulationsData';

export interface SimulationProgressStats {
  totalScenarios: number;
  completedUniqueCount: number;
  safeUniqueCount: number;
  completionPercent: number;
  accuracyPercent: number;
  totalPointsEarned: number;
  byDifficulty: Record<SimulationDifficulty, { total: number; completed: number; safe: number }>;
  strongestCategory: string | null;
  needsPracticeCategory: string | null;
}

export function getLocalDateKey(date: Date = new Date()): string {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function getDailySimulationScenario(date: Date = new Date()): SimulationScenario {
  const key = getLocalDateKey(date);
  let hash = 0;
  for (let i = 0; i < key.length; i++) {
    hash = (hash * 31 + key.charCodeAt(i)) >>> 0;
  }
  const index = hash % SIMULATION_SCENARIOS.length;
  return SIMULATION_SCENARIOS[index];
}

export function evaluateSimulationBadges(
  attempts: SimulationAttempt[],
  currentBadges: SimulationBadge[] = INITIAL_SIMULATION_BADGES
): { updatedBadges: SimulationBadge[]; newlyUnlocked: SimulationBadge[] } {
  const nowIso = new Date().toISOString();
  const safeAttempts = attempts.filter((a) => a.isSafe);
  const uniqueSafeScenarioIds = new Set(safeAttempts.map((a) => a.scenarioId));

  const conditions: Record<string, boolean> = {
    sim_badge_first_step: attempts.length >= 1,
    sim_badge_upi_guardian: safeAttempts.some((a) => a.category === 'Fake UPI Payment Requests'),
    sim_badge_phish_spotter: safeAttempts.some(
      (a) =>
        a.category === 'Phishing Emails & Suspicious Links' ||
        a.category === 'Fake Bank KYC Messages'
    ),
    sim_badge_deepfake_defender: safeAttempts.some((a) => a.difficulty === 'Advanced'),
    sim_badge_daily_habit: safeAttempts.some((a) => a.isDailyChallenge),
    sim_badge_all_rounder: uniqueSafeScenarioIds.size >= 6,
  };

  const newlyUnlocked: SimulationBadge[] = [];
  const updatedBadges = currentBadges.map((badge) => {
    if (!badge.unlockedAt && conditions[badge.id]) {
      const unlocked = { ...badge, unlockedAt: nowIso };
      newlyUnlocked.push(unlocked);
      return unlocked;
    }
    return badge;
  });

  return { updatedBadges, newlyUnlocked };
}

export function computeSimulationProgress(attempts: SimulationAttempt[]): SimulationProgressStats {
  const totalScenarios = SIMULATION_SCENARIOS.length;
  // Best attempt per scenario
  const bestByScenario = new Map<string, SimulationAttempt>();
  for (const att of attempts) {
    const existing = bestByScenario.get(att.scenarioId);
    if (!existing || att.pointsEarned > existing.pointsEarned || (att.isSafe && !existing.isSafe)) {
      bestByScenario.set(att.scenarioId, att);
    }
  }

  const uniqueAttempts = Array.from(bestByScenario.values());
  const completedUniqueCount = uniqueAttempts.length;
  const safeUniqueCount = uniqueAttempts.filter((a) => a.isSafe).length;
  const completionPercent = Math.round((completedUniqueCount / Math.max(1, totalScenarios)) * 100);
  const accuracyPercent =
    attempts.length > 0
      ? Math.round((attempts.filter((a) => a.isSafe).length / attempts.length) * 100)
      : 0;

  const totalPointsEarned = uniqueAttempts.reduce((sum, a) => sum + a.pointsEarned, 0);

  const byDifficulty: Record<SimulationDifficulty, { total: number; completed: number; safe: number }> = {
    Beginner: { total: 0, completed: 0, safe: 0 },
    Intermediate: { total: 0, completed: 0, safe: 0 },
    Advanced: { total: 0, completed: 0, safe: 0 },
  };

  for (const sc of SIMULATION_SCENARIOS) {
    byDifficulty[sc.difficulty].total += 1;
    const best = bestByScenario.get(sc.id);
    if (best) {
      byDifficulty[sc.difficulty].completed += 1;
      if (best.isSafe) byDifficulty[sc.difficulty].safe += 1;
    }
  }

  // Category accuracy summary
  const catStats = new Map<string, { safe: number; total: number }>();
  for (const att of attempts) {
    const cur = catStats.get(att.category) || { safe: 0, total: 0 };
    cur.total += 1;
    if (att.isSafe) cur.safe += 1;
    catStats.set(att.category, cur);
  }

  let strongestCategory: string | null = null;
  let bestRate = -1;
  let needsPracticeCategory: string | null = null;
  let worstRate = 2;

  for (const [cat, st] of catStats.entries()) {
    const rate = st.safe / st.total;
    if (rate > bestRate) {
      bestRate = rate;
      strongestCategory = cat;
    }
    if (rate < worstRate && st.safe < st.total) {
      worstRate = rate;
      needsPracticeCategory = cat;
    }
  }

  return {
    totalScenarios,
    completedUniqueCount,
    safeUniqueCount,
    completionPercent,
    accuracyPercent,
    totalPointsEarned,
    byDifficulty,
    strongestCategory,
    needsPracticeCategory,
  };
}

export function computeWeeklySummary(
  attempts: SimulationAttempt[],
  referenceDate: Date = new Date()
): WeeklyDaySummary[] {
  const days: WeeklyDaySummary[] = [];
  const weekdayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  for (let offset = 6; offset >= 0; offset--) {
    const d = new Date(referenceDate);
    d.setDate(d.getDate() - offset);
    const dateKey = getLocalDateKey(d);
    const dayAttempts = attempts.filter(
      (a) => getLocalDateKey(new Date(a.completedAt)) === dateKey
    );

    days.push({
      dateKey,
      dayLabel: weekdayNames[d.getDay()],
      scenariosCompleted: dayAttempts.length,
      safeDecisions: dayAttempts.filter((a) => a.isSafe).length,
      pointsEarned: dayAttempts.reduce((sum, a) => sum + a.pointsEarned, 0),
    });
  }

  return days;
}
