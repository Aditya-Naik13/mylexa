import { useState, useEffect, useCallback } from 'react';
import type { WeatherData } from '../types/weather';
import { buildForecastURL, buildAirQualityURL, parseWeatherResponse } from '../lib/openMeteo';
import { POLL_INTERVALS } from '../config/constants';

export interface AirQuality {
  usAqi: number;
  pm25: number;
  pm10: number;
}

export interface WeatherState {
  weather: WeatherData | null;
  airQuality: AirQuality | null;
  stale: boolean;
}

export function useWeather(): WeatherState & { refetch: () => void } {
  const [state, setState] = useState<WeatherState>({ weather: null, airQuality: null, stale: false });

  const fetchAll = useCallback(async () => {
    try {
      const [wRes, aqRes] = await Promise.all([
        fetch(buildForecastURL()),
        fetch(buildAirQualityURL()),
      ]);
      const [wJson, aqJson] = await Promise.all([wRes.json(), aqRes.json()]);
      setState({
        weather: parseWeatherResponse(wJson),
        airQuality: {
          usAqi: aqJson.current.us_aqi,
          pm25: aqJson.current.pm2_5,
          pm10: aqJson.current.pm10,
        },
        stale: false,
      });
    } catch {
      setState(s => ({ ...s, stale: true }));
    }
  }, []);

  useEffect(() => {
    fetchAll();
    const id = setInterval(fetchAll, POLL_INTERVALS.weather);
    return () => clearInterval(id);
  }, [fetchAll]);

  return { ...state, refetch: fetchAll };
}
