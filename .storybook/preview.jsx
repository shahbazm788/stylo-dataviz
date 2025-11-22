/** @type { import('@storybook/react-vite').Preview } */
import React from 'react';

// 🎯 1. اپنے تھیم پرووائیڈر اور تھیمز کو امپورٹ کریں۔
// راہیں (paths) درست کریں تاکہ وہ root directory سے درست ہوں۔
import CustomThemeProvider from '../src/ui/themeProvider/ThemeProvider'; 
import { DarkTheme } from '../src/ui/themeProvider/themes'; 


// 2. Decorator: ہر کہانی کو CustomThemeProvider میں لپیٹنے کے لیے
export const decorators = [
  (Story) => (
    <CustomThemeProvider theme={DarkTheme}> 
      {/* ہم یہاں Storybook کا پس منظر (background) بھی سیٹ کر رہے ہیں تاکہ ڈارک تھیم نظر آئے */}
      <div style={{ padding: '20px', minHeight: '100vh', background: DarkTheme.background || '#111827' }}>
        <Story />
      </div>
    </CustomThemeProvider>
  ),
];


// 3. Parameters: باقی سیٹ اپ
const preview = {
  parameters: {
    controls: {
      matchers: {
        color: /(background|color)$/i,
        date: /Date$/i,
      },
    },
    // تھیم پر مبنی پس منظر کی سیٹنگز
    backgrounds: {
        default: 'dark',
        values: [
          { name: 'dark', value: DarkTheme.background || '#111827' },
          { name: 'light', value: '#ffffff' },
        ],
        // یہ یقینی بناتا ہے کہ Decorator میں لگایا گیا DarkTheme ڈیفالٹ کے طور پر رہے۔
        disable: false, 
    },
  },
};

export default preview;
