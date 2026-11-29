import React, { useState } from 'react';
import { BulletPointImprovement } from '../types/index.js';
import { Copy, Check, ArrowRight, Lightbulb } from 'lucide-react';

interface BulletComparisonProps {
  bullet: BulletPointImprovement;
  index: number;
}

export const BulletComparison: React.FC<BulletComparisonProps> = ({ bullet, index }) => {
  const [copied, setCopied] = useState(false);

  const handleCopy = () => {
    navigator.clipboard.writeText(bullet.improved);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div className="bg-white border border-neutral-200/80 rounded-xl p-5 shadow-sm space-y-4">
      <div className="flex items-center justify-between">
        <span className="text-xs font-semibold px-2 py-0.5 rounded bg-neutral-100 text-neutral-600 border border-neutral-200">
          Bullet #{index + 1}
        </span>
        <button
          onClick={handleCopy}
          className="inline-flex items-center gap-1.5 text-xs font-medium px-3 py-1.5 rounded-lg border border-neutral-200 hover:border-neutral-300 hover:bg-neutral-50 text-neutral-700 transition-colors"
          title="Copy rewritten bullet"
        >
          {copied ? (
            <>
              <Check className="w-3.5 h-3.5 text-green-600" />
              <span className="text-green-700 font-semibold">Copied!</span>
            </>
          ) : (
            <>
              <Copy className="w-3.5 h-3.5 text-neutral-500" />
              <span>Copy Rewrite</span>
            </>
          )}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        {/* Original Bullet */}
        <div className="p-3.5 bg-neutral-50 rounded-lg border border-neutral-200/70">
          <p className="text-[11px] font-semibold uppercase tracking-wider text-neutral-400 mb-1.5">
            Original Resume Bullet
          </p>
          <p className="text-sm text-neutral-600 line-through decoration-neutral-300 leading-relaxed">
            {bullet.original}
          </p>
        </div>

        {/* Improved Bullet */}
        <div className="p-3.5 bg-orange-50/40 rounded-lg border border-orange-200/70">
          <div className="flex items-center justify-between mb-1.5">
            <p className="text-[11px] font-semibold uppercase tracking-wider text-orange-700">
              Suggested Rewrite
            </p>
            <span className="text-[10px] text-orange-600 font-medium">Impact & Metrics</span>
          </div>
          <p className="text-sm font-medium text-neutral-900 leading-relaxed">
            {bullet.improved}
          </p>
        </div>
      </div>

      {/* Explanation */}
      <div className="flex items-start gap-2 pt-2 border-t border-neutral-100 text-xs text-neutral-600">
        <Lightbulb className="w-4 h-4 text-orange-500 shrink-0 mt-0.5" />
        <p className="leading-relaxed">
          <strong className="text-neutral-800">Why this helps: </strong>
          {bullet.explanation}
        </p>
      </div>
    </div>
  );
};
