import React from 'react';
import { useThemeMode } from './ThemeProvider';
import {FiSun , FiMoon } from 'react-icons/fi';
import styled, { keyframes } from "styled-components";

const ThemeSwitcher = () => {
  const { themeMode, toggleTheme } = useThemeMode();
const IconButton = styled.button`
  background: none;
  border: none;
  cursor: pointer;
  font-size: 1.4rem;
  color: ${({ theme }) => theme.colors.text.primary};
  transition: color 0.3s ease;

  &:hover {
    color: ${({ theme }) => theme.colors.primary[600]};
  }
`;
  return (

    <IconButton onClick={toggleTheme}>
      {themeMode === 'light' ? <FiMoon /> : <FiSun />}
    </IconButton>
  );
};

export default ThemeSwitcher;