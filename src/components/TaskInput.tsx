import React, { useState } from 'react';
import { CATEGORIES } from '../config';
import { CandyIcon, BriefcaseIcon, PencilIcon, FlowerIcon, SproutIcon } from './HandDrawnIcons';

interface TaskInputProps {
  onAddTask: (text: string, category: string) => void;
}

export const TaskInput: React.FC<TaskInputProps> = ({ onAddTask }) => {
  const [text, setText] = useState('');
  const [currentCatIndex, setCurrentCatIndex] = useState(0);
  const [errorShake, setErrorShake] = useState(false);

  const activeCategory = CATEGORIES[currentCatIndex];

  const handleCycleCategory = () => {
    setCurrentCatIndex((prev) => (prev + 1) % CATEGORIES.length);
  };

  const handleAdd = () => {
    const trimmed = text.trim();
    if (!trimmed) {
      setErrorShake(true);
      setTimeout(() => setErrorShake(false), 400);
      return;
    }
    onAddTask(trimmed, activeCategory.key);
    setText('');
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  };

  const getCategoryIcon = (key: string, size = 20) => {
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

  return (
    <div className="flex flex-col gap-3.5">
      <div className="flex flex-col sm:flex-row gap-4 items-stretch sm:items-center w-full">
        <div className="flex-1 flex gap-3.5 items-center">
          {/* Category Selector with thick border and soft rounded edges */}
          <button
            type="button"
            onClick={handleCycleCategory}
            className="w-12 h-12 rounded-full border-2 border-[#5D4037] bg-white flex items-center justify-center hover:scale-105 active:scale-95 transition-all duration-200 cursor-pointer shrink-0 relative overflow-hidden text-[#5D4037]"
            title={`Active Category: ${activeCategory.label}. Click to cycle.`}
            aria-label={`Select category. Current is ${activeCategory.label}. Click to change.`}
          >
            <div className="relative z-10">
              {getCategoryIcon(activeCategory.key)}
            </div>
            <div
              className="absolute inset-0 opacity-20"
              style={{ background: activeCategory.color }}
            />
          </button>
          
          {/* Input field with thick border and soft rounded edges */}
          <input
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
            onKeyDown={handleKeyDown}
            maxLength={200}
            placeholder="Write a cozy goal..."
            className={`flex-1 h-12 px-5 rounded-full border-2 border-[#5D4037] bg-white text-[#5D4037] text-[15px] font-bold focus:outline-none focus:ring-4 focus:ring-[rgba(93,64,55,0.06)] transition-all duration-200 placeholder:text-[#8D6E63]/60 placeholder:font-bold ${
              errorShake ? 'animate-shake border-red-400 ring-4 ring-red-100' : ''
            }`}
            aria-label="New task input"
          />
        </div>
        
        {/* Soft rounded Add button with lovely transition */}
        <button
          type="button"
          onClick={handleAdd}
          className="h-12 px-8 rounded-full border-2 border-[#5D4037] bg-[#FDFD96] text-[#5D4037] font-extrabold text-sm soft-shadow hover:bg-white active:scale-95 transition-all duration-200 cursor-pointer shrink-0 select-none"
        >
          Add Goal
        </button>
      </div>

      {/* Helper tag displaying active category */}
      <div className="flex items-center gap-2 text-xs text-[#8D6E63] font-bold px-1 select-none">
        <span>Active category:</span>
        <span
          className="inline-flex items-center gap-1.5 px-3.5 py-1 rounded-full text-[10px] font-extrabold text-[#5D4037] border-2 border-[#5D4037] shadow-sm uppercase tracking-wider transition-colors duration-300"
          style={{ background: activeCategory.color }}
        >
          {getCategoryIcon(activeCategory.key, 10)}
          <span>{activeCategory.label}</span>
        </span>
      </div>
    </div>
  );
};
