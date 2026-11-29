import React from 'react';
import { SectionFeedback } from '../types/index.js';
import { CheckCircle2, AlertCircle, HelpCircle } from 'lucide-react';

interface SectionCardProps {
  title: string;
  feedback: SectionFeedback;
}

export const SectionCard: React.FC<SectionCardProps> = ({ title, feedback }) => {
  const getBadge = () => {
    switch (feedback.rating) {
      case 'Strong':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-neutral-900 text-white">
            <CheckCircle2 className="w-3 h-3 text-orange-400" />
            <span>Strong</span>
          </span>
        );
      case 'Needs Improvement':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-800 border border-amber-200">
            <AlertCircle className="w-3 h-3 text-amber-600" />
            <span>Needs Improvement</span>
          </span>
        );
      case 'Missing':
        return (
          <span className="inline-flex items-center gap-1 text-xs font-semibold px-2.5 py-0.5 rounded-full bg-neutral-100 text-neutral-600 border border-neutral-200">
            <HelpCircle className="w-3 h-3 text-neutral-400" />
            <span>Missing Section</span>
          </span>
        );
      default:
        return null;
    }
  };

  return (
    <div className="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm space-y-4 hover:border-neutral-300 transition-colors">
      <div className="flex items-center justify-between pb-3 border-b border-neutral-100">
        <h3 className="font-semibold text-neutral-900 text-base">{title}</h3>
        {getBadge()}
      </div>

      {feedback.strengths && feedback.strengths.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Identified Strengths
          </p>
          <ul className="space-y-1">
            {feedback.strengths.map((str, idx) => (
              <li key={idx} className="text-xs text-neutral-700 flex items-start gap-2">
                <span className="text-orange-500 font-bold mt-0.5">•</span>
                <span>{str}</span>
              </li>
            ))}
          </ul>
        </div>
      )}

      {feedback.suggestions && feedback.suggestions.length > 0 && (
        <div className="space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-wider text-neutral-400">
            Recommended Action
          </p>
          <ul className="space-y-1">
            {feedback.suggestions.map((sug, idx) => (
              <li key={idx} className="text-xs text-neutral-600 flex items-start gap-2">
                <span className="text-neutral-400 font-bold mt-0.5">→</span>
                <span>{sug}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
};
