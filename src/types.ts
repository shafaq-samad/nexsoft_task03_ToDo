export interface Task {
  id: string;
  text: string;
  category: string;
  completed: boolean;
  createdAt: number;
}

export interface ActivityEntry {
  id: string;
  text: string;
  category: string;
  action: 'completed' | 'deleted';
  timestamp: number;
}

export interface Badges {
  star: number;
  bloom: number;
  spark: number;
  ribbon: number;
}

export interface Stats {
  totalCompleted: number;
}

export interface ThemeConfig {
  name: string;
  canvas: string;
  accent: string;
  accentLight: string;
  accentSoft: string;
  blush: string;
  rose: string;
  peach: string;
  mint: string;
  ink: string;
  secondary: string;
  border: string;
}

export type ThemeName = 'sakura' | 'lavender' | 'matcha' | 'peach' | 'sky';

export interface Category {
  key: string;
  label: string;
  color: string;
}
