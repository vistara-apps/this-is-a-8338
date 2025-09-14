import { useState, useEffect } from 'react';

const DEFAULT_THEMES = [
  {
    id: 'ocean-blue',
    name: 'Ocean Blue',
    colors: {
      primary: '220 10% 20%',
      accent: '200 80% 50%',
      background: '220 10% 15%',
      surface: '220 10% 22%',
      textPrimary: '0 0% 100%',
      textSecondary: '0 0% 80%'
    },
    isDark: true,
    isPremium: false
  },
  {
    id: 'sunset-orange',
    name: 'Sunset Orange',
    colors: {
      primary: '220 10% 20%',
      accent: '25 95% 53%',
      background: '220 10% 15%',
      surface: '220 10% 22%',
      textPrimary: '0 0% 100%',
      textSecondary: '0 0% 80%'
    },
    isDark: true,
    isPremium: true
  },
  {
    id: 'forest-green',
    name: 'Forest Green',
    colors: {
      primary: '220 10% 20%',
      accent: '142 71% 45%',
      background: '220 10% 15%',
      surface: '220 10% 22%',
      textPrimary: '0 0% 100%',
      textSecondary: '0 0% 80%'
    },
    isDark: true,
    isPremium: true
  },
  {
    id: 'royal-purple',
    name: 'Royal Purple',
    colors: {
      primary: '220 10% 20%',
      accent: '271 81% 56%',
      background: '220 10% 15%',
      surface: '220 10% 22%',
      textPrimary: '0 0% 100%',
      textSecondary: '0 0% 80%'
    },
    isDark: true,
    isPremium: true
  }
];

export function useTheme() {
  const [currentTheme, setCurrentTheme] = useState(() => {
    const saved = localStorage.getItem('chromashift-current-theme');
    return saved ? JSON.parse(saved) : DEFAULT_THEMES[0];
  });

  const [savedThemes, setSavedThemes] = useState(() => {
    const saved = localStorage.getItem('chromashift-saved-themes');
    return saved ? JSON.parse(saved) : [];
  });

  const [isDarkMode, setIsDarkMode] = useState(() => {
    const saved = localStorage.getItem('chromashift-dark-mode');
    return saved ? JSON.parse(saved) : true;
  });

  const [unlockedThemes, setUnlockedThemes] = useState(() => {
    const saved = localStorage.getItem('chromashift-unlocked-themes');
    return saved ? JSON.parse(saved) : ['ocean-blue'];
  });

  // Apply theme to CSS variables
  useEffect(() => {
    const root = document.documentElement;
    const theme = currentTheme;
    
    root.style.setProperty('--primary', theme.colors.primary);
    root.style.setProperty('--accent', theme.colors.accent);
    root.style.setProperty('--background', theme.colors.background);
    root.style.setProperty('--surface', theme.colors.surface);
    root.style.setProperty('--text-primary', theme.colors.textPrimary);
    root.style.setProperty('--text-secondary', theme.colors.textSecondary);
    
    root.setAttribute('data-theme', isDarkMode ? 'dark' : 'light');
  }, [currentTheme, isDarkMode]);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem('chromashift-current-theme', JSON.stringify(currentTheme));
  }, [currentTheme]);

  useEffect(() => {
    localStorage.setItem('chromashift-saved-themes', JSON.stringify(savedThemes));
  }, [savedThemes]);

  useEffect(() => {
    localStorage.setItem('chromashift-dark-mode', JSON.stringify(isDarkMode));
  }, [isDarkMode]);

  useEffect(() => {
    localStorage.setItem('chromashift-unlocked-themes', JSON.stringify(unlockedThemes));
  }, [unlockedThemes]);

  const applyTheme = (theme) => {
    setCurrentTheme(theme);
  };

  const updateAccentColor = (accentColor) => {
    const updatedTheme = {
      ...currentTheme,
      colors: {
        ...currentTheme.colors,
        accent: accentColor
      }
    };
    setCurrentTheme(updatedTheme);
  };

  const saveCurrentTheme = (name) => {
    const newTheme = {
      ...currentTheme,
      id: Date.now().toString(),
      name: name,
      isPremium: false,
      isCustom: true
    };
    setSavedThemes(prev => [...prev, newTheme]);
    return newTheme;
  };

  const deleteTheme = (themeId) => {
    setSavedThemes(prev => prev.filter(theme => theme.id !== themeId));
  };

  const toggleDarkMode = () => {
    setIsDarkMode(prev => !prev);
  };

  const unlockTheme = (themeId) => {
    setUnlockedThemes(prev => [...prev, themeId]);
  };

  const getAvailableThemes = () => {
    return DEFAULT_THEMES.filter(theme => 
      !theme.isPremium || unlockedThemes.includes(theme.id)
    );
  };

  const getPremiumThemes = () => {
    return DEFAULT_THEMES.filter(theme => 
      theme.isPremium && !unlockedThemes.includes(theme.id)
    );
  };

  return {
    currentTheme,
    savedThemes,
    isDarkMode,
    unlockedThemes,
    applyTheme,
    updateAccentColor,
    saveCurrentTheme,
    deleteTheme,
    toggleDarkMode,
    unlockTheme,
    getAvailableThemes,
    getPremiumThemes,
    defaultThemes: DEFAULT_THEMES
  };
}