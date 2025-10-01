import { useEffect } from 'react';
import { useSelector, useDispatch } from 'react-redux';
import { setThemeMode } from '../store/slices/themeSlice';

export const useMoodTheme = () => {
  const dispatch = useDispatch();
  const theme = useSelector((state) => state.theme);

  useEffect(() => {
    const checkTime = () => {
      const hour = new Date().getHours();
      const shouldBeNight = hour >= 20 || hour < 6; // 8 PM to 6 AM
      const newMode = shouldBeNight ? 'night' : 'day';
      
      if (theme.mode !== newMode) {
        dispatch(setThemeMode(newMode));
      }
    };

    // Check immediately
    checkTime();

    // Check every minute
    const interval = setInterval(checkTime, 60000);

    return () => clearInterval(interval);
  }, [theme.mode, dispatch]);

  return theme;
};

