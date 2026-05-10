import { Card } from '../layout/Card';
import type { WeatherData } from '../../types/weather';
import { WeatherIcon } from './WeatherIcon';

interface Props { weather: WeatherData | null }

export function ForecastCard({ weather }: Props) {
  const forecast = weather?.forecast ?? [];

  return (
    <Card style={{ padding: '10px 14px' }}>
      <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--text-secondary)', marginBottom: 8 }}>
        5-Day Forecast
      </div>
      <div style={{ display: 'flex', gap: 0 }}>
        {forecast.length === 0
          ? <div style={{ fontSize: 11, color: 'var(--text-muted)' }}>Loading…</div>
          : forecast.map((day, i) => {
            const date = new Date(day.date + 'T12:00:00');
            const name = i === 0 ? 'Tomorrow' : date.toLocaleDateString('en-US', { weekday: 'short' });
            return (
              <div key={i} style={{
                flex: 1,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                gap: 3,
                padding: '0 2px',
                borderRight: i < forecast.length - 1 ? '0.5px solid var(--border)' : 'none',
              }}>
                <div style={{ fontSize: 10, fontWeight: 500, color: 'var(--text-muted)', letterSpacing: '0.02em' }}>{name}</div>
                <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
                  <WeatherIcon code={day.weatherCode} size={28} onDark={false} />
                  {day.precipitationProbabilityMax >= 15 && (
                    <span style={{ fontSize: 9, color: 'var(--accent-blue)', lineHeight: 1 }}>
                      {day.precipitationProbabilityMax}%
                    </span>
                  )}
                </div>
                <div style={{ display: 'flex', gap: 5, alignItems: 'baseline' }}>
                  <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--text-primary)', lineHeight: 1 }}>
                    {Math.round(day.temperatureMax)}°
                  </span>
                  <span style={{ fontSize: 11, color: 'var(--text-muted)', lineHeight: 1 }}>
                    {Math.round(day.temperatureMin)}°
                  </span>
                </div>
              </div>
            );
          })}
      </div>
    </Card>
  );
}
