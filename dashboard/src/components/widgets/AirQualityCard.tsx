import { Card } from '../layout/Card';
import type { AirQuality } from '../../hooks/useWeather';
import { StaleDot } from '../ui/StaleDot';

function aqiLabel(aqi: number): string {
  if (aqi <= 50) return 'Good';
  if (aqi <= 100) return 'Moderate';
  if (aqi <= 150) return 'Sensitive Groups';
  if (aqi <= 200) return 'Unhealthy';
  if (aqi <= 300) return 'Very Unhealthy';
  return 'Hazardous';
}

function aqiColor(aqi: number): string {
  if (aqi <= 50) return 'var(--accent-green)';
  if (aqi <= 100) return '#d4c84a';
  if (aqi <= 150) return 'var(--accent-amber)';
  if (aqi <= 200) return '#f07838';
  return 'var(--accent-red)';
}

function aqiGuidance(aqi: number): string {
  if (aqi <= 100) return '';
  if (aqi <= 150) return 'Sensitive groups should limit outdoor time';
  if (aqi <= 200) return 'Reduce prolonged outdoor exertion';
  return 'Avoid outdoor activities';
}

interface Props {
  airQuality: AirQuality | null;
  stale: boolean;
}

export function AirQualityCard({ airQuality, stale }: Props) {
  const aqi = airQuality?.usAqi ?? null;

  return (
    <Card style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8 }}>
          Air Quality {stale && <StaleDot />}
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <div
            style={{
              fontSize: 36,
              fontWeight: 300,
              color: aqi !== null ? aqiColor(aqi) : 'var(--text-primary)',
              lineHeight: 1,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {aqi ?? '—'}
          </div>
          <div style={{ fontSize: 13, color: 'var(--text-secondary)' }}>
            {aqi !== null ? aqiLabel(aqi) : ''}
          </div>
        </div>
      </div>
      <div style={{ marginTop: 8 }}>
        {airQuality && (
          <div style={{ display: 'flex', gap: 12 }}>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>PM2.5 <span style={{ color: 'var(--text-secondary)' }}>{airQuality.pm25.toFixed(1)}</span></div>
            <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>PM10 <span style={{ color: 'var(--text-secondary)' }}>{airQuality.pm10.toFixed(1)}</span></div>
          </div>
        )}
        {aqi !== null && aqiGuidance(aqi) && (
          <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 4, lineHeight: 1.4 }}>
            {aqiGuidance(aqi)}
          </div>
        )}
      </div>
    </Card>
  );
}
