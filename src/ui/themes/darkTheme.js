// src/ui/themes/darkTheme.js
import { baseTheme } from './baseTheme';

export const darkTheme = {
  ...baseTheme,
  mode: 'dark',
  colors: {
    ...baseTheme.colors,
    background: {
      primary: '#0f172a', // dark navy
      secondary: '#1e293b', // slate
      tertiary: '#334155',
      hover: '#475569'
    },
    text: {
      primary: '#f8fafc',
      secondary: '#e2e8f0',
      tertiary: '#94a3b8',
      inverse: '#0f172a',
      disabled: '#64748b'
    },
    border: {
      light: '#334155',
      medium: '#475569',
      strong: '#64748b'
    },
    card: {
      bg: '#1e293b',
      shadow: baseTheme.shadows.none
    },
      navbar: {
      active: {
        background: '#475569',  // tertiary background
        hover: '#475569'        // hover background
      }
    }
  }
};
export default darkTheme;