
import React, { useState, useMemo, createContext, useContext } from 'react';
import { ThemeProvider } from 'styled-components';
import { baseTheme, lightTheme, darkTheme } from '../themes';

const ThemeContext = createContext();

export const useThemeMode = () => useContext(ThemeContext);

const CustomThemeProvider = ({ children }) => {
  const [themeMode, setThemeMode] = useState('light');

  const theme = useMemo(() => {
    if (themeMode === 'dark') return darkTheme;
    if (themeMode === 'light') return lightTheme;
    return baseTheme;
  }, [themeMode]);

  const toggleTheme = () => {
    setThemeMode(prev => (prev === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{ themeMode, toggleTheme }}>
      <ThemeProvider theme={theme}>{children}</ThemeProvider>
    </ThemeContext.Provider>
  );
};

export default CustomThemeProvider;




{/*import React from 'react';
import { ThemeProvider } from 'styled-components';
import baseTheme from '../themes/baseTheme';

const CustomThemeProvider = ({ children }) => {
  return (
    <ThemeProvider theme={baseTheme}>
      {children}
    </ThemeProvider>
  );
};

export default CustomThemeProvider;*/}