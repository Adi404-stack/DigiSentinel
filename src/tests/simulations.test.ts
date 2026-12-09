import { describe, it, expect } from 'vitest';
import { SIMULATION_SCENARIOS, INITIAL_SIMULATION_BADGES } from '../data/simulationsData';
import { SIMULATION_CATEGORIES } from '../types/simulations';
import {
  computeSimulationProgress,
  computeWeeklySummary,
  evaluateSimulationBadges,
  getDailySimulationScenario,
} from '../services/simulationService';

describe('Real-Life Digital Simulation Mode', () => {
  it('covers all 10 scenario categories, 3 difficulty levels, and 6 realistic mockup types', () => {
    const categories = new Set(SIMULATION_SCENARIOS.map((s) => s.category));
    for (const cat of SIMULATION_CATEGORIES) {
      expect(categories.has(cat)).toBe(true);
    }

    const difficulties = new Set(SIMULATION_SCENARIOS.map((s) => s.difficulty));
    expect(difficulties.has('Beginner')).toBe(true);
    expect(difficulties.has('Intermediate')).toBe(true);
    expect(difficulties.has('Advanced')).toBe(true);

    const mockups = new Set(SIMULATION_SCENARIOS.map((s) => s.mockup.type));
    expect(mockups.has('chat')).toBe(true);
    expect(mockups.has('sms')).toBe(true);
    expect(mockups.has('email')).toBe(true);
    expect(mockups.has('upi')).toBe(true);
    expect(mockups.has('social')).toBe(true);
    expect(mockups.has('shopping')).toBe(true);
  });

  it('enforces the 5-step simulation structure (3-4 options, 3-5 learning points, safe option)', () => {
    for (const sc of SIMULATION_SCENARIOS) {
      expect(sc.situationSummary.length).toBeGreaterThan(20);
      expect(sc.options.length).toBeGreaterThanOrEqual(3);
      expect(sc.options.length).toBeLessThanOrEqual(4);
      expect(sc.options.some((o) => o.isSafe)).toBe(true);
      expect(sc.expertSolution.summary.length).toBeGreaterThan(15);
      expect(sc.expertSolution.practicalSteps.length).toBeGreaterThanOrEqual(2);
      expect(sc.learningPoints.length).toBeGreaterThanOrEqual(3);
      expect(sc.learningPoints.length).toBeLessThanOrEqual(5);
    }
  });

  it('selects a deterministic Daily Challenge scenario per calendar date', () => {
    const dateA1 = getDailySimulationScenario(new Date('2026-12-09T10:00:00'));
    const dateA2 = getDailySimulationScenario(new Date('2026-12-09T22:00:00'));
    expect(dateA1.id).toBe(dateA2.id);
  });

  it('awards badges, tracks learning progress, and computes 7-day weekly summary accurately', () => {
    const today = new Date('2026-12-09T12:00:00');
    const attempts = [
      {
        scenarioId: 'sim-upi-collect-01',
        category: 'Fake UPI Payment Requests' as const,
        difficulty: 'Beginner' as const,
        selectedOptionId: 'opt-c',
        isSafe: true,
        pointsEarned: 150,
        maxPoints: 150,
        isDailyChallenge: true,
        completedAt: '2026-12-09T11:30:00',
      },
      {
        scenarioId: 'sim-deepfake-video-09',
        category: 'AI Deepfakes & Fake Media' as const,
        difficulty: 'Advanced' as const,
        selectedOptionId: 'opt-b',
        isSafe: true,
        pointsEarned: 200,
        maxPoints: 200,
        isDailyChallenge: false,
        completedAt: '2026-12-08T15:00:00',
      },
    ];

    const { newlyUnlocked } = evaluateSimulationBadges(attempts, INITIAL_SIMULATION_BADGES);
    const unlockedIds = new Set(newlyUnlocked.map((b) => b.id));
    expect(unlockedIds.has('sim_badge_first_step')).toBe(true);
    expect(unlockedIds.has('sim_badge_upi_guardian')).toBe(true);
    expect(unlockedIds.has('sim_badge_deepfake_defender')).toBe(true);
    expect(unlockedIds.has('sim_badge_daily_habit')).toBe(true);

    const progress = computeSimulationProgress(attempts);
    expect(progress.completedUniqueCount).toBe(2);
    expect(progress.safeUniqueCount).toBe(2);
    expect(progress.accuracyPercent).toBe(100);
    expect(progress.totalPointsEarned).toBe(350);

    const weekly = computeWeeklySummary(attempts, today);
    expect(weekly.length).toBe(7);
    expect(weekly[6].scenariosCompleted).toBe(1);
    expect(weekly[6].pointsEarned).toBe(150);
    expect(weekly[5].scenariosCompleted).toBe(1);
    expect(weekly[5].pointsEarned).toBe(200);
  });
});
