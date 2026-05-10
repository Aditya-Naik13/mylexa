import { Card } from '../layout/Card';
import type { WeatherData } from '../../types/weather';
import type { AirQuality } from '../../hooks/useWeather';
import { windDirection, formatSunTime } from '../../lib/formatters';

function uvLabel(v: number) {
  if (v <= 2) return 'Low';
  if (v <= 5) return 'Moderate';
  if (v <= 7) return 'High';
  if (v <= 10) return 'Very High';
  return 'Extreme';
}

function aqiLabel(v: number) {
  if (v <= 50) return 'Good';
  if (v <= 100) return 'Moderate';
  if (v <= 150) return 'Sens. Groups';
  if (v <= 200) return 'Unhealthy';
  return 'Very Unhealthy';
}

function aqiColor(v: number) {
  if (v <= 50) return 'var(--accent-green)';
  if (v <= 100) return '#d4c84a';
  if (v <= 150) return 'var(--accent-amber)';
  if (v <= 200) return '#f07838';
  return 'var(--accent-red)';
}

interface Props {
  weather: WeatherData | null;
  airQuality: AirQuality | null;
}

interface Tile {
  label: string;
  value: string;
  sub?: string;
  color?: string;
}

const SEP = { width: '0.5px', height: 32, background: 'var(--border)', flexShrink: 0 as const };

export function InfoStrip({ weather, airQuality }: Props) {
  const uv = weather?.current.uvIndex ?? null;
  const aqi = airQuality?.usAqi ?? null;
  const windSpd = weather ? Math.round(weather.current.windSpeed) : null;
  const windDir = weather ? windDirection(weather.current.windDirection) : '';
  const feelsLike = weather ? Math.round(weather.current.apparentTemperature) : null;

  const tiles: Tile[] = [
    {
      label: 'UV',
      value: uv !== null ? uv.toFixed(1) : '—',
      sub: uv !== null ? uvLabel(uv) : '',
    },
    {
      label: 'Air Quality',
      value: aqi !== null ? String(aqi) : '—',
      sub: aqi !== null ? aqiLabel(aqi) : '',
      color: aqi !== null ? aqiColor(aqi) : undefined,
    },
    {
      label: 'Wind',
      value: windSpd !== null ? `${windSpd} km/h` : '—',
      sub: windDir,
    },
    {
      label: 'Feels Like',
      value: feelsLike !== null ? `${feelsLike}°` : '—',
    },
    {
      label: 'Sunrise',
      value: weather ? formatSunTime(weather.daily.sunrise) : '—',
    },
    {
      label: 'Sunset',
      value: weather ? formatSunTime(weather.daily.sunset) : '—',
    },
  ];

  return (
    <Card style={{ padding: '10px 14px' }}>
      <div style={{ display: 'flex', alignItems: 'center' }}>
        {tiles.map((tile, i) => (
          <div key={i} style={{ display: 'contents' }}>
            <div style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              padding: '0 6px',
            }}>
              <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.07em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 3 }}>
                {tile.label}
              </div>
              <div style={{ fontSize: 15, fontWeight: 300, color: tile.color ?? 'var(--text-primary)', lineHeight: 1.2, fontVariantNumeric: 'tabular-nums' }}>
                {tile.value}
              </div>
              {tile.sub && (
                <div style={{ fontSize: 10, color: 'var(--text-secondary)', marginTop: 1 }}>
                  {tile.sub}
                </div>
              )}
            </div>
            {i < tiles.length - 1 && <div style={SEP} />}
          </div>
        ))}
      </div>
    </Card>
  );
}
