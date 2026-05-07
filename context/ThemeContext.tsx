import React, {createContext, useContext, useState} from 'react';

const COLORS = {
  light: {
    background: '#FFFFFF',
    text: '#1C1C1C',
    secondaryText: '#6F6F6F',
    card: '#F2F2F2',
  },
  dark: {
    background: '#121212',
    text: '#FFFFFF',
    secondaryText: '#C7C7C7',
    card: '#1F1F1F',
  },
};

type Theme = 'light' | 'dark';

type ThemeContextType = {
  theme: Theme;
  colors: typeof COLORS.light;
  toggleTheme: () => void;
};

const ThemeContext = createContext<ThemeContextType | undefined>(undefined);

export const ThemeProvider = ({children}: {children: React.ReactNode}) => {
  const [theme, setTheme] = useState<Theme>('light');

  const toggleTheme = () => {
    setTheme(currentTheme => (currentTheme === 'light' ? 'dark' : 'light'));
  };

  return (
    <ThemeContext.Provider value={{theme, colors: COLORS[theme], toggleTheme}}>
      {children}
    </ThemeContext.Provider>
  );
};

// Custom hook keeps theme access clean in components
export const useTheme = () => {
  const context = useContext(ThemeContext);

  if (!context) {
    throw new Error('useTheme must be used inside ThemeProvider');
  }

  return context;
};