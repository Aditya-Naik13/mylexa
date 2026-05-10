import { Card } from '../layout/Card';
import type { WeatherData } from '../../types/weather';
import { windDirection } from '../../lib/formatters';

interface Props {
  weather: WeatherData | null;
}

export function WindCard({ weather }: Props) {
  return (
    <Card>
      <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8 }}>Wind</div>
      <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
        <span style={{ fontSize: 28, fontWeight: 300, color: 'var(--text-primary)', fontVariantNumeric: 'tabular-nums' }}>
          {weather ? Math.round(weather.current.windSpeed) : '—'}
        </span>
        {weather && <span style={{ fontSize: 12, color: 'var(--text-secondary)' }}>km/h</span>}
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
        {weather ? windDirection(weather.current.windDirection) : ''}
        {weather ? ` · max ${Math.round(weather.daily.windSpeedMax)} km/h` : ''}
      </div>
    </Card>
  );
}
