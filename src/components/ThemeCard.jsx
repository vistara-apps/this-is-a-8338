import { Check, Lock } from 'lucide-react';

export function ThemeCard({ 
  theme, 
  isActive, 
  isLocked = false, 
  onClick, 
  onUnlock,
  className = '' 
}) {
  const handleClick = () => {
    if (isLocked) {
      onUnlock?.(theme);
    } else {
      onClick?.(theme);
    }
  };

  return (
    <div
      onClick={handleClick}
      className={`
        relative p-4 bg-surface border rounded-lg cursor-pointer 
        transition-all duration-250 hover:scale-105 hover:shadow-card
        ${isActive ? 'border-accent ring-2 ring-accent ring-opacity-50' : 'border-surface'}
        ${className}
      `}
    >
      {/* Color Preview */}
      <div className="flex gap-1 mb-3">
        <div 
          className="w-6 h-6 rounded-full"
          style={{ backgroundColor: `hsl(${theme.colors.accent})` }}
        />
        <div 
          className="w-6 h-6 rounded-full"
          style={{ backgroundColor: `hsl(${theme.colors.surface})` }}
        />
        <div 
          className="w-6 h-6 rounded-full"
          style={{ backgroundColor: `hsl(${theme.colors.background})` }}
        />
      </div>

      {/* Theme Info */}
      <div className="flex items-center justify-between">
        <div>
          <h3 className="font-medium text-text-primary">{theme.name}</h3>
          {theme.isPremium && !isLocked && (
            <span className="text-xs text-accent font-medium">Premium</span>
          )}
        </div>

        {isLocked ? (
          <div className="flex items-center gap-1 text-text-secondary">
            <Lock className="w-4 h-4" />
            <span className="text-xs">$2.99</span>
          </div>
        ) : isActive ? (
          <Check className="w-5 h-5 text-accent" />
        ) : null}
      </div>

      {/* Locked Overlay */}
      {isLocked && (
        <div className="absolute inset-0 bg-surface bg-opacity-90 rounded-lg flex items-center justify-center">
          <div className="text-center">
            <Lock className="w-8 h-8 text-text-secondary mx-auto mb-2" />
            <p className="text-sm font-medium text-text-primary">Premium Theme</p>
            <p className="text-xs text-text-secondary">$2.99</p>
          </div>
        </div>
      )}
    </div>
  );
}