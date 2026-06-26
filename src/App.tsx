import React, { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { History } from 'lucide-react';
import { Task, ActivityEntry, Badges, Stats, ThemeName } from './types';
import { THEMES, STORAGE_KEYS, PRODUCTIVITY_TIPS } from './config';
import { ThemeSelector } from './components/ThemeSelector';
import { ProgressBar } from './components/StatsProgress';
import { TaskInput } from './components/TaskInput';
import { TaskList } from './components/TaskList';
import { ActivityPanel } from './components/ActivityPanel';
import {
  PawIcon,
  HouseIcon,
  CandyIcon,
  BriefcaseIcon,
  PencilIcon,
  FlowerIcon,
  SproutIcon,
  CloudIcon,
  MugIcon,
  TeddyIcon,
  HeartIcon,
  StarIcon,
} from './components/HandDrawnIcons';

export default function App() {
  // Load initial state safely from localStorage
  const [tasks, setTasks] = useState<Task[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.tasks);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [activity, setActivity] = useState<ActivityEntry[]>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.activity);
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [badges, setBadges] = useState<Badges>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.badges);
      return saved ? JSON.parse(saved) : { star: 0, bloom: 0, spark: 0, ribbon: 0 };
    } catch {
      return { star: 0, bloom: 0, spark: 0, ribbon: 0 };
    }
  });

  const [stats, setStats] = useState<Stats>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.stats);
      return saved ? JSON.parse(saved) : { totalCompleted: 0 };
    } catch {
      return { totalCompleted: 0 };
    }
  });

  const [currentTheme, setCurrentTheme] = useState<ThemeName>(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEYS.theme);
      return (saved as ThemeName) || 'sakura';
    } catch {
      return 'sakura';
    }
  });

  // UI state
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [statusFilter, setStatusFilter] = useState<'all' | 'active' | 'completed'>('all');
  const [isActivityOpen, setIsActivityOpen] = useState(false);
  const [greeting, setGreeting] = useState('Good morning, Sunny');
  const [dailyNote, setDailyNote] = useState('');

  // Synchronize state changes to localStorage
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.tasks, JSON.stringify(tasks));
      localStorage.setItem(STORAGE_KEYS.activity, JSON.stringify(activity));
      localStorage.setItem(STORAGE_KEYS.badges, JSON.stringify(badges));
      localStorage.setItem(STORAGE_KEYS.stats, JSON.stringify(stats));
    } catch (e) {
      console.error('Error saving state to local storage:', e);
    }
  }, [tasks, activity, badges, stats]);

  // Synchronize theme choice to localStorage and change document body background
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.theme, currentTheme);
      document.body.style.backgroundColor = THEMES[currentTheme].canvas;
    } catch (e) {
      console.error('Error saving theme to local storage:', e);
    }
  }, [currentTheme]);

  // Rotate greeting and daily tips on load
  useEffect(() => {
    const hours = new Date().getHours();
    if (hours < 12) {
      setGreeting('Good morning, Sunny');
    } else if (hours < 18) {
      setGreeting('Good afternoon, Sunny');
    } else {
      setGreeting('Good evening, Sunny');
    }

    const today = new Date();
    const index = (today.getDay() + today.getDate()) % PRODUCTIVITY_TIPS.length;
    setDailyNote(PRODUCTIVITY_TIPS[index]);
  }, []);

  // Theme details
  const activeTheme = THEMES[currentTheme];

  // Helper styles for root custom properties
  const themeStyle = {
    '--canvas': activeTheme.canvas,
    '--accent': activeTheme.accent,
    '--accent-light': activeTheme.accentLight,
    '--accent-soft': activeTheme.accentSoft,
    '--blush': activeTheme.blush,
    '--rose': activeTheme.rose,
    '--peach': activeTheme.peach,
    '--mint': activeTheme.mint,
    '--ink': activeTheme.ink,
    '--secondary': activeTheme.secondary,
    '--border': activeTheme.border,
  } as React.CSSProperties;

  // Add Task handler
  const handleAddTask = (text: string, category: string) => {
    const newTask: Task = {
      id: crypto.randomUUID(),
      text,
      category,
      completed: false,
      createdAt: Date.now(),
    };
    setTasks((prev) => [newTask, ...prev]);
  };

  // Toggle Task Handler
  const handleToggleTask = (id: string) => {
    setTasks((prev) =>
      prev.map((task) => {
        if (task.id !== id) return task;

        const updatedCompleted = !task.completed;

        if (updatedCompleted) {
          // Task is newly completed - award a random badge and add log
          const badgeKeys: Array<keyof Badges> = ['star', 'bloom', 'spark', 'ribbon'];
          const randomBadge = badgeKeys[Math.floor(Math.random() * badgeKeys.length)];

          setBadges((b) => ({ ...b, [randomBadge]: b[randomBadge] + 1 }));
          setStats((s) => ({ totalCompleted: s.totalCompleted + 1 }));

          const newLog: ActivityEntry = {
            id: crypto.randomUUID(),
            text: task.text,
            category: task.category,
            action: 'completed',
            timestamp: Date.now(),
          };
          setActivity((act) => [newLog, ...act]);
        }

        return { ...task, completed: updatedCompleted };
      })
    );
  };

  // Delete Task Handler
  const handleDeleteTask = (id: string) => {
    const taskToDelete = tasks.find((t) => t.id === id);
    if (taskToDelete) {
      const newLog: ActivityEntry = {
        id: crypto.randomUUID(),
        text: taskToDelete.text,
        category: taskToDelete.category,
        action: 'deleted',
        timestamp: Date.now(),
      };
      setActivity((act) => [newLog, ...act]);
    }
    setTasks((prev) => prev.filter((t) => t.id !== id));
  };

  // Clear Completed Handler
  const handleClearCompleted = () => {
    setTasks((prev) => prev.filter((t) => !t.completed));
  };

  const activeCount = tasks.filter((t) => !t.completed).length;
  const totalCount = tasks.length;
  const completionPercent = totalCount === 0 ? 0 : Math.round(((totalCount - activeCount) / totalCount) * 100);

  const getCategoryIcon = (key: string, size = 18) => {
    const strokeWidth = 2.5;
    switch (key) {
      case 'all':
        return <HouseIcon size={size} strokeWidth={strokeWidth} />;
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

  const getHappinessVibe = (pct: number): string => {
    if (pct === 100) return 'Fully Bloomed';
    if (pct >= 80) return 'Shining Bright';
    if (pct >= 50) return 'Great Progress';
    if (pct >= 20) return 'Growing Well';
    return 'Starting Fresh';
  };

  return (
    <div
      style={themeStyle}
      className="min-h-screen bg-[var(--canvas)] transition-colors duration-300 relative pb-24 pt-6 lg:pt-10 px-4 sm:px-6 lg:px-8 font-sans"
    >
      {/* Decorative Pastel Drifting Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
        <motion.div
          animate={{
            x: [0, 20, -10, 0],
            y: [0, -30, 20, 0],
            scale: [1, 1.1, 0.95, 1],
          }}
          transition={{
            duration: 16,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute w-64 h-64 rounded-full opacity-[0.15] blur-2xl"
          style={{
            background: activeTheme.accent,
            top: '8%',
            left: '6%',
          }}
        />
        <motion.div
          animate={{
            x: [0, -25, 15, 0],
            y: [0, 25, -20, 0],
            scale: [1, 0.95, 1.08, 1],
          }}
          transition={{
            duration: 20,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="absolute w-72 h-72 rounded-full opacity-[0.16] blur-2xl"
          style={{
            background: activeTheme.blush,
            top: '15%',
            right: '4%',
          }}
        />
      </div>

      {/* Main Responsive Split Grid Layout */}
      <div className="relative z-10 max-w-6xl mx-auto flex flex-col lg:flex-row gap-8 min-h-[calc(100vh-120px)] items-stretch">
        
        {/* SIDEBAR NAVIGATION - Artistic Flair Pink/Accent Background & Thick Border */}
        <aside className="w-full lg:w-68 flex flex-col gap-6 bg-[var(--accent)] border-4 border-[#5D4037] rounded-[40px] p-6 lg:p-8 shrink-0 soft-shadow select-none">
          {/* Logo Brand area */}
          <div className="flex items-center gap-3 px-1 select-none text-[#5D4037]">
            <div className="w-11 h-11 bg-white border-2 border-[#5D4037] rounded-2xl flex items-center justify-center text-xl shadow-sm select-none">
              <PawIcon size={22} strokeWidth={2.5} />
            </div>
            <span className="text-2xl font-bold tracking-tight text-[#5D4037]">
              Mellow App
            </span>
          </div>
          
          {/* Category Navigation Links (Visible on desktop) */}
          <div className="hidden lg:flex flex-col gap-3">
            <p className="text-[10px] font-extrabold uppercase tracking-wider text-[#5D4037]/70 mb-1 px-1">
              Categories
            </p>
            {[
              { key: 'all', label: 'All Goals' },
              { key: 'general', label: 'General' },
              { key: 'work', label: 'Work' },
              { key: 'study', label: 'Study' },
              { key: 'personal', label: 'Personal' },
              { key: 'health', label: 'Health' },
            ].map((cat) => {
              const isActive = selectedCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setSelectedCategory(cat.key)}
                  className={`flex items-center gap-3.5 p-3.5 rounded-full font-bold text-sm cursor-pointer transition-all duration-200 select-none border-2 border-[#5D4037] ${
                    isActive
                      ? 'bg-white text-[#5D4037] soft-shadow -translate-y-0.5'
                      : 'bg-white/40 hover:bg-white text-[#5D4037] hover:shadow-sm'
                  }`}
                >
                  <span className="opacity-95 text-[#5D4037]">
                    {getCategoryIcon(cat.key, 18)}
                  </span>
                  <span>{cat.label}</span>
                </button>
              );
            })}
          </div>

          {/* Daily Goal Progress block (Visible in sidebar on desktop) */}
          <div className="hidden lg:block mt-auto p-5 bg-white/40 border-2 border-[#5D4037] rounded-[30px] text-center select-none">
            <div className="flex items-center justify-center gap-1.5 mb-2.5 text-[#5D4037]">
              <StarIcon size={14} strokeWidth={2.5} />
              <p className="text-[10px] font-extrabold uppercase tracking-wider">
                Daily Goal
              </p>
            </div>
            <div className="w-full bg-white h-3.5 rounded-full overflow-hidden mb-2 border-2 border-[#5D4037] p-[1.5px]">
              <div
                className="h-full transition-all duration-500 rounded-full"
                style={{
                  width: `${completionPercent}%`,
                  background: '#5D4037',
                }}
              />
            </div>
            <p className="text-[10px] font-bold text-[#5D4037] font-mono">
              {totalCount - activeCount} of {totalCount} goals met
            </p>
          </div>
        </aside>

        {/* MAIN CONTENT VIEW - Geometric Balance Style */}
        <main className="flex-1 flex flex-col gap-6 lg:gap-8">
          
          {/* Header Section */}
          <header className="flex flex-col sm:flex-row justify-between items-start sm:items-center bg-white rounded-[40px] p-6 border-4 border-[#5D4037] soft-shadow gap-4 select-none">
            <div>
              <h1 className="text-3xl font-extrabold text-[#5D4037] select-none tracking-tight">
                {greeting}! ☀️
              </h1>
              <p className="text-[#8D6E63] text-sm font-semibold mt-1">
                {activeCount === 0 && tasks.length > 0
                  ? 'Your board is beautifully finished — relax and reflect.'
                  : activeCount === 0
                  ? 'Your list is empty and peaceful.'
                  : `You have ${activeCount} goal${activeCount === 1 ? '' : 's'} today. Let\'s make it wonderful.`}
              </p>
            </div>
            <div className="flex gap-4 items-center self-end sm:self-auto select-none">
              <ThemeSelector
                currentTheme={currentTheme}
                onThemeChange={(theme) => setCurrentTheme(theme)}
              />
              <div className="w-12 h-12 rounded-full border-2 border-[#5D4037] overflow-hidden bg-white/60 flex items-center justify-center text-[#5D4037] shadow-sm select-none">
                <CloudIcon size={22} strokeWidth={2.5} />
              </div>
            </div>
          </header>

          {/* Daily Note / Tip Card */}
          <section className="relative overflow-hidden rounded-[30px] bg-[var(--accent-soft)] border-2 border-[#5D4037] p-6 select-none shadow-sm flex items-center gap-4">
            <div className="w-11 h-11 bg-white rounded-full border-2 border-[#5D4037] flex items-center justify-center text-[#5D4037] shrink-0 select-none shadow-sm">
              <MugIcon size={20} strokeWidth={2.5} />
            </div>
            <div>
              <span className="block text-[10px] font-extrabold text-[#8D6E63] uppercase tracking-wider mb-0.5">
                Daily Note
              </span>
              <p className="font-serif italic font-bold text-base text-[#5D4037] leading-relaxed select-none">
                &ldquo;{dailyNote}&rdquo;
              </p>
            </div>
          </section>

          {/* Input Card */}
          <section className="bg-white rounded-[30px] p-6 border-2 border-[#5D4037]">
            <TaskInput onAddTask={handleAddTask} />
          </section>

          {/* Task List and Progress Card */}
          <section className="bg-white rounded-[40px] border-4 border-[#5D4037] soft-shadow flex flex-col overflow-hidden">
            <TaskList
              tasks={tasks}
              selectedCategory={selectedCategory}
              setSelectedCategory={setSelectedCategory}
              statusFilter={statusFilter}
              setStatusFilter={setStatusFilter}
              onToggleTask={handleToggleTask}
              onDeleteTask={handleDeleteTask}
              onClearCompleted={handleClearCompleted}
              onOpenActivity={() => setIsActivityOpen(true)}
            />
            <ProgressBar
              totalTasks={tasks.length}
              completedTasks={tasks.filter((t) => t.completed).length}
              overallCompletedCount={stats.totalCompleted}
            />
          </section>

          {/* Quick Stats Footer Bar */}
          <footer className="flex flex-col sm:flex-row gap-4 select-none">
            <div className="flex-grow bg-[#C1E1C1] rounded-[30px] border-2 border-[#5D4037] p-5 flex items-center gap-4 shadow-sm text-[#5D4037]">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-[#5D4037] border-2 border-[#5D4037] select-none">
                <TeddyIcon size={24} strokeWidth={2} />
              </div>
              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-wider opacity-85">Completed Overall</p>
                <p className="font-extrabold font-mono text-base">{stats.totalCompleted} Goals</p>
              </div>
            </div>
            
            <div className="flex-grow bg-[#B2E2F2] rounded-[30px] border-2 border-[#5D4037] p-5 flex items-center gap-4 shadow-sm text-[#5D4037]">
              <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center shadow-sm text-[#5D4037] border-2 border-[#5D4037] select-none">
                <HeartIcon size={22} strokeWidth={2} />
              </div>
              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-wider opacity-85">Growth Stage</p>
                <p className="font-extrabold text-sm sm:text-base">{getHappinessVibe(completionPercent)}</p>
              </div>
            </div>
            
            <button
              type="button"
              onClick={() => setIsActivityOpen(true)}
              className="flex-grow sm:flex-grow-0 sm:px-8 bg-[#FFD1DC] text-[#5D4037] rounded-full font-bold text-sm hover:bg-white border-2 border-[#5D4037] soft-shadow active:scale-95 transition-all duration-200 flex items-center justify-center gap-2.5 py-5 sm:py-0 cursor-pointer"
            >
              <History size={16} strokeWidth={2.5} />
              <span>Log History</span>
            </button>
          </footer>

        </main>
      </div>

      {/* Slide-out Activity Log Panel */}
      <ActivityPanel
        isOpen={isActivityOpen}
        onClose={() => setIsActivityOpen(false)}
        activity={activity}
      />

      {/* Fixed Page Footer */}
      <footer className="fixed bottom-0 left-0 right-0 py-3.5 bg-[#FFF9F2]/90 backdrop-blur-md border-t-2 border-[#5D4037] text-center text-[10px] text-[#8D6E63] font-bold z-40 select-none tracking-wider uppercase">
        Mellow Studios &bull; Handcrafted with care
      </footer>
    </div>
  );
}
