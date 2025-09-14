import { useState } from 'react';
import { Palette } from 'lucide-react';

export function ColorPicker({ value, onChange, className = '' }) {
  const [isOpen, setIsOpen] = useState(false);
  const [hexValue, setHexValue] = useState(() => {
    // Convert HSL to hex for display
    const hsl = value.split(' ');
    return hslToHex(parseInt(hsl[0]), parseInt(hsl[1]), parseInt(hsl[2]));
  });

  // Predefined color options
  const colorPresets = [
    '#3B82F6', // Blue
    '#EF4444', // Red
    '#10B981', // Green
    '#F59E0B', // Yellow
    '#8B5CF6', // Purple
    '#EC4899', // Pink
    '#06B6D4', // Cyan
    '#84CC16', // Lime
    '#F97316', // Orange
    '#6366F1', // Indigo
  ];

  function hslToHex(h, s, l) {
    l /= 100;
    const a = s * Math.min(l, 1 - l) / 100;
    const f = n => {
      const k = (n + h / 30) % 12;
      const color = l - a * Math.max(Math.min(k - 3, 9 - k, 1), -1);
      return Math.round(255 * color).toString(16).padStart(2, '0');
    };
    return `#${f(0)}${f(8)}${f(4)}`;
  }

  function hexToHsl(hex) {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;

    const max = Math.max(r, g, b);
    const min = Math.min(r, g, b);
    let h, s, l = (max + min) / 2;

    if (max === min) {
      h = s = 0;
    } else {
      const d = max - min;
      s = l > 0.5 ? d / (2 - max - min) : d / (max + min);
      switch (max) {
        case r: h = (g - b) / d + (g < b ? 6 : 0); break;
        case g: h = (b - r) / d + 2; break;
        case b: h = (r - g) / d + 4; break;
      }
      h /= 6;
    }

    return `${Math.round(h * 360)} ${Math.round(s * 100)}% ${Math.round(l * 100)}%`;
  }

  const handleHexChange = (newHex) => {
    if (/^#[0-9A-Fa-f]{6}$/.test(newHex)) {
      setHexValue(newHex);
      onChange(hexToHsl(newHex));
    }
  };

  const handlePresetClick = (hex) => {
    setHexValue(hex);
    onChange(hexToHsl(hex));
    setIsOpen(false);
  };

  return (
    <div className={`relative ${className}`}>
      <div className="flex items-center gap-3">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-12 h-12 rounded-lg border-2 border-surface shadow-card hover:scale-105 transition-transform duration-150 flex items-center justify-center"
          style={{ backgroundColor: hexValue }}
        >
          <Palette className="w-5 h-5 text-white drop-shadow" />
        </button>
        
        <div className="flex-1">
          <label className="block text-sm font-medium text-text-secondary mb-1">
            Accent Color
          </label>
          <input
            type="text"
            value={hexValue}
            onChange={(e) => {
              setHexValue(e.target.value);
              if (/^#[0-9A-Fa-f]{6}$/.test(e.target.value)) {
                onChange(hexToHsl(e.target.value));
              }
            }}
            placeholder="#3B82F6"
            className="w-full px-3 py-2 bg-surface border border-surface rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-accent focus:border-transparent"
          />
        </div>
      </div>

      {isOpen && (
        <div className="absolute top-full mt-2 left-0 bg-surface border border-surface rounded-lg shadow-card p-4 z-50 animate-slide-up">
          <div className="grid grid-cols-5 gap-2 mb-3">
            {colorPresets.map((color) => (
              <button
                key={color}
                onClick={() => handlePresetClick(color)}
                className="w-8 h-8 rounded-md border border-surface hover:scale-110 transition-transform duration-150"
                style={{ backgroundColor: color }}
                title={color}
              />
            ))}
          </div>
          
          <div className="space-y-2">
            <input
              type="color"
              value={hexValue}
              onChange={(e) => handleHexChange(e.target.value)}
              className="w-full h-8 rounded border border-surface cursor-pointer"
            />
            <button
              onClick={() => setIsOpen(false)}
              className="w-full px-3 py-1 text-sm bg-accent text-white rounded hover:opacity-90 transition-opacity"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
}