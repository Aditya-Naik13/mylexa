import { Card } from '../layout/Card';
import type { WeatherData } from '../../types/weather';

function tempAccent(t: number): string {
  if (t <= 0)  return '#2196F3';
  if (t <= 15) return '#00BFA5';
  if (t <= 25) return '#FFD600';
  if (t <= 33) return '#FF6D00';
  return '#F44336';
}

interface Props { weather: WeatherData | null }

export function FeelsLikeWidget({ weather }: Props) {
  const feels  = weather ? Math.round(weather.current.apparentTemperature) : null;
  const actual = weather ? Math.round(weather.current.temperature) : null;
  const lo = weather ? Math.round(weather.daily.temperatureMin) : null;
  const hi = weather ? Math.round(weather.daily.temperatureMax) : null;

  const accent = feels !== null ? tempAccent(feels) : 'var(--text-muted)';
  const numColor = 'var(--text-primary)';

  const feelsPos  = (feels  !== null && lo !== null && hi !== null && hi > lo)
    ? Math.min(Math.max((feels  - lo) / (hi - lo), 0), 1) : 0.5;
  const actualPos = (actual !== null && lo !== null && hi !== null && hi > lo)
    ? Math.min(Math.max((actual - lo) / (hi - lo), 0), 1) : 0.5;

  const diff = feels !== null && actual !== null ? feels - actual : null;
  const diffStr = diff !== null
    ? diff > 0 ? `${diff}° warmer` : diff < 0 ? `${Math.abs(diff)}° cooler` : 'Same as actual'
    : '';

  return (
    <Card style={{ height: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
        Feels Like
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ flexShrink: 0, minWidth: 64 }}>
          <div style={{ fontSize: 36, fontWeight: 700, color: numColor, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
            {feels !== null ? `${feels}°` : '—'}
          </div>
          {diffStr && (
            <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 2 }}>{diffStr}</div>
          )}
        </div>
        <div style={{ width: '0.5px', height: 34, background: 'var(--border)', flexShrink: 0 }} />
        {lo !== null && hi !== null ? (
          <div style={{ flex: 1 }}>
            <div style={{ position: 'relative', height: 5, borderRadius: 3, background: 'var(--bg-surface-2)', marginBottom: 5 }}>
              {/* Actual dot */}
              <div style={{
                position: 'absolute', top: '50%', left: `${actualPos * 100}%`,
                transform: 'translate(-50%,-50%)',
                width: 9, height: 9, borderRadius: '50%',
                background: 'var(--text-secondary)', border: '1.5px solid var(--bg-surface)', zIndex: 1,
              }} />
              {/* Feels dot */}
              <div style={{
                position: 'absolute', top: '50%', left: `${feelsPos * 100}%`,
                transform: 'translate(-50%,-50%)',
                width: 11, height: 11, borderRadius: '50%',
                background: accent, border: '1.5px solid var(--bg-surface)', zIndex: 2,
              }} />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between' }}>
              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>L {lo}°</span>
              <span style={{ fontSize: 10, color: 'var(--text-muted)' }}>H {hi}°</span>
            </div>
          </div>
        ) : (
          <div style={{ flex: 1, fontSize: 11, color: 'var(--text-muted)' }}>—</div>
        )}
      </div>
    </Card>
  );
}
