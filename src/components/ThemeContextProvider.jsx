import React, { createContext, useReducer, useEffect } from 'react';
export const ThemeContext = createContext();
function reducer(state, action) {
  switch (action.type) {
    case 'toggle':
      return { theme: state.theme === 'light' ? 'dark' : 'light' };
    case 'setDark':
      return { theme: 'dark' };
    case 'setLight':
      return { theme: 'light' };
    default:
      return state;
  }
}
export default function ThemeContextProvider({ children }) {
  const initial = () => {
    try {
      const saved = localStorage.getItem('app-theme');
      return { theme: saved === 'dark' ? 'dark' : 'light' };
    } catch {
      return { theme: 'light' };
    }
  };
  const [state, dispatch] = useReducer(reducer, undefined, initial);
  useEffect(() => {
    const root = document.documentElement; 
    if (state.theme === 'dark') {
      root.classList.add('dark-mode');
    } else {
      root.classList.remove('dark-mode');
    }
    try {
      localStorage.setItem('app-theme', state.theme);
    } catch {}
  }, [state.theme]);
  const api = {
    theme: state.theme,
    toggle: () => dispatch({ type: 'toggle' }),
    setDark: () => dispatch({ type: 'setDark' }),
    setLight: () => dispatch({ type: 'setLight' }),
  };
  return <ThemeContext.Provider value={api}>{children}</ThemeContext.Provider>;
}
