export const POLL_INTERVALS = {
  weather: 10 * 60 * 1000,
  alerts: 5 * 60 * 1000,
  calendar: 5 * 60 * 1000,
  news: 60 * 60 * 1000,
  themeCheck: 60 * 1000,
};

export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '';

export const RAIN_THRESHOLD = 40;
export const UV_HIGH_THRESHOLD = 7;
export const HEAT_THRESHOLD = 38;
export const COLD_THRESHOLD = 0;
