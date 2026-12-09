import React from 'react';
import {
  AlertTriangle,
  ShieldCheck,
  Eye,
  PhoneCall,
  HelpCircle,
  Cpu,
  Sparkles,
  CheckCircle2,
  ExternalLink,
  LifeBuoy,
} from 'lucide-react';
import { ExpertAnalysis } from '../../types/news';

interface ExpertAnalysisPanelProps {
  analysis: ExpertAnalysis;
  compact?: boolean;
}

export const ExpertAnalysisPanel: React.FC<ExpertAnalysisPanelProps> = ({
  analysis,
  compact = false,
}) => {
  if (analysis.kind === 'tech_innovation') {
    return (
      <div className="space-y-4">
        <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-sky-500 dark:text-sky-400">
          <Sparkles className="w-4 h-4" />
          <span>Expert Analysis & Safety Guide — Technology & Innovation</span>
        </div>

        <div className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-2'} gap-4`}>
          <div className="p-4 rounded-2xl bg-sentinel-950/70 border border-sentinel-800 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-500 dark:text-sky-400">
              <Cpu className="w-4 h-4" />
              <span>1. What is the new technology?</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {analysis.whatIsTechnology}
            </p>
          </div>

          <div className="p-4 rounded-2xl bg-sentinel-950/70 border border-sentinel-800 space-y-1.5">
            <div className="flex items-center gap-2 text-xs font-bold text-indigo-500 dark:text-indigo-400">
              <HelpCircle className="w-4 h-4" />
              <span>2. How does it work?</span>
            </div>
            <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {analysis.howItWorks}
            </p>
          </div>
        </div>

        <div className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-3'} gap-4`}>
          <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
              <CheckCircle2 className="w-4 h-4" />
              <span>3. Benefits for Ordinary People</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              {analysis.benefitsForPeople.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-emerald-500 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400">
              <AlertTriangle className="w-4 h-4" />
              <span>4. Possible Risks</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              {analysis.possibleRisks.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-amber-500 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="p-4 rounded-2xl bg-sky-500/5 border border-sky-500/20 space-y-2">
            <div className="flex items-center gap-2 text-xs font-bold text-sky-600 dark:text-sky-400">
              <ShieldCheck className="w-4 h-4" />
              <span>5. Safe & Responsible Use</span>
            </div>
            <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
              {analysis.safeResponsibleUse.map((item, idx) => (
                <li key={idx} className="flex items-start gap-2">
                  <span className="text-sky-500 font-bold">•</span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-rose-500 dark:text-rose-400">
        <ShieldCheck className="w-4 h-4" />
        <span>Expert Analysis & Safety Guide — Fraud & Threat Breakdown</span>
      </div>

      <div className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-2'} gap-4`}>
        <div className="p-4 rounded-2xl bg-sentinel-950/70 border border-sentinel-800 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold text-sky-500 dark:text-sky-400">
            <HelpCircle className="w-4 h-4" />
            <span>1. What actually happened?</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {analysis.whatHappened}
          </p>
        </div>

        <div className="p-4 rounded-2xl bg-sentinel-950/70 border border-sentinel-800 space-y-1.5">
          <div className="flex items-center gap-2 text-xs font-bold text-indigo-500 dark:text-indigo-400">
            <AlertTriangle className="w-4 h-4" />
            <span>2. How did the fraud/threat take place?</span>
          </div>
          <p className="text-xs sm:text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
            {analysis.howItTookPlace}
          </p>
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-2'} gap-4`}>
        <div className="p-4 rounded-2xl bg-amber-500/5 border border-amber-500/20 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-amber-600 dark:text-amber-400">
            <Eye className="w-4 h-4" />
            <span>3. Warning Signs to Watch For</span>
          </div>
          <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
            {analysis.warningSigns.map((sign, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-amber-500 font-bold">•</span>
                <span>{sign}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-2xl bg-emerald-500/5 border border-emerald-500/20 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-emerald-600 dark:text-emerald-400">
            <ShieldCheck className="w-4 h-4" />
            <span>4. How to Protect Yourself</span>
          </div>
          <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
            {analysis.howToProtect.map((tip, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-emerald-500 font-bold">•</span>
                <span>{tip}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className={`grid grid-cols-1 ${compact ? '' : 'md:grid-cols-2'} gap-4`}>
        <div className="p-4 rounded-2xl bg-rose-500/5 border border-rose-500/20 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-rose-600 dark:text-rose-400">
            <LifeBuoy className="w-4 h-4" />
            <span>5. What to Do If You Become a Victim</span>
          </div>
          <ul className="space-y-1.5 text-xs text-slate-700 dark:text-slate-300">
            {analysis.whatIfVictim.map((step, idx) => (
              <li key={idx} className="flex items-start gap-2">
                <span className="text-rose-500 font-bold">{idx + 1}.</span>
                <span>{step}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-4 rounded-2xl bg-sky-500/5 border border-sky-500/20 space-y-2">
          <div className="flex items-center gap-2 text-xs font-bold text-sky-600 dark:text-sky-400">
            <PhoneCall className="w-4 h-4" />
            <span>6. Official Authorities & Reporting Platforms</span>
          </div>
          <div className="space-y-2">
            {analysis.officialContacts.map((contact, idx) => (
              <div
                key={idx}
                className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-sentinel-900/70 border border-sentinel-800 text-xs"
              >
                <div>
                  <div className="font-semibold text-slate-900 dark:text-white">{contact.name}</div>
                  <div className="text-[11px] text-slate-500 dark:text-slate-400">{contact.detail}</div>
                </div>
                {contact.url && (
                  <a
                    href={contact.url}
                    target={contact.url.startsWith('http') ? '_blank' : undefined}
                    rel={contact.url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-lg bg-sky-500/15 text-sky-600 dark:text-sky-400 font-semibold hover:bg-sky-500/25 transition shrink-0"
                  >
                    <span>Open</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
