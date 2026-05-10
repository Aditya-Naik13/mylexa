import type { Alert, NWSAlert } from '../types/alerts';
import type { WeatherData } from '../types/weather';
import { RAIN_THRESHOLD, UV_HIGH_THRESHOLD, HEAT_THRESHOLD, COLD_THRESHOLD } from '../config/constants';
import { formatHour } from './formatters';

function findFirstHourAboveThreshold(probs: number[], times: string[], threshold: number): string {
  const idx = probs.findIndex(p => p >= threshold);
  return idx >= 0 ? times[idx] : times[0];
}

function findUVPeakHour(uvIndex: number[], times: string[]): string {
  const max = Math.max(...uvIndex);
  const idx = uvIndex.indexOf(max);
  return idx >= 0 ? times[idx] : times[0];
}

export function evaluateAlerts(weather: WeatherData, nwsAlerts: NWSAlert[]): Alert | null {
  if (nwsAlerts.length > 0) {
    return { type: 'official', severity: 'critical', message: nwsAlerts[0].headline };
  }

  const maxRain = Math.max(...weather.hourly.precipitationProbability);
  if (maxRain >= RAIN_THRESHOLD) {
    const rainTime = findFirstHourAboveThreshold(
      weather.hourly.precipitationProbability,
      weather.hourly.time,
      RAIN_THRESHOLD,
    );
    return {
      type: 'rain',
      severity: 'warning',
      message: `Rain expected from ${formatHour(rainTime)} · ${maxRain}% chance · bring an umbrella`,
    };
  }

  if (weather.daily.uvIndexMax >= UV_HIGH_THRESHOLD) {
    const peakTime = findUVPeakHour(weather.hourly.uvIndex, weather.hourly.time);
    return {
      type: 'uv',
      severity: 'warning',
      message: `UV index peaks at ${weather.daily.uvIndexMax} around ${formatHour(peakTime)} · apply sunscreen`,
    };
  }

  if (weather.daily.temperatureMax >= HEAT_THRESHOLD) {
    return {
      type: 'heat',
      severity: 'warning',
      message: `High of ${Math.round(weather.daily.temperatureMax)}°C today · stay hydrated`,
    };
  }

  if (weather.daily.temperatureMin <= COLD_THRESHOLD) {
    return {
      type: 'cold',
      severity: 'info',
      message: `Below freezing tonight · ${Math.round(weather.daily.temperatureMin)}°C expected`,
    };
  }

  return null;
}

const DISMISS_KEY = 'alert_dismissed_date';

export function isDismissedToday(): boolean {
  const stored = localStorage.getItem(DISMISS_KEY);
  return stored === new Date().toDateString();
}

export function dismissAlert(): void {
  localStorage.setItem(DISMISS_KEY, new Date().toDateString());
}
