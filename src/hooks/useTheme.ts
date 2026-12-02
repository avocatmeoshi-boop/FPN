import { useCallback, useEffect, useState } from 'react';

export type FpnTheme = 'light' | 'dark';

function getInitialTheme(): FpnTheme {
  if (typeof window === 'undefined') return 'light';
  try {
    const saved = window.localStorage.getItem('fpn-theme');
    if (saved === 'dark' || saved === 'light') return saved;
    if (window.matchMedia?.('(prefers-color-scheme: dark)').matches) {
      return 'dark';
    }
  } catch {
    // Ignore storage restriction
  }
  return 'light';
}

export function useTheme() {
  const [theme, setThemeState] = useState<FpnTheme>(getInitialTheme);

  useEffect(() => {
    const isDark = theme === 'dark';
    document.documentElement.classList.toggle('dark', isDark);
    try {
      window.localStorage.setItem('fpn-theme', theme);
    } catch {
      // Ignore storage restriction
    }
    const meta = document.querySelector('meta[name="theme-color"]');
    if (meta) {
      meta.setAttribute('content', isDark ? '#020617' : '#051932');
    }
  }, [theme]);

  const setTheme = useCallback((next: FpnTheme) => {
    setThemeState(next);
  }, []);

  const toggleTheme = useCallback(() => {
    setThemeState((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }, []);

  return {
    theme,
    isDark: theme === 'dark',
    setTheme,
    toggleTheme,
  };
}
