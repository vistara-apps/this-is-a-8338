import { useState } from 'react';
import { Plus, Trash2, Save } from 'lucide-react';

export function PresetManager({ 
  savedThemes, 
  onSave, 
  onDelete, 
  onApply, 
  currentTheme,
  className = '' 
}) {
  const [isCreating, setIsCreating] = useState(false);
  const [newThemeName, setNewThemeName] = useState('');

  const handleSave = () => {
    if (newThemeName.trim()) {
      onSave(newThemeName.trim());
      setNewThemeName('');
      setIsCreating(false);
    }
  };

  return (
    <div className={`space-y-4 ${className}`}>
      <div className="flex items-center justify-between">
        <h3 className="text-lg font-semibold text-text-primary">My Presets</h3>
        <button
          onClick={() => setIsCreating(true)}
          className="flex items-center gap-2 px-3 py-2 bg-accent text-white rounded-md hover:opacity-90 transition-opacity"
        >
          <Plus className="w-4 h-4" />
          Save Current
        </button>
      </div>

      {isCreating && (
        <div className="p-4 bg-surface border border-surface rounded-lg animate-slide-up">
          <div className="flex gap-2">
            <input
              type="text"
              value={newThemeName}
              onChange={(e) => setNewThemeName(e.target.value)}
              placeholder="Theme name..."
              className="flex-1 px-3 py-2 bg-background border border-surface rounded text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
              onKeyPress={(e) => e.key === 'Enter' && handleSave()}
              autoFocus
            />
            <button
              onClick={handleSave}
              className="px-3 py-2 bg-accent text-white rounded hover:opacity-90 transition-opacity"
            >
              <Save className="w-4 h-4" />
            </button>
            <button
              onClick={() => {
                setIsCreating(false);
                setNewThemeName('');
              }}
              className="px-3 py-2 bg-surface text-text-secondary rounded hover:bg-background transition-colors"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {savedThemes.length === 0 ? (
        <div className="text-center py-8 text-text-secondary">
          <Save className="w-12 h-12 mx-auto mb-3 opacity-50" />
          <p>No saved presets yet</p>
          <p className="text-sm">Save your current theme to access it later</p>
        </div>
      ) : (
        <div className="space-y-2">
          {savedThemes.map((theme) => (
            <div
              key={theme.id}
              className="flex items-center gap-3 p-3 bg-surface border border-surface rounded-lg hover:bg-background transition-colors"
            >
              {/* Color Preview */}
              <div className="flex gap-1">
                <div 
                  className="w-4 h-4 rounded-full"
                  style={{ backgroundColor: `hsl(${theme.colors.accent})` }}
                />
              </div>

              <div className="flex-1">
                <h4 className="font-medium text-text-primary">{theme.name}</h4>
                <p className="text-sm text-text-secondary">Custom theme</p>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => onApply(theme)}
                  className="px-3 py-1 text-sm bg-accent text-white rounded hover:opacity-90 transition-opacity"
                >
                  Apply
                </button>
                <button
                  onClick={() => onDelete(theme.id)}
                  className="p-1 text-text-secondary hover:text-red-500 transition-colors"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}