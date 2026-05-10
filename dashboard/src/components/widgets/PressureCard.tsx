import { Card } from '../layout/Card';
import type { WeatherData } from '../../types/weather';

interface Props {
  weather: WeatherData | null;
}

export function PressureCard({ weather }: Props) {
  return (
    <Card>
      <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8 }}>Pressure</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <span style={{ fontSize: 28, fontWeight: 300, color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums' }}>
          {weather ? Math.round(weather.current.pressure) : '—'}
        </span>
        {weather && <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>hPa</span>}
      </div>
    </Card>
  );
}
