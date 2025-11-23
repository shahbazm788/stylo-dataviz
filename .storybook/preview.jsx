/** @type { import('@storybook/react-vite').Preview } */
import React from 'react';

// 🎯 دونوں تھیمز کو امپورٹ کریں (پاتھ درست ہونا چاہیے!)
import CustomThemeProvider from '../src/ui/themeProvider/ThemeProvider.jsx';
import { darkTheme, lightTheme } from '../src/ui/themes/index.js'; 


// تھیمز کا میپ (map)
const THEMES = {
  dark: darkTheme,
  light: lightTheme,
};

// 2. Decorator: اب یہ Globals سے تھیم اٹھائے گا
export const decorators = [
  (Story, context) => { 
    // context.globals.theme سے موجودہ سلیکٹ شدہ تھیم (dark یا light) کو پکڑیں
    const currentTheme = THEMES[context.globals.theme] || darkTheme;
    
    // 💡 پاتھ/امپورٹ غلط ہونے پر چیک کرنے کے لیے
    if (!currentTheme) {
        return <div style={{padding: '20px', color: 'red'}}>ERROR: Theme not loaded! Check paths.</div>;
    }
    
    return (
      <CustomThemeProvider theme={currentTheme}> 
        <div 
          style={{ 
            padding: '20px', 
            minHeight: '650px', 
            // کینوس کا پس منظر گلوبل تھیم کے مطابق سیٹ کریں
           background: currentTheme.colors?.background?.primary || '#111827'
          }}
        >
          <Story />
        </div>
      </CustomThemeProvider>
    );
  }
];


// 3. Globals اور Parameters سیٹ کریں
const preview = {
  parameters: {
    // ... باقی parameters
  },
  globals: {
    theme: 'dark', // ڈیفالٹ ویلیو
  },
  globalTypes: {
    theme: {
      name: 'Theme',
      description: 'Global theme for components',
      defaultValue: 'dark',
      toolbar: {
        icon: 'circlehollow',
        items: [
          { value: 'dark', icon: 'moon', title: 'Dark Mode' },
          { value: 'light', icon: 'sun', title: 'Light Mode' },
        ],
        showName: true,
      },
    },
  },
};

export default preview;
