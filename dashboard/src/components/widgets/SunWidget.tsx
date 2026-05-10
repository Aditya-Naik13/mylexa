import { Card } from '../layout/Card';
import type { WeatherData } from '../../types/weather';
import { formatSunTime } from '../../lib/formatters';

interface Props { weather: WeatherData | null }

export function SunWidget({ weather }: Props) {
  const now = Date.now();
  const riseMs = weather ? new Date(weather.daily.sunrise).getTime() : 0;
  const setMs  = weather ? new Date(weather.daily.sunset).getTime()  : 0;

  const fraction = weather ? Math.max(0, Math.min(1, (now - riseMs) / (setMs - riseMs))) : 0.5;
  const isDaytime = weather ? now > riseMs && now < setMs : false;

  const dayMs = setMs - riseMs;
  const dayH  = Math.floor(dayMs / 3_600_000);
  const dayM  = Math.round((dayMs % 3_600_000) / 60_000);
  const dayLen = weather ? `${dayH}h ${dayM}m` : '—';

  return (
    <Card style={{ height: 'auto', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--text-muted)' }}>
        Sun
      </div>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        {/* Sunrise */}
        <div style={{ flexShrink: 0, textAlign: 'center', minWidth: 48 }}>
          <div style={{ fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Rise</div>
          <div style={{ fontSize: 14, fontWeight: 300, color: 'var(--text-primary)', lineHeight: 1.3 }}>
            {weather ? formatSunTime(weather.daily.sunrise) : '—'}
          </div>
        </div>

        {/* Progress track with sun dot */}
        <div style={{ flex: 1, position: 'relative', paddingTop: 6 }}>
          <div style={{ height: 4, borderRadius: 2, background: 'var(--bg-surface-2)', overflow: 'visible', position: 'relative' }}>
            {/* Filled */}
            <div style={{
              height: '100%', width: `${fraction * 100}%`,
              background: 'linear-gradient(90deg, rgba(255,180,0,0.4), var(--accent-amber))',
              borderRadius: 2,
            }} />
            {/* Sun dot */}
            {isDaytime && (
              <div style={{
                position: 'absolute', top: '50%',
                left: `${fraction * 100}%`,
                transform: 'translate(-50%, -50%)',
                width: 14, height: 14, borderRadius: '50%',
                background: '#FFD700',
                boxShadow: '0 0 8px rgba(255,200,0,0.6)',
                border: '2px solid rgba(255,255,255,0.6)',
              }} />
            )}
          </div>
          {/* Night moon indicator */}
          {!isDaytime && weather && (
            <div style={{ textAlign: 'center', fontSize: 9, color: 'var(--text-muted)', marginTop: 4 }}>
              {now < riseMs ? 'Before sunrise' : 'After sunset'}
            </div>
          )}
        </div>

        {/* Sunset */}
        <div style={{ flexShrink: 0, textAlign: 'center', minWidth: 48 }}>
          <div style={{ fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Set</div>
          <div style={{ fontSize: 14, fontWeight: 300, color: 'var(--text-primary)', lineHeight: 1.3 }}>
            {weather ? formatSunTime(weather.daily.sunset) : '—'}
          </div>
        </div>

        <div style={{ width: '0.5px', height: 28, background: 'var(--border)', flexShrink: 0 }} />

        {/* Day length */}
        <div style={{ flexShrink: 0, textAlign: 'center', minWidth: 44 }}>
          <div style={{ fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Day</div>
          <div style={{ fontSize: 13, fontWeight: 300, color: 'var(--text-secondary)', lineHeight: 1.3 }}>{dayLen}</div>
        </div>
      </div>
    </Card>
  );
}
