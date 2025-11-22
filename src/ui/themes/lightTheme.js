// src/ui/themes/lightTheme.js
import { baseTheme } from './baseTheme';

export const lightTheme = {
  ...baseTheme,
  mode: 'light',
  colors: {
    ...baseTheme.colors,
    background: {
      primary: '#ffffff',
      secondary: '#f8fafc',
      tertiary: '#f1f5f9',
      hover: '#f8fafc'
    },
    text: {
      primary: '#111827',
      secondary: '#374151',
      tertiary: '#6b7280',
      inverse: '#ffffff',
      disabled: '#9ca3af'
    },
    border: {
      light: '#e5e7eb',
      medium: '#d1d5db',
      strong: '#9ca3af'
    },
    card: {
      bg: '#ffffff',
      shadow: baseTheme.shadows.sm
    },
   
    navbar: {
      active: {
        background: '#e2e8f0',  // tertiary background
        hover: '#f8fafc'        // hover background
      }
    }
  }
};
export default lightTheme;