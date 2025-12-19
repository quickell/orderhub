import React, {
  createContext,
  useCallback,
  useEffect,
  useMemo,
  useState,
} from 'react';

import defaultTheme from './themes/default';
import darkTheme from './themes/dark';
import storage, { keys } from '../../storage';

export const themeNames = {
  default: 'default',
  dark: 'dark',
};

const ThemesToThemeNames = {
  [themeNames.default]: defaultTheme,
  [themeNames.dark]: darkTheme,
};

export const ThemeContext = createContext({
  changeTheme: () => {},
  theme: {},
  themeName: themeNames.default,
});

const ThemeProvider = ({
  children,
  themeName: inputThemeName,
}) => {
  const getInitialTheme = () => {
    const savedTheme = storage.getItem(keys.THEME);
    if (savedTheme && ThemesToThemeNames[savedTheme]) {
      return savedTheme;
    }
    return inputThemeName || themeNames.default;
  };

  const [state, setState] = useState({
    themeName: getInitialTheme(),
  });

  // сохраняємо тему в localstorage при зміні
  useEffect(() => {
    storage.setItem(keys.THEME, state.themeName);
  }, [state.themeName]);

  const changeTheme = useCallback((themeName) => {
    if (ThemesToThemeNames[themeName]) {
      setState(prevState => ({
        ...prevState,
        themeName,
      }));
    }
  }, []);

  const contextValue = useMemo(() => ({
    changeTheme,
    theme: ThemesToThemeNames[state.themeName] || defaultTheme,
    themeName: state.themeName,
  }), [state.themeName, changeTheme]);

  return (
    <ThemeContext.Provider value={contextValue}>
      {children}
    </ThemeContext.Provider>
  );
};

export default ThemeProvider;
