import type { WeatherData } from '../../types/weather';
import { getCondition } from '../../lib/openMeteo';
import { StaleDot } from '../ui/StaleDot';
import { LOCATION } from '../../config/location';
import { HourlyStrip } from './HourlyStrip';
import { MinimalWeatherIcon } from './MinimalWeatherIcon';

function getGradient(code: number): { bg: string; textLight: boolean } {
  if (code === 0)  return { bg: 'linear-gradient(150deg, #0D47A1 0%, #1976D2 60%, #42A5F5 100%)', textLight: true };
  if (code <= 2)   return { bg: 'linear-gradient(150deg, #1565C0 0%, #1E88E5 70%, #64B5F6 100%)', textLight: true };
  if (code === 3)  return { bg: 'linear-gradient(150deg, #37474F 0%, #546E7A 100%)', textLight: true };
  if (code <= 48)  return { bg: 'linear-gradient(150deg, #455A64 0%, #78909C 100%)', textLight: true };
  if (code <= 55)  return { bg: 'linear-gradient(150deg, #01579B 0%, #0288D1 100%)', textLight: true };
  if (code <= 67)  return { bg: 'linear-gradient(150deg, #0D47A1 0%, #1A237E 100%)', textLight: true };
  if (code <= 77)  return { bg: 'linear-gradient(150deg, #4FC3F7 0%, #B3E5FC 100%)', textLight: false };
  if (code <= 82)  return { bg: 'linear-gradient(150deg, #01579B 0%, #0277BD 100%)', textLight: true };
  return { bg: 'linear-gradient(150deg, #1B1B2F 0%, #2E4057 100%)', textLight: true };
}

interface Props {
  weather: WeatherData | null;
  stale: boolean;
}

export function WeatherCard({ weather, stale }: Props) {
  const condition = weather ? getCondition(weather.current.weatherCode) : null;
  const { bg, textLight } = weather
    ? getGradient(weather.current.weatherCode)
    : { bg: 'linear-gradient(150deg, #0D47A1, #1976D2)', textLight: true };

  const pri = textLight ? 'rgba(255,255,255,1)'    : '#1a1a1a';
  const sec = textLight ? 'rgba(255,255,255,0.82)'  : '#444';
  const mut = textLight ? 'rgba(255,255,255,0.52)'  : '#888';
  const sep = textLight ? 'rgba(255,255,255,0.18)'  : 'rgba(0,0,0,0.1)';
  const pillBg     = textLight ? 'rgba(255,255,255,0.13)' : 'rgba(0,0,0,0.06)';
  const pillBorder = textLight ? 'rgba(255,255,255,0.22)' : 'rgba(0,0,0,0.12)';

  const pills = weather ? [
    `H ${Math.round(weather.daily.temperatureMax)}°`,
    `L ${Math.round(weather.daily.temperatureMin)}°`,
    `${Math.round(weather.current.windSpeed)} km/h wind`,
    ...(weather.current.precipitationProbability > 0
      ? [`${weather.current.precipitationProbability}% rain`]
      : []),
  ] : [];

  return (
    <div style={{
      background: bg,
      borderRadius: 16,
      padding: '14px 20px 12px',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      boxSizing: 'border-box',
      overflow: 'hidden',
      position: 'relative',
    }}>

      {/* Header */}
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
        <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: mut }}>
          Weather {stale && <StaleDot />}
        </div>
        <div style={{ fontSize: 11, color: mut, letterSpacing: '0.02em' }}>
          {LOCATION.city}
        </div>
      </div>

      {/* Main content — text left, icon right */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 0 }}>
        <div style={{ display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
          {/* Temperature */}
          <div style={{
            fontSize: 92,
            fontWeight: 700,
            color: pri,
            lineHeight: 0.9,
            letterSpacing: '-3px',
            fontVariantNumeric: 'tabular-nums',
          }}>
            {weather ? `${Math.round(weather.current.temperature)}°` : '—'}
          </div>

          {/* Condition */}
          <div style={{ fontSize: 20, fontWeight: 400, color: sec, marginTop: 10, letterSpacing: '-0.3px' }}>
            {condition?.label ?? ''}
          </div>

          {/* Pill stats */}
          {pills.length > 0 && (
            <div style={{ display: 'flex', gap: 6, marginTop: 14, flexWrap: 'wrap' }}>
            {pills.map((label, i) => (
              <span key={i} style={{
                padding: '4px 12px',
                borderRadius: 20,
                border: `0.5px solid ${pillBorder}`,
                background: pillBg,
                fontSize: 12,
                color: sec,
                letterSpacing: '0.01em',
                whiteSpace: 'nowrap',
              }}>
                {label}
              </span>
            ))}
          </div>
        )}
        </div>

        {/* Minimal icon — right side, ambient float */}
        <div style={{
          flexShrink: 0,
          width: 150,
          height: 150,
          animation: 'weather-float 6s ease-in-out infinite',
        }}>
          {weather && <MinimalWeatherIcon code={weather.current.weatherCode} size={150} />}
        </div>
      </div>

      {/* Divider + hourly strip */}
      {weather && (
        <>
          <div style={{ height: '0.5px', background: sep, margin: '10px 0 6px', position: 'relative' }} />
          <HourlyStrip hourly={weather.hourly} onDark={textLight} />
        </>
      )}
    </div>
  );
}
