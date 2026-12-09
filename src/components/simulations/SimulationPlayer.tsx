import React, { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  XCircle,
  ShieldCheck,
  Lightbulb,
  Award,
  AlertTriangle,
  RotateCcw,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import {
  SimulationAttempt,
  SimulationBadge,
  SimulationOption,
  SimulationScenario,
} from '../../types/simulations';
import { SimulationMockupRenderer } from './mockups/SimulationMockupRenderer';

interface SimulationPlayerProps {
  scenario: SimulationScenario;
  isDailyChallenge: boolean;
  onCompleteAttempt: (attempt: SimulationAttempt) => SimulationBadge[];
  onBack: () => void;
  onNextScenario?: () => void;
}

const STEP_LABELS = [
  { step: 1, label: '1. Situation' },
  { step: 2, label: '2. Decision Making' },
  { step: 3, label: '3. Outcome' },
  { step: 4, label: '4. Expert Solution' },
  { step: 5, label: '5. Learning Points' },
];

export const SimulationPlayer: React.FC<SimulationPlayerProps> = ({
  scenario,
  isDailyChallenge,
  onCompleteAttempt,
  onBack,
  onNextScenario,
}) => {
  const [currentStep, setCurrentStep] = useState<number>(1);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [submittedOption, setSubmittedOption] = useState<SimulationOption | null>(null);
  const [unlockedBadges, setUnlockedBadges] = useState<SimulationBadge[]>([]);

  const handleConfirmDecision = () => {
    if (!selectedOptionId) return;
    const opt = scenario.options.find((o) => o.id === selectedOptionId);
    if (!opt) return;

    setSubmittedOption(opt);
    const newlyUnlocked = onCompleteAttempt({
      scenarioId: scenario.id,
      category: scenario.category,
      difficulty: scenario.difficulty,
      selectedOptionId: opt.id,
      isSafe: opt.isSafe,
      pointsEarned: opt.pointsAwarded + (opt.isSafe && isDailyChallenge ? 50 : 0),
      maxPoints: scenario.maxPoints + (isDailyChallenge ? 50 : 0),
      isDailyChallenge,
      completedAt: new Date().toISOString(),
    });
    setUnlockedBadges(newlyUnlocked);
    setCurrentStep(3);
  };

  const handleReplay = () => {
    setCurrentStep(1);
    setSelectedOptionId(null);
    setSubmittedOption(null);
    setUnlockedBadges([]);
  };

  const difficultyColor =
    scenario.difficulty === 'Beginner'
      ? 'bg-emerald-500/15 text-emerald-600 dark:text-emerald-400 border-emerald-500/30'
      : scenario.difficulty === 'Intermediate'
      ? 'bg-amber-500/15 text-amber-600 dark:text-amber-400 border-amber-500/30'
      : 'bg-rose-500/15 text-rose-600 dark:text-rose-400 border-rose-500/30';

  const earnedPoints = submittedOption
    ? submittedOption.pointsAwarded + (submittedOption.isSafe && isDailyChallenge ? 50 : 0)
    : 0;

  return (
    <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in duration-200">
      {/* Top Bar */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-sentinel-900 border border-sentinel-800 text-xs font-semibold text-slate-700 dark:text-slate-300 hover:border-sky-500/40 transition"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Simulation Hub</span>
        </button>

        <div className="flex flex-wrap items-center gap-2 text-xs">
          {isDailyChallenge && (
            <span className="px-2.5 py-1 rounded-full bg-amber-500/15 border border-amber-500/30 text-amber-600 dark:text-amber-300 font-bold">
              Daily Challenge (+50 Bonus Pts)
            </span>
          )}
          <span className={`px-2.5 py-1 rounded-full font-semibold border ${difficultyColor}`}>
            {scenario.difficulty}
          </span>
          <span className="px-2.5 py-1 rounded-full bg-sentinel-900 border border-sentinel-800 text-slate-600 dark:text-slate-300 font-medium">
            {scenario.category}
          </span>
        </div>
      </div>

      {/* 5-Step Progress Indicator */}
      <div className="p-4 rounded-2xl bg-sentinel-900 border border-sentinel-800">
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {STEP_LABELS.map((item) => {
            const isCurrent = currentStep === item.step;
            const isCompleted = currentStep > item.step || (item.step <= 2 && submittedOption !== null);
            const canClick =
              item.step <= 2 ||
              (submittedOption !== null && item.step >= 3);

            return (
              <button
                key={item.step}
                type="button"
                disabled={!canClick}
                onClick={() => canClick && setCurrentStep(item.step)}
                className={`px-3 py-2 rounded-xl text-xs font-semibold text-left transition border ${
                  isCurrent
                    ? 'bg-sky-600 text-white border-sky-500 shadow-sm'
                    : isCompleted
                    ? 'bg-emerald-500/10 border-emerald-500/30 text-emerald-600 dark:text-emerald-400'
                    : 'bg-sentinel-950 border-sentinel-800 text-slate-400 opacity-60 cursor-not-allowed'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Main Step Card */}
      <div className="p-6 sm:p-8 rounded-3xl bg-sentinel-900 border border-sentinel-800 shadow-xl space-y-6">
        <div className="space-y-1">
          <h2 className="text-xl sm:text-2xl font-extrabold text-slate-900 dark:text-white font-display">
            {scenario.title}
          </h2>
          <p className="text-xs font-mono text-slate-500 dark:text-slate-400">
            Max Points: {scenario.maxPoints}
            {isDailyChallenge ? ' + 50 Daily Bonus' : ''} • Estimated {scenario.estimatedMinutes} mins
          </p>
        </div>

        {/* STEP 1: SITUATION */}
        {currentStep === 1 && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-sky-500/5 border border-sky-500/20 space-y-1.5">
              <div className="text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                Step 1: Real-Life Situation
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {scenario.situationSummary}
              </p>
            </div>

            <SimulationMockupRenderer mockup={scenario.mockup} />

            <div className="flex justify-end">
              <button
                onClick={() => setCurrentStep(2)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold shadow-lg shadow-sky-600/20 transition"
              >
                <span>Proceed to Step 2: Make Your Decision</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 2: DECISION MAKING */}
        {currentStep === 2 && (
          <div className="space-y-6">
            <div className="p-4 rounded-2xl bg-indigo-500/5 border border-indigo-500/20 space-y-1">
              <div className="text-xs font-bold uppercase tracking-wider text-indigo-600 dark:text-indigo-400">
                Step 2: Decision Making
              </div>
              <p className="text-sm font-semibold text-slate-900 dark:text-white">
                {scenario.promptQuestion}
              </p>
            </div>

            {/* Compact Reference Toggle for Mockup */}
            <details className="rounded-2xl bg-sentinel-950/70 border border-sentinel-800 p-3">
              <summary className="text-xs font-semibold text-sky-600 dark:text-sky-400 cursor-pointer">
                View Simulated Screen Again
              </summary>
              <div className="mt-3">
                <SimulationMockupRenderer mockup={scenario.mockup} />
              </div>
            </details>

            <div className="space-y-3">
              {scenario.options.map((opt, idx) => {
                const isSelected = selectedOptionId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setSelectedOptionId(opt.id)}
                    className={`w-full text-left p-4 rounded-2xl border transition flex items-start gap-3 ${
                      isSelected
                        ? 'bg-sky-500/15 border-sky-500 text-slate-900 dark:text-white shadow-sm'
                        : 'bg-sentinel-950/70 border-sentinel-800 text-slate-700 dark:text-slate-300 hover:border-slate-500'
                    }`}
                  >
                    <span
                      className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold shrink-0 mt-0.5 ${
                        isSelected
                          ? 'bg-sky-600 text-white'
                          : 'bg-sentinel-850 text-slate-500 border border-sentinel-700'
                      }`}
                    >
                      {String.fromCharCode(65 + idx)}
                    </span>
                    <span className="text-xs sm:text-sm leading-relaxed font-medium">
                      {opt.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                onClick={() => setCurrentStep(1)}
                className="px-4 py-2.5 rounded-xl bg-sentinel-850 border border-sentinel-800 text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                ← Back to Situation
              </button>
              <button
                disabled={!selectedOptionId}
                onClick={handleConfirmDecision}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 disabled:opacity-40 disabled:cursor-not-allowed text-white text-sm font-semibold transition"
              >
                <span>Submit Decision & See Outcome</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 3: OUTCOME */}
        {currentStep === 3 && submittedOption && (
          <div className="space-y-6">
            <div
              className={`p-5 rounded-2xl border space-y-3 ${
                submittedOption.isSafe
                  ? 'bg-emerald-500/10 border-emerald-500/30'
                  : 'bg-rose-500/10 border-rose-500/30'
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <div className="flex items-center gap-2.5">
                  {submittedOption.isSafe ? (
                    <CheckCircle2 className="w-6 h-6 text-emerald-500 shrink-0" />
                  ) : (
                    <XCircle className="w-6 h-6 text-rose-500 shrink-0" />
                  )}
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider opacity-80">
                      Step 3: Outcome of Your Choice
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900 dark:text-white">
                      {submittedOption.outcomeTitle}
                    </h3>
                  </div>
                </div>

                <div className="px-4 py-2 rounded-xl bg-sentinel-950 border border-sentinel-800 text-center">
                  <div className="text-[10px] font-mono text-slate-400 uppercase">Score Earned</div>
                  <div className="text-lg font-extrabold font-mono text-sky-500">
                    +{earnedPoints} pts
                  </div>
                </div>
              </div>

              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {submittedOption.outcomeExplanation}
              </p>

              {!submittedOption.isSafe && submittedOption.riskConsequence && (
                <div className="p-3 rounded-xl bg-rose-500/10 border border-rose-500/20 flex items-start gap-2 text-xs text-rose-700 dark:text-rose-300">
                  <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                  <div>
                    <strong>Real-World Consequence: </strong>
                    {submittedOption.riskConsequence}
                  </div>
                </div>
              )}
            </div>

            {!submittedOption.isSafe && (
              <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-1.5">
                <div className="text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  What the Safest Choice Was:
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                  {scenario.options.find((o) => o.isSafe)?.label}
                </p>
              </div>
            )}

            <div className="flex justify-end">
              <button
                onClick={() => setCurrentStep(4)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold transition"
              >
                <span>Next: Step 4 — Expert Solution</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 4: EXPERT SOLUTION */}
        {currentStep === 4 && (
          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-sky-500/5 border border-sky-500/25 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-600 dark:text-sky-400">
                <ShieldCheck className="w-4 h-4" />
                <span>Step 4: Expert Solution & Practical Steps</span>
              </div>
              <p className="text-sm text-slate-800 dark:text-slate-200 leading-relaxed">
                {scenario.expertSolution.summary}
              </p>
            </div>

            <div className="p-5 rounded-2xl bg-sentinel-950/70 border border-sentinel-800 space-y-3">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500 dark:text-slate-400">
                Step-by-Step Protection Checklist
              </h4>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-700 dark:text-slate-300">
                {scenario.expertSolution.practicalSteps.map((step, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="w-5 h-5 rounded-full bg-emerald-500/15 text-emerald-500 font-bold text-xs flex items-center justify-center shrink-0 mt-0.5">
                      {idx + 1}
                    </span>
                    <span>{step}</span>
                  </li>
                ))}
              </ul>
              {scenario.expertSolution.officialHelp && (
                <div className="pt-2 text-xs text-amber-600 dark:text-amber-300 font-medium">
                  Official Helpline Note: {scenario.expertSolution.officialHelp}
                </div>
              )}
            </div>

            <div className="flex items-center justify-between gap-3">
              <button
                onClick={() => setCurrentStep(3)}
                className="px-4 py-2.5 rounded-xl bg-sentinel-850 border border-sentinel-800 text-xs font-semibold text-slate-700 dark:text-slate-300"
              >
                ← Back to Outcome
              </button>
              <button
                onClick={() => setCurrentStep(5)}
                className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-sm font-semibold transition"
              >
                <span>Next: Step 5 — Key Learning Points</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        )}

        {/* STEP 5: LEARNING POINTS & FINAL SCORE */}
        {currentStep === 5 && (
          <div className="space-y-6">
            <div className="p-5 rounded-2xl bg-amber-500/5 border border-amber-500/25 space-y-3">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-amber-600 dark:text-amber-400">
                <Lightbulb className="w-4 h-4" />
                <span>Step 5: Key Learning Points to Remember</span>
              </div>
              <ul className="space-y-2.5 text-xs sm:text-sm text-slate-800 dark:text-slate-200">
                {scenario.learningPoints.map((point, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <Sparkles className="w-4 h-4 text-amber-400 shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Final Score Summary */}
            <div className="p-5 rounded-2xl bg-sentinel-950 border border-sentinel-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div className="space-y-1">
                <div className="text-xs font-mono text-slate-500 uppercase">Scenario Completed</div>
                <div className="text-lg font-extrabold text-slate-900 dark:text-white">
                  Final Score: {earnedPoints} / {scenario.maxPoints + (isDailyChallenge ? 50 : 0)} Points
                </div>
                <div className="text-xs text-slate-500 dark:text-slate-400">
                  {submittedOption?.isSafe
                    ? 'Great defensive instincts! Your progress and score have been recorded.'
                    : 'Review the expert steps above and try replaying to lock in the safe habit.'}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <button
                  onClick={handleReplay}
                  className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sentinel-900 border border-sentinel-700 text-xs font-semibold text-slate-700 dark:text-slate-200 hover:border-sky-500/40 transition"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Replay</span>
                </button>
                {onNextScenario && (
                  <button
                    onClick={onNextScenario}
                    className="inline-flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-sky-600 hover:bg-sky-500 text-white text-xs font-semibold transition"
                  >
                    <BookOpen className="w-3.5 h-3.5" />
                    <span>Next Scenario</span>
                  </button>
                )}
              </div>
            </div>

            {/* Newly Unlocked Badges */}
            {unlockedBadges.length > 0 && (
              <div className="p-4 rounded-2xl bg-emerald-500/10 border border-emerald-500/30 space-y-2">
                <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
                  <Award className="w-4 h-4" />
                  <span>Achievement Badge Unlocked!</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {unlockedBadges.map((b) => (
                    <div
                      key={b.id}
                      className="px-3 py-2 rounded-xl bg-sentinel-900 border border-emerald-500/30 text-xs"
                    >
                      <span className="font-bold text-slate-900 dark:text-white">{b.title}</span>{' '}
                      <span className="text-emerald-500 font-mono">+{b.xpBonus} XP</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
