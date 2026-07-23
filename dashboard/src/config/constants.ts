export const POLL_INTERVALS = {
  weather: 10 * 60 * 1000,
  calendar: 5 * 60 * 1000,
  themeCheck: 60 * 1000,
};

export const GOOGLE_CLIENT_ID = import.meta.env.VITE_GOOGLE_CLIENT_ID ?? '';

export const RAIN_THRESHOLD = 40;

// Photo frame background
export const PHOTO_INTERVAL_MS = 2 * 60 * 1000; // how long each photo stays on screen
export const PHOTO_CROSSFADE_MS = 2000; // crossfade duration between photos
export const PHOTO_ZOOM_SCALE = 1.06; // one-shot Ken Burns zoom target (no loop)
