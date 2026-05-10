import type { WeatherData } from '../../types/weather';
import { getCondition } from '../../lib/openMeteo';
import { StaleDot } from '../ui/StaleDot';
import { HourlyStrip } from './HourlyStrip';
import { WeatherIcon } from './WeatherIcon';

function getGradient(code: number): { bg: string; textLight: boolean } {
  if (code === 0) return { bg: 'linear-gradient(150deg, #1565C0 0%, #1E88E5 100%)', textLight: true };
  if (code <= 2) return { bg: 'linear-gradient(150deg, #1976D2 0%, #42A5F5 100%)', textLight: true };
  if (code === 3) return { bg: 'linear-gradient(150deg, #455A64 0%, #78909C 100%)', textLight: true };
  if (code <= 48) return { bg: 'linear-gradient(150deg, #546E7A 0%, #90A4AE 100%)', textLight: true };
  if (code <= 55) return { bg: 'linear-gradient(150deg, #0288D1 0%, #0097A7 100%)', textLight: true };
  if (code <= 67) return { bg: 'linear-gradient(150deg, #1A237E 0%, #1565C0 100%)', textLight: true };
  if (code <= 77) return { bg: 'linear-gradient(150deg, #4FC3F7 0%, #B3E5FC 100%)', textLight: false };
  if (code <= 82) return { bg: 'linear-gradient(150deg, #0277BD 0%, #0288D1 100%)', textLight: true };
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
    : { bg: 'linear-gradient(150deg, #1565C0, #1E88E5)', textLight: true };

  const pri = textLight ? 'rgba(255,255,255,1)' : '#1a1a1a';
  const sec = textLight ? 'rgba(255,255,255,0.78)' : '#444';
  const mut = textLight ? 'rgba(255,255,255,0.5)' : '#888';
  const sep = textLight ? 'rgba(255,255,255,0.18)' : 'rgba(0,0,0,0.1)';

  return (
    <div style={{
      background: bg,
      borderRadius: 16,
      padding: '16px 20px 12px',
      display: 'flex',
      flexDirection: 'column',
      height: '100%',
      boxSizing: 'border-box',
      overflow: 'hidden',
    }}>
      {/* Header */}
      <div style={{ fontSize: 10, fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase', color: mut, marginBottom: 6 }}>
        Weather {stale && <StaleDot />}
      </div>

      {/* Main content — temp on left, floating icon on right */}
      <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'space-between', minHeight: 0 }}>
        <div>
          <div style={{
            fontSize: 88,
            fontWeight: 200,
            color: pri,
            lineHeight: 1,
            letterSpacing: '-4px',
            fontVariantNumeric: 'tabular-nums',
          }}>
            {weather ? `${Math.round(weather.current.temperature)}°` : '—'}
          </div>
          <div style={{ fontSize: 18, fontWeight: 400, color: sec, marginTop: 6, letterSpacing: '-0.3px' }}>
            {condition?.label ?? ''}
          </div>
          <div style={{ display: 'flex', gap: 14, marginTop: 8 }}>
            <span style={{ fontSize: 13, color: sec }}>
              Feels {weather ? `${Math.round(weather.current.apparentTemperature)}°` : '—'}
            </span>
            <span style={{ fontSize: 13, color: sec }}>
              H {weather ? `${Math.round(weather.daily.temperatureMax)}°` : '—'}
            </span>
            <span style={{ fontSize: 13, color: sec }}>
              L {weather ? `${Math.round(weather.daily.temperatureMin)}°` : '—'}
            </span>
            {weather && weather.current.precipitationProbability > 0 && (
              <span style={{ fontSize: 13, color: sec }}>
                {weather.current.precipitationProbability}% rain
              </span>
            )}
          </div>
        </div>

        {/* Icon with gentle ambient float */}
        <div style={{
          flexShrink: 0,
          width: 110,
          height: 110,
          animation: 'weather-float 6s ease-in-out infinite',
        }}>
          {weather && <WeatherIcon code={weather.current.weatherCode} size={110} />}
        </div>
      </div>

      {/* Divider + 12-hour strip */}
      {weather && (
        <>
          <div style={{ height: '0.5px', background: sep, margin: '10px 0 4px' }} />
          <HourlyStrip hourly={weather.hourly} onDark={textLight} />
        </>
      )}
    </div>
  );
}
