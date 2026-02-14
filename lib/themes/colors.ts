export interface ColorTheme {
  name: string;
  primary: string;
  secondary: string;
  accent: string;
}

export type ColorThemeName = 'romantic' | 'classic' | 'soft' | 'vibrant' | 'elegant';

export const COLOR_THEMES: Record<ColorThemeName, ColorTheme> = {
  romantic: {
    name: 'Romantic',
    primary: '#FFB6C1',
    secondary: '#FFF0F5',
    accent: '#FF69B4'
  },
  classic: {
    name: 'Classic',
    primary: '#FF1493',
    secondary: '#FFFFFF',
    accent: '#C71585'
  },
  soft: {
    name: 'Soft',
    primary: '#FFC0CB',
    secondary: '#FFFAFD',
    accent: '#FFB6D9'
  },
  vibrant: {
    name: 'Vibrant',
    primary: '#FF007F',
    secondary: '#FFE4F0',
    accent: '#FF1493'
  },
  elegant: {
    name: 'Elegant',
    primary: '#E6B8D0',
    secondary: '#FFFFFF',
    accent: '#D8A7C5'
  }
};

export const DEFAULT_THEME: ColorThemeName = 'romantic';
