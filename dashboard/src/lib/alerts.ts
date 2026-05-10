import type { Alert, NWSAlert } from '../types/alerts';
import type { WeatherData } from '../types/weather';
import { RAIN_THRESHOLD, UV_HIGH_THRESHOLD, HEAT_THRESHOLD, COLD_THRESHOLD } from '../config/constants';
import { formatHour } from './formatters';

function firstHourAbove(probs: number[], times: string[], threshold: number): string | null {
  const idx = probs.findIndex(p => p >= threshold);
  return idx >= 0 ? formatHour(times[idx]) : null;
}

function uvPeakHour(uvIndex: number[], times: string[]): string {
  const idx = uvIndex.indexOf(Math.max(...uvIndex));
  return formatHour(times[idx >= 0 ? idx : 0]);
}

function hasStormToday(codes: number[]): boolean {
  return codes.some(c => c >= 95);
}

function hasSnowToday(codes: number[]): boolean {
  return codes.some(c => (c >= 71 && c <= 77) || c === 85 || c === 86);
}

export function evaluateAlerts(weather: WeatherData, nwsAlerts: NWSAlert[]): Alert[] {
  const alerts: Alert[] = [];

  // Official NWS alerts take priority
  if (nwsAlerts.length > 0) {
    alerts.push({
      type: 'official',
      severity: 'critical',
      icon: '⚠️',
      message: nwsAlerts[0].headline,
    });
    return alerts;
  }

  // Storm
  if (hasStormToday(weather.hourly.weatherCode)) {
    alerts.push({
      type: 'storm',
      severity: 'critical',
      icon: '⛈',
      message: 'Thunderstorm expected today — stay indoors if possible',
    });
  }

  // Snow
  if (hasSnowToday(weather.hourly.weatherCode)) {
    alerts.push({
      type: 'snow',
      severity: 'warning',
      icon: '🌨',
      message: 'Snow expected today — dress warmly and drive carefully',
    });
  }

  // Rain
  const maxRain = Math.max(...weather.hourly.precipitationProbability);
  if (maxRain >= RAIN_THRESHOLD) {
    const at = firstHourAbove(weather.hourly.precipitationProbability, weather.hourly.time, RAIN_THRESHOLD);
    alerts.push({
      type: 'rain',
      severity: 'warning',
      icon: '🌧',
      message: at
        ? `Rain expected from ${at} · ${maxRain}% chance · bring an umbrella`
        : `Rain likely today · ${maxRain}% chance`,
    });
  }

  // High UV
  if (weather.daily.uvIndexMax >= UV_HIGH_THRESHOLD) {
    const peak = uvPeakHour(weather.hourly.uvIndex, weather.hourly.time);
    alerts.push({
      type: 'uv',
      severity: 'warning',
      icon: '☀️',
      message: `UV index ${weather.daily.uvIndexMax} peaking around ${peak} · apply sunscreen`,
    });
  }

  // Heat
  if (weather.daily.temperatureMax >= HEAT_THRESHOLD) {
    alerts.push({
      type: 'heat',
      severity: 'warning',
      icon: '🌡',
      message: `High of ${Math.round(weather.daily.temperatureMax)}° today · stay hydrated`,
    });
  }

  // Cold
  if (weather.daily.temperatureMin <= COLD_THRESHOLD) {
    alerts.push({
      type: 'cold',
      severity: 'info',
      icon: '🧊',
      message: `Below freezing tonight · ${Math.round(weather.daily.temperatureMin)}° expected`,
    });
  }

  return alerts;
}

const DISMISS_KEY = 'alert_dismissed_date';

export function isDismissedToday(): boolean {
  return localStorage.getItem(DISMISS_KEY) === new Date().toDateString();
}

export function dismissAlert(): void {
  localStorage.setItem(DISMISS_KEY, new Date().toDateString());
}
