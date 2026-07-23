import type { WeatherData } from '../types/weather';
import { formatHour } from './formatters';
import { RAIN_THRESHOLD } from '../config/constants';

// One plain-English sentence about today's rain — replaces the old
// multi-condition alert system for this simplified layout.
export function getRainMessage(weather: WeatherData): string {
  const { time, precipitationProbability } = weather.hourly;
  const max = Math.max(...precipitationProbability);

  if (max >= RAIN_THRESHOLD) {
    const idx = precipitationProbability.findIndex(p => p >= RAIN_THRESHOLD);
    const hour = idx >= 0 ? formatHour(time[idx]) : null;
    return hour
      ? `Rain expected around ${hour} · ${max}% chance`
      : `Rain expected today · ${max}% chance`;
  }
  if (max >= 15) {
    return `Slight chance of rain · ${max}%`;
  }
  return 'No rain expected today';
}
