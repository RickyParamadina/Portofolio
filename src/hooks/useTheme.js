import { useState } from 'react';

const KEY = 'portfolio:theme';

export default function useTheme() {
  const [theme, setTheme] = useState(() => (document.documentElement.classList.contains('light') ? 'light' : 'dark'));
  const toggle = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    document.documentElement.classList.toggle('light', next === 'light');
    try { localStorage.setItem(KEY, next); } catch { /* abaikan */ }
    setTheme(next);
  };
  return { theme, toggle };
}
