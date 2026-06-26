import React from 'react';
import { X, AlertCircle } from 'lucide-react';
import { ActivityEntry, Category } from '../types';
import { CATEGORIES } from '../config';
import { CandyIcon, BriefcaseIcon, PencilIcon, FlowerIcon, SproutIcon, SparkIcon, CloudIcon } from './HandDrawnIcons';

interface ActivityPanelProps {
  isOpen: boolean;
  onClose: () => void;
  activity: ActivityEntry[];
}

export const ActivityPanel: React.FC<ActivityPanelProps> = ({
  isOpen,
  onClose,
  activity,
}) => {
  const getCategoryDetails = (key: string): Category => {
    return CATEGORIES.find((c) => c.key === key) || { key: 'general', label: 'General', color: '#FFD1DC' };
  };

  const getCategoryIcon = (key: string, size = 12) => {
    const strokeWidth = 2.5;
    switch (key) {
      case 'work':
        return <BriefcaseIcon size={size} strokeWidth={strokeWidth} />;
      case 'study':
        return <PencilIcon size={size} strokeWidth={strokeWidth} />;
      case 'personal':
        return <FlowerIcon size={size} strokeWidth={strokeWidth} />;
      case 'health':
        return <SproutIcon size={size} strokeWidth={strokeWidth} />;
      default:
        return <CandyIcon size={size} strokeWidth={strokeWidth} />;
    }
  };

  const getDateLabel = (ts: number): string => {
    const d = new Date(ts);
    const today = new Date();
    
    const yesterday = new Date();
    yesterday.setDate(today.getDate() - 1);

    if (d.toDateString() === today.toDateString()) return 'Today';
    if (d.toDateString() === yesterday.toDateString()) return 'Yesterday';

    const diffTime = Math.abs(today.getTime() - d.getTime());
    const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
    
    if (diffDays < 7) {
      return d.toLocaleDateString(undefined, { weekday: 'long' });
    }
    return d.toLocaleDateString(undefined, { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Group activity entries by date label
  const groupedActivity: Record<string, ActivityEntry[]> = {};
  activity.forEach((entry) => {
    const label = getDateLabel(entry.timestamp);
    if (!groupedActivity[label]) {
      groupedActivity[label] = [];
    }
    groupedActivity[label].push(entry);
  });

  return (
    <div
      className={`fixed inset-0 bg-[#FFF9F2]/98 backdrop-blur-md px-6 py-8 overflow-y-auto z-50 transition-transform duration-300 ease-[cubic-bezier(0.4,0,0.2,1)] ${
        isOpen ? 'translate-x-0' : 'translate-x-full'
      }`}
      aria-label="Activity log"
    >
      <div className="max-w-[540px] mx-auto w-full text-[#5D4037]">
        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h2 className="font-extrabold text-2xl tracking-tight text-[#5D4037]">
            Activity History
          </h2>
          <button
            type="button"
            onClick={onClose}
            className="w-10 h-10 border-2 border-[#5D4037] rounded-full bg-white text-[#5D4037] hover:bg-[#FFD1DC] flex items-center justify-center cursor-pointer transition-all duration-200"
            aria-label="Close activity log"
          >
            <X className="w-5 h-5 stroke-[2.5]" />
          </button>
        </div>

        {/* Content list */}
        <div className="flex flex-col gap-6">
          {activity.length === 0 ? (
            <div className="text-center py-16 text-[#8D6E63]">
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-white border-2 border-[#5D4037] flex items-center justify-center">
                <CloudIcon size={26} strokeWidth={2.5} className="text-[#5D4037]" />
              </div>
              <p className="font-serif italic font-extrabold text-lg text-[#5D4037] mb-1">
                Your slate is clean and peaceful
              </p>
              <p className="text-xs font-bold text-[#8D6E63]">
                Your lovely goal history will appear here!
              </p>
            </div>
          ) : (
            Object.entries(groupedActivity).map(([dateLabel, entries]) => (
              <div key={dateLabel} className="flex flex-col gap-2.5">
                <h3 className="text-[10px] font-extrabold text-[#8D6E63] uppercase tracking-wider mb-1 px-1">
                  {dateLabel}
                </h3>
                
                <div className="flex flex-col gap-4">
                  {entries.map((entry) => {
                    const catDetails = getCategoryDetails(entry.category);
                    const formattedTime = new Date(entry.timestamp).toLocaleTimeString(undefined, {
                      hour: 'numeric',
                      minute: '2-digit',
                    });
                    const isDeleted = entry.action === 'deleted';

                    return (
                      <div
                        key={entry.id}
                        className="flex justify-between items-start gap-4 p-5 rounded-[24px] bg-white border-2 border-[#5D4037] shadow-sm hover:shadow-md transition-shadow duration-200"
                      >
                        <div className="min-w-0 flex-1">
                          <p className="text-sm font-extrabold text-[#5D4037] leading-normal break-words">
                            {entry.text}
                          </p>
                          <div className="flex items-center gap-2 mt-2.5 flex-wrap">
                            <span
                              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[10px] font-extrabold border-2 border-[#5D4037] shadow-sm uppercase tracking-wider"
                              style={{
                                background: catDetails.color,
                                color: '#5D4037',
                              }}
                            >
                              {getCategoryIcon(entry.category, 10)}
                              <span>{catDetails.label}</span>
                            </span>
                            <span className="text-[10px] font-mono font-bold text-[#8D6E63]">
                              {formattedTime}
                            </span>
                          </div>
                        </div>

                        <span
                          className={`text-[10px] font-extrabold shrink-0 self-center px-3 py-1.5 rounded-full font-mono border-2 border-[#5D4037] flex items-center gap-1 shadow-sm ${
                            isDeleted
                              ? 'bg-[#FFB7B2] text-[#5D4037]'
                              : 'bg-[#C1E1C1] text-[#5D4037]'
                          }`}
                        >
                          {isDeleted ? (
                            <>
                              <AlertCircle className="w-3.5 h-3.5 stroke-[2.5]" />
                              Deleted
                            </>
                          ) : (
                            <>
                              <SparkIcon size={12} strokeWidth={2.5} className="text-[#5D4037]" />
                              Completed
                            </>
                          )}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};
