import { useClock } from '../../hooks/useClock';
import { formatDate } from '../../lib/formatters';
import { LOCATION } from '../../config/location';

function getGoaTime(now: Date): { hour: number; mm: string; ampm: string } {
  const goaStr = now.toLocaleTimeString('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
  const [timePart, period] = goaStr.split(' ');
  const [h, m] = timePart.split(':');
  return { hour: parseInt(h, 10), mm: m, ampm: period };
}

export function ClockWidget() {
  const now = useClock();

  const rawHour = now.getHours();
  const hour = rawHour % 12 || 12;
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ampm = rawHour < 12 ? 'AM' : 'PM';

  const goa = getGoaTime(now);

  return (
    <div style={{ display: 'flex', flexDirection: 'column' }}>
      {/* Clocks row */}
      <div style={{ display: 'flex', alignItems: 'flex-end', gap: 18 }}>

        {/* Primary */}
        <div style={{ display: 'flex', alignItems: 'flex-start', lineHeight: 1 }}>
          <span style={{
            fontSize: 96,
            fontWeight: 200,
            letterSpacing: '-5px',
            color: 'var(--text-primary)',
            fontVariantNumeric: 'tabular-nums',
          }}>
            {hour}
            <span style={{ opacity: 0.4, animation: 'blink 2s step-start infinite' }}>:</span>
            {mm}
          </span>
          <span style={{
            fontSize: 18,
            fontWeight: 400,
            color: 'var(--text-muted)',
            paddingTop: 18,
            paddingLeft: 6,
            letterSpacing: '0.04em',
          }}>
            {ampm}
          </span>
        </div>

        {/* Divider */}
        <div style={{ width: '0.5px', height: 52, background: 'var(--border)', flexShrink: 0, marginBottom: 8 }} />

        {/* Secondary — Goa */}
        <div style={{ paddingBottom: 8, marginLeft: 32 }}>
          <div style={{ fontSize: 11, color: 'var(--text-muted)', letterSpacing: '0.06em', textTransform: 'uppercase', marginBottom: 3 }}>
            Goa
          </div>
          <div style={{ display: 'flex', alignItems: 'baseline', gap: 4 }}>
            <span style={{
              fontSize: 40,
              fontWeight: 200,
              letterSpacing: '-2px',
              color: 'var(--text-secondary)',
              fontVariantNumeric: 'tabular-nums',
              lineHeight: 1,
            }}>
              {goa.hour}:{goa.mm}
            </span>
            <span style={{ fontSize: 14, fontWeight: 400, color: 'var(--text-muted)', letterSpacing: '0.03em' }}>
              {goa.ampm}
            </span>
          </div>
        </div>
      </div>

      {/* Date + city */}
      <div style={{ fontSize: 15, color: 'var(--text-secondary)', fontWeight: 400, letterSpacing: '0.01em', marginTop: 6 }}>
        {formatDate(now)}
      </div>
      <div style={{ fontSize: 12, color: 'var(--text-muted)', fontWeight: 400, marginTop: 2, letterSpacing: '0.02em' }}>
        {LOCATION.city}
      </div>
    </div>
  );
}
