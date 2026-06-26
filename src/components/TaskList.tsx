import React from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Trash2, Check } from 'lucide-react';
import { Task, Category } from '../types';
import { CATEGORIES, FILTER_CATEGORIES, StatusFilter } from '../config';
import {
  CandyIcon,
  BriefcaseIcon,
  PencilIcon,
  FlowerIcon,
  SproutIcon,
  CloudIcon,
} from './HandDrawnIcons';

interface TaskListProps {
  tasks: Task[];
  selectedCategory: string;
  setSelectedCategory: (cat: string) => void;
  statusFilter: StatusFilter;
  setStatusFilter: (status: StatusFilter) => void;
  onToggleTask: (id: string) => void;
  onDeleteTask: (id: string) => void;
  onClearCompleted: () => void;
  onOpenActivity: () => void;
}

export const TaskList: React.FC<TaskListProps> = ({
  tasks,
  selectedCategory,
  setSelectedCategory,
  statusFilter,
  setStatusFilter,
  onToggleTask,
  onDeleteTask,
  onClearCompleted,
  onOpenActivity,
}) => {
  // Filter logic
  const filteredTasks = tasks.filter((task) => {
    const matchesCategory = selectedCategory === 'all' || task.category === selectedCategory;
    const matchesStatus =
      statusFilter === 'all' ||
      (statusFilter === 'active' && !task.completed) ||
      (statusFilter === 'completed' && task.completed);
    return matchesCategory && matchesStatus;
  });

  const completedCount = tasks.filter((t) => t.completed).length;

  const getCategoryDetails = (key: string): Category => {
    return CATEGORIES.find((c) => c.key === key) || { key: 'general', label: 'General', color: '#FFD1DC' };
  };

  const getCategoryIcon = (key: string, size = 18) => {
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
    <div className="w-full flex flex-col">
      {/* Category Filters (Mobile Only) */}
      <div className="px-6 pt-5 lg:hidden select-none">
        <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#8D6E63] mb-2 px-1">
          Filter by Category
        </p>
        <div className="flex gap-2.5 overflow-x-auto pb-3.5 no-scrollbar">
          {FILTER_CATEGORIES.map((cat) => {
            const isActive = selectedCategory === cat.key;
            return (
              <button
                key={cat.key}
                type="button"
                onClick={() => setSelectedCategory(cat.key)}
                className={`whitespace-nowrap inline-flex items-center gap-1.5 px-4.5 py-2 rounded-full border-2 border-[#5D4037] text-xs font-bold cursor-pointer transition-all duration-200 hover:-translate-y-0.5 ${
                  isActive
                    ? 'bg-[#FFD1DC] text-[#5D4037] soft-shadow'
                    : 'bg-white text-[#8D6E63] hover:text-[#5D4037]'
                }`}
              >
                <span
                  className="w-2.5 h-2.5 rounded-full border border-[#5D4037]"
                  style={{ background: cat.color }}
                />
                {cat.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Status Filters */}
      <div className="px-6 pt-5 pb-5 border-b-2 border-[#5D4037]">
        <div className="flex gap-2 bg-[var(--accent-soft)] p-1.5 rounded-full border-2 border-[#5D4037]">
          {(['all', 'active', 'completed'] as StatusFilter[]).map((filter) => {
            const isActive = statusFilter === filter;
            const label = filter === 'all' ? 'All Goals' : filter === 'active' ? 'Active' : 'Completed';
            return (
              <button
                key={filter}
                type="button"
                onClick={() => setStatusFilter(filter)}
                className={`flex-1 text-center py-2 px-3 rounded-full text-xs font-bold transition-all duration-200 cursor-pointer border-2 ${
                  isActive
                    ? 'bg-white text-[#5D4037] border-[#5D4037] soft-shadow scale-100'
                    : 'border-transparent text-[#8D6E63] hover:text-[#5D4037]'
                }`}
              >
                {label}
              </button>
            );
          })}
        </div>
      </div>

      {/* Tasks Render Grid */}
      <ul className="px-6 py-6 grid grid-cols-1 md:grid-cols-2 gap-5 max-h-[460px] overflow-y-auto no-scrollbar">
        <AnimatePresence mode="popLayout">
          {filteredTasks.length === 0 ? (
            <motion.li
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              key="empty-state"
              className="py-14 text-center text-[#8D6E63] col-span-full"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-white border-2 border-[#5D4037] flex items-center justify-center shadow-sm">
                <CloudIcon size={26} strokeWidth={2.5} className="text-[#5D4037] animate-pulse" />
              </div>
              <h3 className="font-serif italic font-bold text-lg text-[#5D4037] mb-1">
                {statusFilter === 'all' && tasks.length === 0
                  ? 'Nothing here yet'
                  : statusFilter === 'active'
                  ? 'All caught up'
                  : 'No completed goals'}
              </h3>
              <p className="text-xs max-w-xs mx-auto leading-relaxed text-[#8D6E63] font-bold">
                {statusFilter === 'all' && tasks.length === 0
                  ? 'Add your first goal above whenever you are ready.'
                  : statusFilter === 'active'
                  ? 'Nothing active right now. Enjoy the peaceful calm!'
                  : 'Your first checkmark will feel lovely.'}
              </p>
            </motion.li>
          ) : (
            filteredTasks.map((task) => {
              const catDetails = getCategoryDetails(task.category);
              const formattedTime = new Date(task.createdAt).toLocaleTimeString(undefined, {
                hour: 'numeric',
                minute: '2-digit',
              });

              return (
                <motion.li
                  layout
                  initial={{ opacity: 0, y: -10, scale: 0.98 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, x: 15, scale: 0.95 }}
                  transition={{ type: 'spring', stiffness: 500, damping: 30 }}
                  key={task.id}
                  className={`flex flex-col gap-3.5 p-5 rounded-[24px] border-4 border-[#5D4037] transition-all duration-300 relative overflow-hidden ${
                    task.completed
                      ? 'bg-[#C1E1C1] opacity-80'
                      : 'bg-white soft-shadow hover:soft-shadow-hover hover:-translate-y-0.5'
                  }`}
                >
                  {/* Category Tag & Action Row */}
                  <div className="flex justify-between items-center gap-2 select-none">
                    <span
                      className="inline-flex items-center gap-1.5 text-[10px] font-extrabold px-3.5 py-1 rounded-full uppercase tracking-wider font-sans border-2 border-[#5D4037] shadow-sm"
                      style={{
                        background: catDetails.color,
                        color: '#5D4037',
                      }}
                    >
                      <span className="opacity-90">
                        {getCategoryIcon(task.category, 12)}
                      </span>
                      <span>{catDetails.label}</span>
                    </span>
                    
                    <div className="flex items-center gap-1.5">
                      {/* Checkbox button */}
                      <button
                        type="button"
                        onClick={() => onToggleTask(task.id)}
                        className={`w-7 h-7 rounded-xl border-2 border-[#5D4037] flex items-center justify-center cursor-pointer transition-all duration-200 ${
                          task.completed
                            ? 'bg-[#5D4037] text-white'
                            : 'bg-white hover:bg-[var(--accent-soft)] hover:scale-105'
                        }`}
                        aria-label={task.completed ? 'Mark task incomplete' : 'Mark task complete'}
                      >
                        {task.completed ? (
                          <Check className="w-4 h-4 text-white stroke-[3.5]" />
                        ) : (
                          <div className="w-1.5 h-1.5 rounded-full bg-[#5D4037]" />
                        )}
                      </button>

                      {/* Delete button */}
                      <button
                        type="button"
                        onClick={() => onDeleteTask(task.id)}
                        className="w-7 h-7 rounded-xl border-none bg-transparent hover:bg-red-50 text-[#8D6E63] hover:text-[#5D4037] flex items-center justify-center cursor-pointer transition-all duration-200"
                        aria-label="Delete task"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Task Content Text */}
                  <p
                    className={`text-[15px] font-extrabold leading-snug break-words text-[#5D4037] flex-1 ${
                      task.completed ? 'line-through text-[#8D6E63] opacity-60 font-semibold' : ''
                    }`}
                  >
                    {task.text}
                  </p>

                  {/* Footer Stats Row inside card */}
                  <div className="flex justify-between items-center mt-1.5 border-t-2 border-[#5D4037]/20 pt-2.5 select-none">
                    <span className={`text-[10px] font-mono font-bold ${task.completed ? 'text-[#5D4037]' : 'text-[#8D6E63]'}`}>
                      {task.completed ? 'Completed ✨' : formattedTime}
                    </span>
                    <span className="text-[#8D6E63]">
                      {getCategoryIcon(task.category, 16)}
                    </span>
                  </div>
                </motion.li>
              );
            })
          )}
        </AnimatePresence>
      </ul>

      {/* Footer Row */}
      <div className="flex flex-wrap justify-between items-center gap-3 px-6 py-4.5 border-t-2 border-[var(--border)] select-none">
        <p className="text-xs font-bold text-[#8D6E63]">
          {completedCount} completed
        </p>
        <div className="flex gap-4 items-center flex-wrap">
          <button
            type="button"
            onClick={onClearCompleted}
            className="bg-transparent border-none text-[var(--rose)] hover:text-red-600 font-extrabold text-xs cursor-pointer transition-colors duration-200"
            style={{ color: 'var(--accent)' }}
          >
            Clear completed
          </button>
          <button
            type="button"
            onClick={onOpenActivity}
            className="text-[var(--ink)] text-xs font-extrabold border-b-2 border-[#5D4037] hover:text-[var(--secondary)] pb-0.5 cursor-pointer transition-all duration-200"
          >
            View activity
          </button>
        </div>
      </div>
    </div>
  );
};
