import { Moon, Sun } from 'lucide-react';

export function ThemeToggle({ isDark, onToggle, className = '' }) {
  return (
    <button
      onClick={onToggle}
      className={`
        relative w-14 h-8 bg-surface border border-surface rounded-full 
        transition-all duration-250 hover:scale-105 ${className}
      `}
    >
      <div
        className={`
          absolute top-1 w-6 h-6 bg-accent rounded-full shadow-sm
          transition-transform duration-250 flex items-center justify-center
          ${isDark ? 'translate-x-7' : 'translate-x-1'}
        `}
      >
        {isDark ? (
          <Moon className="w-3 h-3 text-white" />
        ) : (
          <Sun className="w-3 h-3 text-white" />
        )}
      </div>
    </button>
  );
}