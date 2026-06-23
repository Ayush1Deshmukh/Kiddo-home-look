import React, { createContext, useContext, ReactNode, FC } from 'react';
import { ThemeConfig } from '../types';

// Default theme — used as fallback if no payload theme is available
const DEFAULT_THEME: ThemeConfig = {
  primary: '#FF9933',
  background: '#FFF5E6',
  accent: '#E85D24',
  text_primary: '#2C2C2A',
  text_secondary: '#73726C',
  card_background: '#FFFFFF',
};

const ThemeContext = createContext<ThemeConfig>(DEFAULT_THEME);

interface ThemeProviderProps {
  theme: ThemeConfig;
  children: ReactNode;
}

export const ThemeProvider: FC<ThemeProviderProps> = ({ theme, children }) => {
  // Merge incoming theme with defaults — server can send partial theme
  const mergedTheme: ThemeConfig = { ...DEFAULT_THEME, ...theme };
  return (
    <ThemeContext.Provider value={mergedTheme}>
      {children}
    </ThemeContext.Provider>
  );
};

export const useTheme = (): ThemeConfig => useContext(ThemeContext);
