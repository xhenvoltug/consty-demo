'use client';

import { createContext, useContext, useState, useEffect } from 'react';

const AppContext = createContext();

export const useApp = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
};

export const AppProvider = ({ children }) => {
  const [theme, setTheme] = useState('light');
  const [primaryColor, setPrimaryColor] = useState('#0ea5e9');
  const [fontSize, setFontSize] = useState('medium');
  const [animationsEnabled, setAnimationsEnabled] = useState(true);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  // Load settings from localStorage
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const savedTheme = localStorage.getItem('theme') || 'light';
      const savedColor = localStorage.getItem('primaryColor') || '#0ea5e9';
      const savedFontSize = localStorage.getItem('fontSize') || 'medium';
      const savedAnimations = localStorage.getItem('animationsEnabled') !== 'false';
      
      setTheme(savedTheme);
      setPrimaryColor(savedColor);
      setFontSize(savedFontSize);
      setAnimationsEnabled(savedAnimations);
      
      document.documentElement.classList.toggle('dark', savedTheme === 'dark');
    }
  }, []);

  // Save settings to localStorage
  const updateTheme = (newTheme) => {
    setTheme(newTheme);
    localStorage.setItem('theme', newTheme);
    document.documentElement.classList.toggle('dark', newTheme === 'dark');
  };

  const updatePrimaryColor = (color) => {
    setPrimaryColor(color);
    localStorage.setItem('primaryColor', color);
  };

  const updateFontSize = (size) => {
    setFontSize(size);
    localStorage.setItem('fontSize', size);
  };

  const updateAnimations = (enabled) => {
    setAnimationsEnabled(enabled);
    localStorage.setItem('animationsEnabled', enabled);
  };

  const value = {
    theme,
    setTheme: updateTheme,
    primaryColor,
    setPrimaryColor: updatePrimaryColor,
    fontSize,
    setFontSize: updateFontSize,
    animationsEnabled,
    setAnimationsEnabled: updateAnimations,
    sidebarCollapsed,
    setSidebarCollapsed,
  };

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>;
};
