import { useContext, useMemo } from 'react';
import {
  ThemeContext,
} from '../providers/ThemeProvider';

const useTheme = () => {
  const {
    changeTheme,
    theme,
    themeName,
  } = useContext(ThemeContext);

  return useMemo(() => ({
    changeTheme,
    theme,
    themeName,
  }), [theme, changeTheme, themeName]);
};

export default useTheme;
