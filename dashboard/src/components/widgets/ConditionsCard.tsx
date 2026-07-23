import type { WeatherData } from '../../types/weather';
import { GlassCard } from '../ui/GlassCard';
import { MinimalWeatherIcon } from './MinimalWeatherIcon';
import { getCondition } from '../../lib/openMeteo';
import { getRainMessage } from '../../lib/rainMessage';

function uvLabel(v: number): string {
  if (v <= 2) return 'Low';
  if (v <= 5) return 'Moderate';
  if (v <= 7) return 'High';
  if (v <= 10) return 'Very High';
  return 'Extreme';
}

interface Props {
  weather: WeatherData | null;
}

export function ConditionsCard({ weather }: Props) {
  const condition = weather ? getCondition(weather.current.weatherCode) : null;

  return (
    <GlassCard style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
      <div style={{ width: 40, height: 40, flexShrink: 0 }}>
        {weather && <MinimalWeatherIcon code={weather.current.weatherCode} size={40} />}
      </div>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <span style={{ fontSize: 28, fontWeight: 600, letterSpacing: '-1px' }}>
            {weather ? `${Math.round(weather.current.temperature)}°` : '—'}
          </span>
          <span style={{ fontSize: 13, letterSpacing: '-0.2px', color: 'rgba(255,255,255,0.65)' }}>
            {weather ? `feels like ${Math.round(weather.current.apparentTemperature)}°` : ''}
          </span>
          <span style={{ fontSize: 13, letterSpacing: '-0.2px', color: 'rgba(255,255,255,0.75)' }}>
            {condition?.label ?? ''}
          </span>
        </div>

        <div style={{ fontSize: 12, letterSpacing: '-0.2px', color: 'rgba(255,255,255,0.6)' }}>
          {weather && (
            <>
              <span style={{ textTransform: 'uppercase' }}>uv</span>{' '}
              {weather.current.uvIndex.toFixed(1)} · {uvLabel(weather.current.uvIndex)} · {getRainMessage(weather)}
            </>
          )}
        </div>
      </div>
    </GlassCard>
  );
}
