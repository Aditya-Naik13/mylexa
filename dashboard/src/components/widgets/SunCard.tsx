import { Card } from '../layout/Card';
import type { WeatherData } from '../../types/weather';
import { formatSunTime } from '../../lib/formatters';

interface Props {
  weather: WeatherData | null;
}

const CX = 100, CY = 100, R = 82;

export function SunCard({ weather }: Props) {
  const now = Date.now();
  const riseMs = weather ? new Date(weather.daily.sunrise).getTime() : 0;
  const setMs = weather ? new Date(weather.daily.sunset).getTime() : 0;

  const fraction = weather
    ? Math.max(0, Math.min(1, (now - riseMs) / (setMs - riseMs)))
    : 0.5;

  const isDaytime = weather ? now > riseMs && now < setMs : false;

  // Arc goes from left (CX-R, CY) through top (CX, CY-R) to right (CX+R, CY)
  // angle=π at fraction=0 (left), angle=0 at fraction=1 (right)
  const angle = Math.PI * (1 - fraction);
  const sunX = CX + R * Math.cos(angle);
  const sunY = CY - R * Math.sin(angle);

  const arcPath = `M ${CX - R} ${CY} A ${R} ${R} 0 0 0 ${CX + R} ${CY}`;
  const filledPath = fraction > 0.001
    ? `M ${CX - R} ${CY} A ${R} ${R} 0 ${fraction > 0.5 ? 1 : 0} 0 ${sunX.toFixed(1)} ${sunY.toFixed(1)}`
    : null;

  const dayMs = setMs - riseMs;
  const dayH = Math.floor(dayMs / 3_600_000);
  const dayM = Math.round((dayMs % 3_600_000) / 60_000);
  const dayLen = weather ? `${dayH}h ${dayM}m` : '—';

  return (
    <Card style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 6 }}>
        Sun
      </div>

      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center' }}>
        <svg viewBox="0 0 200 108" style={{ width: '100%', overflow: 'visible' }}>
          {/* Horizon line */}
          <line x1={CX - R - 10} y1={CY} x2={CX + R + 10} y2={CY} stroke="var(--border)" strokeWidth="1" />
          {/* Sky gradient fill */}
          <defs>
            <linearGradient id="sky-grad" x1="0" y1="1" x2="0" y2="0">
              <stop offset="0%" stopColor="var(--accent-amber)" stopOpacity="0.04" />
              <stop offset="100%" stopColor="var(--accent-amber)" stopOpacity="0.12" />
            </linearGradient>
            <clipPath id="arc-clip">
              <path d={`${arcPath} L ${CX + R} ${CY} Z`} />
            </clipPath>
          </defs>
          <path d={`${arcPath} L ${CX + R} ${CY} Z`} fill="url(#sky-grad)" />
          {/* Background arc (dashed) */}
          <path d={arcPath} fill="none" stroke="var(--border)" strokeWidth="1.5" strokeDasharray="4 5" strokeLinecap="round" />
          {/* Progress arc */}
          {filledPath && (
            <path d={filledPath} fill="none" stroke="var(--accent-amber)" strokeWidth="2.5" strokeLinecap="round" />
          )}
          {/* Sunrise endpoint */}
          <circle cx={CX - R} cy={CY} r={3.5} fill="var(--accent-amber)" opacity="0.7" />
          {/* Sunset endpoint */}
          <circle cx={CX + R} cy={CY} r={3.5} fill="var(--accent-amber)" opacity="0.3" />
          {/* Sun glow + dot */}
          {isDaytime && (
            <>
              <circle cx={sunX} cy={sunY} r={14} fill="#FFB300" opacity="0.12" />
              <circle cx={sunX} cy={sunY} r={8} fill="#FFD700" opacity="0.9" />
              <circle cx={sunX} cy={sunY} r={4} fill="#FFF9C4" />
            </>
          )}
        </svg>

        <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 4, padding: '0 4px' }}>
          <div>
            <div style={{ fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Rise</div>
            <div style={{ fontSize: 13, fontWeight: 300, color: 'var(--text-primary)', lineHeight: 1.3 }}>
              {weather ? formatSunTime(weather.daily.sunrise) : '—'}
            </div>
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Day</div>
            <div style={{ fontSize: 12, fontWeight: 300, color: 'var(--text-secondary)', lineHeight: 1.3 }}>{dayLen}</div>
          </div>
          <div style={{ textAlign: 'right' }}>
            <div style={{ fontSize: 9, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Set</div>
            <div style={{ fontSize: 13, fontWeight: 300, color: 'var(--text-primary)', lineHeight: 1.3 }}>
              {weather ? formatSunTime(weather.daily.sunset) : '—'}
            </div>
          </div>
        </div>
      </div>
    </Card>
  );
}
