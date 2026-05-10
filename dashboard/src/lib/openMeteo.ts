import type { WeatherData } from '../types/weather';
import { LOCATION } from '../config/location';

export function buildForecastURL(): string {
  const p = new URLSearchParams({
    latitude: String(LOCATION.lat),
    longitude: String(LOCATION.lon),
    current: [
      'temperature_2m', 'relative_humidity_2m', 'apparent_temperature',
      'precipitation_probability', 'weather_code', 'wind_speed_10m',
      'wind_direction_10m', 'uv_index', 'surface_pressure',
    ].join(','),
    hourly: 'temperature_2m,precipitation_probability,uv_index,weather_code',
    daily: [
      'temperature_2m_max', 'temperature_2m_min', 'precipitation_probability_max',
      'uv_index_max', 'sunrise', 'sunset', 'wind_speed_10m_max', 'weather_code',
    ].join(','),
    forecast_days: '6',
    timezone: 'auto',
  });
  return `https://api.open-meteo.com/v1/forecast?${p}`;
}

export function buildAirQualityURL(): string {
  const p = new URLSearchParams({
    latitude: String(LOCATION.lat),
    longitude: String(LOCATION.lon),
    current: 'us_aqi,pm2_5,pm10',
    timezone: 'auto',
  });
  return `https://air-quality-api.open-meteo.com/v1/air-quality?${p}`;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function parseWeatherResponse(json: any): WeatherData {
  const forecastDays = Math.min(5, (json.daily.time?.length ?? 1) - 1);
  return {
    current: {
      temperature: json.current.temperature_2m,
      apparentTemperature: json.current.apparent_temperature,
      humidity: json.current.relative_humidity_2m,
      weatherCode: json.current.weather_code,
      windSpeed: json.current.wind_speed_10m,
      windDirection: json.current.wind_direction_10m,
      uvIndex: json.current.uv_index,
      pressure: json.current.surface_pressure,
      precipitationProbability: json.current.precipitation_probability,
    },
    hourly: {
      time: json.hourly.time.slice(0, 24),
      temperature: json.hourly.temperature_2m.slice(0, 24),
      precipitationProbability: json.hourly.precipitation_probability.slice(0, 24),
      uvIndex: json.hourly.uv_index.slice(0, 24),
      weatherCode: json.hourly.weather_code.slice(0, 24),
    },
    daily: {
      temperatureMax: json.daily.temperature_2m_max[0],
      temperatureMin: json.daily.temperature_2m_min[0],
      precipitationProbabilityMax: json.daily.precipitation_probability_max[0],
      uvIndexMax: json.daily.uv_index_max[0],
      sunrise: json.daily.sunrise[0],
      sunset: json.daily.sunset[0],
      windSpeedMax: json.daily.wind_speed_10m_max[0],
    },
    forecast: Array.from({ length: forecastDays }, (_, i) => ({
      date: json.daily.time[i + 1],
      temperatureMax: json.daily.temperature_2m_max[i + 1],
      temperatureMin: json.daily.temperature_2m_min[i + 1],
      precipitationProbabilityMax: json.daily.precipitation_probability_max[i + 1],
      weatherCode: json.daily.weather_code[i + 1],
    })),
  };
}

export const WMO_CODES: Record<number, { label: string; icon: string }> = {
  0: { label: 'Clear sky', icon: '☀' },
  1: { label: 'Mainly clear', icon: '🌤' },
  2: { label: 'Partly cloudy', icon: '⛅' },
  3: { label: 'Overcast', icon: '☁' },
  45: { label: 'Foggy', icon: '🌫' },
  48: { label: 'Icy fog', icon: '🌫' },
  51: { label: 'Light drizzle', icon: '🌦' },
  53: { label: 'Drizzle', icon: '🌦' },
  55: { label: 'Heavy drizzle', icon: '🌦' },
  61: { label: 'Light rain', icon: '🌧' },
  63: { label: 'Rain', icon: '🌧' },
  65: { label: 'Heavy rain', icon: '🌧' },
  71: { label: 'Light snow', icon: '🌨' },
  73: { label: 'Snow', icon: '🌨' },
  75: { label: 'Heavy snow', icon: '🌨' },
  77: { label: 'Snow grains', icon: '🌨' },
  80: { label: 'Light showers', icon: '🌧' },
  81: { label: 'Showers', icon: '🌧' },
  82: { label: 'Heavy showers', icon: '🌧' },
  85: { label: 'Snow showers', icon: '🌨' },
  86: { label: 'Heavy snow showers', icon: '🌨' },
  95: { label: 'Thunderstorm', icon: '⛈' },
  96: { label: 'Thunderstorm w/ hail', icon: '⛈' },
  99: { label: 'Thunderstorm w/ heavy hail', icon: '⛈' },
};

export function getCondition(code: number): { label: string; icon: string } {
  return WMO_CODES[code] ?? { label: 'Unknown', icon: '—' };
}
