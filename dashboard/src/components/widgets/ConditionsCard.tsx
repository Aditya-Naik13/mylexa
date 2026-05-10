import { Card } from '../layout/Card';
import type { WeatherData } from '../../types/weather';
import { windDirection } from '../../lib/formatters';

function WindArrow({ deg }: { deg: number }) {
  return (
    <svg width="28" height="28" viewBox="0 0 28 28">
      <circle cx="14" cy="14" r="12" fill="var(--bg-surface-2)" stroke="var(--border)" strokeWidth="1"/>
      <g transform={`rotate(${deg}, 14, 14)`}>
        <polygon points="14,4 11,18 14,16 17,18" fill="var(--accent-blue)"/>
        <line x1="14" y1="16" x2="14" y2="22" stroke="var(--text-muted)" strokeWidth="1.5"/>
      </g>
    </svg>
  );
}

function HumidityArc({ pct }: { pct: number }) {
  const r = 12, circ = 2 * Math.PI * r;
  const filled = (pct / 100) * circ * 0.75;
  return (
    <svg width="32" height="32" viewBox="0 0 32 32">
      <circle cx="16" cy="16" r={r} fill="none" stroke="var(--border)" strokeWidth="3"
        strokeDasharray={`${circ * 0.75} ${circ * 0.25}`}
        strokeDashoffset={circ * 0.125}
        strokeLinecap="round"
        transform="rotate(135 16 16)"
      />
      <circle cx="16" cy="16" r={r} fill="none" stroke="var(--accent-blue)" strokeWidth="3"
        strokeDasharray={`${filled} ${circ - filled}`}
        strokeDashoffset={circ * 0.125}
        strokeLinecap="round"
        transform="rotate(135 16 16)"
      />
    </svg>
  );
}

interface Props {
  weather: WeatherData | null;
}

export function ConditionsCard({ weather }: Props) {
  const windSpd = weather ? Math.round(weather.current.windSpeed) : null;
  const windDir = weather ? weather.current.windDirection : 0;
  const humidity = weather ? weather.current.humidity : null;
  const pressure = weather ? Math.round(weather.current.pressure) : null;

  const labelStyle = { fontSize: 9, fontWeight: 600, letterSpacing: '0.09em', textTransform: 'uppercase' as const, color: 'var(--text-muted)', marginBottom: 6 };
  const valStyle = { fontSize: 22, fontWeight: 300, color: 'var(--text-primary)', lineHeight: 1, fontVariantNumeric: 'tabular-nums' as const };
  const unitStyle = { fontSize: 11, color: 'var(--text-secondary)' };

  return (
    <Card style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div style={{ fontSize: 9, fontWeight: 600, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 10 }}>
        Conditions
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: '1fr 1px 1fr 1px 1fr', gap: 0, flex: 1, alignItems: 'center' }}>
        {/* Wind */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <div style={labelStyle}>Wind</div>
          <WindArrow deg={windDir} />
          <div style={{ textAlign: 'center', marginTop: 4 }}>
            <span style={valStyle}>{windSpd ?? '—'}</span>
            {windSpd !== null && <span style={unitStyle}> km/h</span>}
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>
            {weather ? windDirection(windDir) : ''}
          </div>
        </div>

        <div style={{ width: '0.5px', background: 'var(--border)', alignSelf: 'stretch' }} />

        {/* Humidity */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <div style={labelStyle}>Humidity</div>
          <HumidityArc pct={humidity ?? 0} />
          <div style={{ textAlign: 'center', marginTop: 4 }}>
            <span style={valStyle}>{humidity ?? '—'}</span>
            {humidity !== null && <span style={unitStyle}>%</span>}
          </div>
        </div>

        <div style={{ width: '0.5px', background: 'var(--border)', alignSelf: 'stretch' }} />

        {/* Pressure */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 4 }}>
          <div style={labelStyle}>Pressure</div>
          <div style={{ width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <svg width="24" height="24" viewBox="0 0 24 24">
              <circle cx="12" cy="12" r="10" fill="none" stroke="var(--border)" strokeWidth="1.5"/>
              <circle cx="12" cy="12" r="3" fill="var(--accent-amber)"/>
              <line x1="12" y1="3" x2="12" y2="7" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="12" y1="17" x2="12" y2="21" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="3" y1="12" x2="7" y2="12" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round"/>
              <line x1="17" y1="12" x2="21" y2="12" stroke="var(--text-muted)" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </div>
          <div style={{ textAlign: 'center', marginTop: 4 }}>
            <span style={valStyle}>{pressure ?? '—'}</span>
          </div>
          <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>hPa</div>
        </div>
      </div>
    </Card>
  );
}
