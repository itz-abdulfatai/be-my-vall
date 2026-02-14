'use client';

import { COLOR_THEMES, ColorThemeName } from '@/lib/themes/colors';

interface ColorThemeSelectorProps {
  selectedTheme: ColorThemeName;
  onThemeChange: (theme: ColorThemeName) => void;
}

export default function ColorThemeSelector({
  selectedTheme,
  onThemeChange
}: ColorThemeSelectorProps) {
  return (
    <div className="space-y-3">
      <label className="block text-sm font-medium text-gray-700">
        Choose Color Theme
      </label>
      <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3">
        {(Object.keys(COLOR_THEMES) as ColorThemeName[]).map((themeKey) => {
          const theme = COLOR_THEMES[themeKey];
          const isSelected = selectedTheme === themeKey;
          
          return (
            <button
              key={themeKey}
              type="button"
              onClick={() => onThemeChange(themeKey)}
              className={`
                relative p-3 rounded-lg border-2 transition-all duration-200
                hover:scale-105 hover:shadow-md
                ${isSelected 
                  ? 'border-gray-800 shadow-lg' 
                  : 'border-gray-200 hover:border-gray-400'
                }
              `}
              aria-label={`Select ${theme.name} theme`}
            >
              <div className="space-y-2">
                <div className="flex gap-1 h-8">
                  <div 
                    className="flex-1 rounded"
                    style={{ backgroundColor: theme.primary }}
                  />
                  <div 
                    className="flex-1 rounded"
                    style={{ backgroundColor: theme.secondary }}
                  />
                  <div 
                    className="flex-1 rounded"
                    style={{ backgroundColor: theme.accent }}
                  />
                </div>
                <p className="text-xs font-medium text-gray-700">
                  {theme.name}
                </p>
              </div>
              {isSelected && (
                <div className="absolute top-1 right-1">
                  <svg
                    className="w-5 h-5 text-gray-800"
                    fill="currentColor"
                    viewBox="0 0 20 20"
                  >
                    <path
                      fillRule="evenodd"
                      d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                      clipRule="evenodd"
                    />
                  </svg>
                </div>
              )}
            </button>
          );
        })}
      </div>
    </div>
  );
}
