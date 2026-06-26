import React from 'react';
import { Badges } from '../types';
import { BADGE_LABELS } from '../config';
import { StarIcon, FlowerIcon, SparkIcon, RibbonIcon } from './HandDrawnIcons';

interface BadgeCounterProps {
  badges: Badges;
}

export const BadgeCounter: React.FC<BadgeCounterProps> = ({ badges }) => {
  const getBadgeIcon = (key: string) => {
    switch (key) {
      case 'star':
        return <StarIcon size={15} strokeWidth={2.5} className="text-[#FFB07C]" />;
      case 'bloom':
        return <FlowerIcon size={15} strokeWidth={2.5} className="text-[#FF9292]" />;
      case 'spark':
        return <SparkIcon size={15} strokeWidth={2.5} className="text-[#4FD1C5]" />;
      case 'ribbon':
        return <RibbonIcon size={15} strokeWidth={2.5} className="text-[#B39DDB]" />;
      default:
        return null;
    }
  };

  return (
    <div className="flex flex-wrap gap-2.5 justify-end font-mono text-[11px]" aria-live="polite">
      {Object.entries(badges).map(([key, count]) => (
        <span
          key={key}
          className="px-3 py-1 rounded-full bg-white border-2 border-[#5D4037] text-[#5D4037] flex items-center gap-1.5 font-bold select-none animate-bounce-short soft-shadow"
          style={{
            animationDelay: `${Object.keys(badges).indexOf(key) * 120}ms`,
          }}
        >
          {getBadgeIcon(key)}
          <span>{BADGE_LABELS[key] || key}</span>
          <span className="font-extrabold text-[var(--accent)] font-mono">{count}</span>
        </span>
      ))}
    </div>
  );
};

interface ProgressBarProps {
  totalTasks: number;
  completedTasks: number;
  overallCompletedCount: number;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  totalTasks,
  completedTasks,
  overallCompletedCount,
}) => {
  const percentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);

  return (
    <div className="p-6 border-t-4 border-[#5D4037] bg-[var(--accent-soft)] rounded-b-[24px] select-none text-[#5D4037]">
      <p className="font-serif italic font-extrabold text-base mb-3 text-[#5D4037]">
        Task completion progress
      </p>
      
      <div className="h-4 bg-white rounded-full overflow-hidden mb-2.5 border-2 border-[#5D4037] p-[1.5px]">
        <div
          className="h-full rounded-full transition-all duration-500 ease-[cubic-bezier(0.4,0,0.2,1)]"
          style={{
            width: `${percentage}%`,
            background: 'var(--accent)',
            borderRight: percentage > 0 ? '2px solid #5D4037' : 'none',
          }}
        />
      </div>

      <div className="flex justify-between items-center text-[11px] font-bold text-[#8D6E63]">
        <span>{overallCompletedCount} tasks completed overall</span>
        <span className="font-extrabold font-mono text-[#5D4037]">{percentage}% completed</span>
      </div>
    </div>
  );
};
