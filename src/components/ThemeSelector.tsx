import React from 'react';
import { THEMES } from '../config';
import { ThemeName } from '../types';

interface ThemeSelectorProps {
  currentTheme: ThemeName;
  onThemeChange: (theme: ThemeName) => void;
}

export const ThemeSelector: React.FC<ThemeSelectorProps> = ({
  currentTheme,
  onThemeChange,
}) => {
  return (
    <div className="flex gap-2.5 items-center bg-white border-2 border-[#5D4037] px-4.5 py-2.5 rounded-full shadow-sm" id="themeDots">
      <span className="text-[10px] font-extrabold uppercase tracking-wider text-[#8D6E63] mr-1 select-none">
        Themes
      </span>
      {Object.entries(THEMES).map(([key, theme]) => {
        const isSelected = key === currentTheme;
        return (
          <button
            key={key}
            type="button"
            className={`w-4 h-4 rounded-full border-2 border-[#5D4037] cursor-pointer transition-all duration-200 relative ${
              isSelected ? 'scale-125 ring-2 ring-[#5D4037] ring-offset-2' : 'hover:scale-115'
            }`}
            style={{
              background: theme.accent,
            }}
            title={theme.name}
            aria-label={`Switch to ${theme.name} theme`}
            onClick={() => onThemeChange(key as ThemeName)}
          />
        );
      })}
    </div>
  );
};
