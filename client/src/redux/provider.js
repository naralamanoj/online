'use client';

import { Provider } from 'react-redux';
import { store } from './store';
import { useEffect } from 'react';

export function ReduxProvider({ children }) {
  // Sync HTML theme class on boot
  useEffect(() => {
    const savedTheme = localStorage.getItem('theme');
    const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    const activeTheme = savedTheme || systemTheme;
    
    if (activeTheme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, []);

  return <Provider store={store}>{children}</Provider>;
}
