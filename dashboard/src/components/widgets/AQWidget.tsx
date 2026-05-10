import { Card } from '../layout/Card';
import type { AirQuality } from '../../hooks/useWeather';
import { StaleDot } from '../ui/StaleDot';

function aqiColor(v: number) {
  if (v <= 50) return '#00C853';
  if (v <= 100) return '#FFD600';
  if (v <= 150) return '#FF6D00';
  if (v <= 200) return '#F44336';
  return '#AA00FF';
}
function aqiLabel(v: number) {
  if (v <= 50) return 'Good';
  if (v <= 100) return 'Moderate';
  if (v <= 150) return 'Sens. Groups';
  if (v <= 200) return 'Unhealthy';
  return 'Very Unhealthy';
}

interface Props { airQuality: AirQuality | null; stale: boolean }

export function AQWidget({ airQuality, stale }: Props) {
  const aqi = airQuality?.usAqi ?? null;
  const frac = aqi !== null ? Math.min(aqi / 200, 1) : 0;
  const color = aqi !== null ? aqiColor(aqi) : 'var(--text-muted)';

  return (
    <Card style={{ height: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
        Air Quality {stale && <StaleDot />}
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
        <div style={{ flexShrink: 0, minWidth: 64 }}>
          <div style={{ fontSize: 36, fontWeight: 700, color, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
            {aqi ?? '—'}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-secondary)', marginTop: 2 }}>
            {aqi !== null ? aqiLabel(aqi) : ''}
          </div>
        </div>
        <div style={{ width: '0.5px', height: 34, background: 'var(--border)', flexShrink: 0 }} />
        <div style={{ flex: 1 }}>
          <div style={{ height: 5, borderRadius: 3, background: 'var(--bg-surface-2)', overflow: 'hidden', marginBottom: 5 }}>
            <div style={{ height: '100%', width: `${frac * 100}%`, background: color, borderRadius: 3 }} />
          </div>
          {airQuality && (
            <div style={{ display: 'flex', gap: 12 }}>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                PM2.5 <span style={{ color: 'var(--text-secondary)' }}>{airQuality.pm25.toFixed(1)}</span>
              </span>
              <span style={{ fontSize: 11, color: 'var(--text-muted)' }}>
                PM10 <span style={{ color: 'var(--text-secondary)' }}>{airQuality.pm10.toFixed(1)}</span>
              </span>
            </div>
          )}
        </div>
      </div>
    </Card>
  );
}
