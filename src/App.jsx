import { useState } from 'react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { Palette, Settings, Sparkles } from 'lucide-react';
import { useTheme } from './hooks/useTheme';
import { ColorPicker } from './components/ColorPicker';
import { ThemeToggle } from './components/ThemeToggle';
import { ThemeCard } from './components/ThemeCard';
import { PresetManager } from './components/PresetManager';
import { PremiumModal } from './components/PremiumModal';

function App() {
  const {
    currentTheme,
    savedThemes,
    isDarkMode,
    applyTheme,
    updateAccentColor,
    saveCurrentTheme,
    deleteTheme,
    toggleDarkMode,
    unlockTheme,
    getAvailableThemes,
    getPremiumThemes,
  } = useTheme();

  const [selectedPremiumTheme, setSelectedPremiumTheme] = useState(null);
  const [activeTab, setActiveTab] = useState('themes');

  const availableThemes = getAvailableThemes();
  const premiumThemes = getPremiumThemes();

  const handlePremiumThemeClick = (theme) => {
    setSelectedPremiumTheme(theme);
  };

  const handleUnlockTheme = (themeId) => {
    unlockTheme(themeId);
    setSelectedPremiumTheme(null);
    // Apply the theme after unlocking
    const theme = premiumThemes.find(t => t.id === themeId);
    if (theme) {
      applyTheme(theme);
    }
  };

  return (
    <div className="min-h-screen bg-background transition-colors duration-250">
      {/* Header */}
      <header className="bg-surface border-b border-surface">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-accent rounded-lg flex items-center justify-center">
                <Palette className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-xl font-semibold text-text-primary">ChromaShift</h1>
                <p className="text-sm text-text-secondary">Your World in Color</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4">
              <ThemeToggle isDark={isDarkMode} onToggle={toggleDarkMode} />
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Column - Controls */}
          <div className="lg:col-span-1 space-y-6">
            {/* Custom Color Picker */}
            <div className="bg-surface border border-surface rounded-lg p-6 shadow-card">
              <h2 className="text-lg font-semibold text-text-primary mb-4">Custom Colors</h2>
              <ColorPicker
                value={currentTheme.colors.accent}
                onChange={updateAccentColor}
              />
            </div>

            {/* Tab Navigation */}
            <div className="bg-surface border border-surface rounded-lg shadow-card">
              <div className="flex border-b border-surface">
                <button
                  onClick={() => setActiveTab('themes')}
                  className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === 'themes'
                      ? 'text-accent border-b-2 border-accent'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  Themes
                </button>
                <button
                  onClick={() => setActiveTab('presets')}
                  className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
                    activeTab === 'presets'
                      ? 'text-accent border-b-2 border-accent'
                      : 'text-text-secondary hover:text-text-primary'
                  }`}
                >
                  My Presets
                </button>
              </div>

              <div className="p-6">
                {activeTab === 'themes' && (
                  <div className="space-y-4">
                    <div>
                      <h3 className="text-sm font-medium text-text-secondary mb-3">Available Themes</h3>
                      <div className="space-y-3">
                        {availableThemes.map((theme) => (
                          <ThemeCard
                            key={theme.id}
                            theme={theme}
                            isActive={currentTheme.id === theme.id}
                            onClick={applyTheme}
                          />
                        ))}
                      </div>
                    </div>

                    {premiumThemes.length > 0 && (
                      <div>
                        <div className="flex items-center gap-2 mb-3">
                          <Sparkles className="w-4 h-4 text-accent" />
                          <h3 className="text-sm font-medium text-text-secondary">Premium Themes</h3>
                        </div>
                        <div className="space-y-3">
                          {premiumThemes.map((theme) => (
                            <ThemeCard
                              key={theme.id}
                              theme={theme}
                              isActive={false}
                              isLocked={true}
                              onUnlock={handlePremiumThemeClick}
                            />
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                )}

                {activeTab === 'presets' && (
                  <PresetManager
                    savedThemes={savedThemes}
                    onSave={saveCurrentTheme}
                    onDelete={deleteTheme}
                    onApply={applyTheme}
                    currentTheme={currentTheme}
                  />
                )}
              </div>
            </div>
          </div>

          {/* Right Column - Preview */}
          <div className="lg:col-span-2">
            <div className="bg-surface border border-surface rounded-lg p-6 shadow-card">
              <h2 className="text-lg font-semibold text-text-primary mb-6">Live Preview</h2>
              
              {/* Mock Interface */}
              <div className="space-y-6">
                {/* Navigation Bar */}
                <div className="bg-background border border-surface rounded-lg p-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className="w-8 h-8 bg-accent rounded-lg"></div>
                      <span className="font-medium text-text-primary">Dashboard</span>
                    </div>
                    <div className="flex items-center gap-2">
                      <div className="w-6 h-6 bg-accent rounded-full"></div>
                      <div className="w-6 h-6 bg-surface rounded-full"></div>
                    </div>
                  </div>
                </div>

                {/* Content Cards */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="bg-background border border-surface rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-4 h-4 bg-accent rounded"></div>
                      <h3 className="font-medium text-text-primary">Analytics</h3>
                    </div>
                    <p className="text-text-secondary text-sm">View your performance metrics</p>
                    <div className="mt-3 h-2 bg-surface rounded">
                      <div className="h-2 bg-accent rounded w-3/4"></div>
                    </div>
                  </div>

                  <div className="bg-background border border-surface rounded-lg p-4">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="w-4 h-4 bg-accent rounded"></div>
                      <h3 className="font-medium text-text-primary">Settings</h3>
                    </div>
                    <p className="text-text-secondary text-sm">Customize your preferences</p>
                    <button className="mt-3 px-3 py-1 bg-accent text-white rounded text-sm hover:opacity-90 transition-opacity">
                      Configure
                    </button>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-wrap gap-3">
                  <button className="px-4 py-2 bg-accent text-white rounded hover:opacity-90 transition-opacity">
                    Primary Action
                  </button>
                  <button className="px-4 py-2 bg-surface border border-surface text-text-primary rounded hover:bg-background transition-colors">
                    Secondary
                  </button>
                  <button className="px-4 py-2 text-accent hover:bg-accent hover:bg-opacity-10 rounded transition-colors">
                    Tertiary
                  </button>
                </div>

                {/* Status Indicators */}
                <div className="grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="w-3 h-3 bg-accent rounded-full mx-auto mb-1"></div>
                    <span className="text-xs text-text-secondary">Active</span>
                  </div>
                  <div className="text-center">
                    <div className="w-3 h-3 bg-surface rounded-full mx-auto mb-1"></div>
                    <span className="text-xs text-text-secondary">Inactive</span>
                  </div>
                  <div className="text-center">
                    <div className="w-3 h-3 bg-text-secondary rounded-full mx-auto mb-1"></div>
                    <span className="text-xs text-text-secondary">Pending</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Premium Modal */}
      <PremiumModal
        isOpen={!!selectedPremiumTheme}
        onClose={() => setSelectedPremiumTheme(null)}
        theme={selectedPremiumTheme}
        onUnlock={handleUnlockTheme}
      />
    </div>
  );
}

export default App;