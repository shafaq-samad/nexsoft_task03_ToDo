import { ThemeConfig, ThemeName, Category } from './types';

export const STORAGE_KEYS = {
  tasks: 'taskflow_tasks',
  activity: 'taskflow_activity',
  badges: 'taskflow_badges',
  stats: 'taskflow_stats',
  theme: 'taskflow_theme',
};

export const THEMES: Record<ThemeName, ThemeConfig> = {
  sakura: {
    name: 'Sakura Pink',
    canvas: '#FFF9F2',
    accent: '#FFB7B2',
    accentLight: '#FFF5F5',
    accentSoft: 'rgba(255, 183, 178, 0.15)',
    blush: '#FFD1DC',
    rose: '#FFE4E6',
    peach: '#FFE4E6',
    mint: '#E6FFFA',
    ink: '#5D4037',
    secondary: '#8D6E63',
    border: '#5D4037',
  },
  lavender: {
    name: 'Lavender Purple',
    canvas: '#FFF9F2',
    accent: '#B39DDB',
    accentLight: '#FAF5FF',
    accentSoft: 'rgba(179, 157, 219, 0.15)',
    blush: '#E1BEE7',
    rose: '#F3E5F5',
    peach: '#EBF8FF',
    mint: '#F0FFF4',
    ink: '#5D4037',
    secondary: '#8D6E63',
    border: '#5D4037',
  },
  matcha: {
    name: 'Matcha Green',
    canvas: '#FFF9F2',
    accent: '#C1E1C1',
    accentLight: '#E6FFFA',
    accentSoft: 'rgba(193, 225, 193, 0.15)',
    blush: '#B2F5EA',
    rose: '#C6F6D5',
    peach: '#F0FFF4',
    mint: '#F0FFF4',
    ink: '#5D4037',
    secondary: '#8D6E63',
    border: '#5D4037',
  },
  peach: {
    name: 'Mellow Yellow',
    canvas: '#FFF9F2',
    accent: '#FDFD96',
    accentLight: '#FFF5EB',
    accentSoft: 'rgba(253, 253, 150, 0.15)',
    blush: '#FFE0B2',
    rose: '#FFF0F0',
    peach: '#FFF9C4',
    mint: '#F0FFF4',
    ink: '#5D4037',
    secondary: '#8D6E63',
    border: '#5D4037',
  },
  sky: {
    name: 'Sky Blue',
    canvas: '#FFF9F2',
    accent: '#B2E2F2',
    accentLight: '#F3F6FF',
    accentSoft: 'rgba(178, 226, 242, 0.15)',
    blush: '#C5CAE9',
    rose: '#E8EAF6',
    peach: '#BBDEFB',
    mint: '#E3F2FD',
    ink: '#5D4037',
    secondary: '#8D6E63',
    border: '#5D4037',
  },
};

export const PRODUCTIVITY_TIPS = [
  'You do not have to finish everything today.',
  'Small steps still move you forward.',
  'Rest is part of the process.',
  'You are doing better than you think.',
  'One task at a time, gently.',
  'Progress over perfection.',
  'Be kind to yourself today.',
  'Your effort matters, even when it is quiet.',
  'You are allowed to go slowly.',
  'Every finished task is a gift to future you.',
];

export const CATEGORIES: Category[] = [
  { key: 'general', label: 'General', color: '#FFD1DC' },   // Pastel Pink
  { key: 'work', label: 'Work', color: '#B2E2F2' },         // Pastel Blue
  { key: 'study', label: 'Study', color: '#FDFD96' },        // Pastel Yellow
  { key: 'personal', label: 'Personal', color: '#FFB7B2' },    // Pastel Orange/Coral
  { key: 'health', label: 'Health', color: '#C1E1C1' },       // Pastel Green
];

export const FILTER_CATEGORIES: Category[] = [
  { key: 'all', label: 'All', color: '#A1887F' },
  ...CATEGORIES,
];

export type StatusFilter = 'all' | 'active' | 'completed';

export const BADGE_TYPES = ['star', 'bloom', 'spark', 'ribbon'] as const;

export const BADGE_LABELS: Record<string, string> = {
  star: 'Star',
  bloom: 'Bloom',
  spark: 'Spark',
  ribbon: 'Ribbon',
};
