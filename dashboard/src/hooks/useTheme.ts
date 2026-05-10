import { useEffect } from 'react';
// import { getTheme } from '../lib/sunTimes';
import { POLL_INTERVALS } from '../config/constants';

export function useTheme(sunrise: string | undefined, sunset: string | undefined) {
  useEffect(() => {
    function apply() {
      if (!sunrise || !sunset) {
        document.documentElement.setAttribute('data-theme', 'light');
        return;
      }
      // const theme = getTheme(new Date(), new Date(sunrise), new Date(sunset));
      const theme = 'dark';
      document.documentElement.setAttribute('data-theme', theme);
    }

    apply();
    const id = setInterval(apply, POLL_INTERVALS.themeCheck);
    return () => clearInterval(id);
  }, [sunrise, sunset]);
}
