import { Card } from '../layout/Card';
import type { WeatherData } from '../../types/weather';
import { formatHour } from '../../lib/formatters';

function uvColor(v: number) {
  if (v <= 2) return '#00C853';
  if (v <= 5) return '#FFD600';
  if (v <= 7) return '#FF6D00';
  if (v <= 10) return '#F44336';
  return '#AA00FF';
}
function uvLabel(v: number) {
  if (v <= 2) return 'Low';
  if (v <= 5) return 'Moderate';
  if (v <= 7) return 'High';
  if (v <= 10) return 'Very High';
  return 'Extreme';
}

interface Props { weather: WeatherData | null }

export function UVWidget({ weather }: Props) {
  const uv = weather?.current.uvIndex ?? null;
  const uvMax = weather?.daily.uvIndexMax ?? null;
  const frac = uv !== null ? Math.min(uv / 11, 1) : 0;
  const color = uv !== null ? uvColor(uv) : 'var(--text-muted)';

  const peakIdx = weather ? weather.hourly.uvIndex.indexOf(Math.max(...weather.hourly.uvIndex)) : -1;
  const peakTime = peakIdx >= 0 && weather ? formatHour(weather.hourly.time[peakIdx]) : null;

  return (
    <Card style={{ height: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
        UV Index
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        {/* Value + label */}
        <div style={{ flexShrink: 0, minWidth: 64 }}>
          <div style={{ fontSize: 36, fontWeight: 700, color, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
            {uv !== null ? uv.toFixed(1) : '—'}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 2 }}>
            {uv !== null ? uvLabel(uv) : ''}
          </div>
        </div>
        <div style={{ width: '0.5px', height: 34, background: 'var(--border)', flexShrink: 0 }} />
        {/* Bar + peak */}
        <div style={{ flex: 1 }}>
          <div style={{ height: 5, borderRadius: 3, background: 'var(--bg-surface-2)', overflow: 'hidden', marginBottom: 5 }}>
            <div style={{ height: '100%', width: `${frac * 100}%`, background: color, borderRadius: 3 }} />
          </div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <div style={{ fontSize: 9, color: 'var(--text-muted)', display: 'flex', gap: 3 }}>
              {[2, 5, 7, 10].map(v => (
                <span key={v} style={{ color: uvColor(v), opacity: 0.7 }}>│</span>
              ))}
            </div>
            {peakTime && uvMax !== null && (
              <div style={{ fontSize: 10, color: 'var(--text-secondary)' }}>Peak {uvMax} @ {peakTime}</div>
            )}
          </div>
        </div>
      </div>
    </Card>
  );
}
