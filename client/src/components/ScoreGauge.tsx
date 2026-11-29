import React from 'react';

interface ScoreGaugeProps {
  score: number;
  size?: 'sm' | 'md' | 'lg';
  showLabel?: boolean;
}

export const ScoreGauge: React.FC<ScoreGaugeProps> = ({
  score,
  size = 'md',
  showLabel = true,
}) => {
  const radius = 42;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (Math.max(0, Math.min(100, score)) / 100) * circumference;

  const getScoreDetails = (val: number) => {
    if (val >= 80) {
      return {
        label: 'Strong Match',
        strokeColor: '#EA580C', // Orange accent
        bgColor: '#FFEDD5',
        textColor: 'text-orange-600',
        badgeBg: 'bg-orange-50 text-orange-700 border-orange-200',
      };
    }
    if (val >= 60) {
      return {
        label: 'Moderate Alignment',
        strokeColor: '#D97706', // Amber
        bgColor: '#FEF3C7',
        textColor: 'text-amber-600',
        badgeBg: 'bg-amber-50 text-amber-700 border-amber-200',
      };
    }
    return {
      label: 'Needs Refinement',
      strokeColor: '#71717A', // Neutral gray
      bgColor: '#F4F4F5',
      textColor: 'text-neutral-700',
      badgeBg: 'bg-neutral-100 text-neutral-700 border-neutral-200',
    };
  };

  const details = getScoreDetails(score);

  const dim = size === 'sm' ? 'w-20 h-20' : size === 'lg' ? 'w-36 h-36' : 'w-28 h-28';
  const textScore = size === 'sm' ? 'text-xl' : size === 'lg' ? 'text-4xl' : 'text-3xl';

  return (
    <div className="flex flex-col items-center">
      <div className={`relative ${dim} flex items-center justify-center`}>
        <svg className="w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
          {/* Background track circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke="#E4E4E7"
            strokeWidth="7"
            fill="transparent"
          />
          {/* Progress circle */}
          <circle
            cx="50"
            cy="50"
            r={radius}
            stroke={details.strokeColor}
            strokeWidth="7"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
            strokeLinecap="round"
            fill="transparent"
            className="transition-all duration-1000 ease-out"
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className={`font-bold tracking-tight text-neutral-900 ${textScore}`}>
            {score}
          </span>
          <span className="text-[10px] text-neutral-500 font-medium">/ 100</span>
        </div>
      </div>

      {showLabel && (
        <div className="mt-3 text-center">
          <span
            className={`inline-block text-xs font-semibold px-2.5 py-0.5 rounded-full border ${details.badgeBg}`}
          >
            {details.label}
          </span>
        </div>
      )}
    </div>
  );
};
