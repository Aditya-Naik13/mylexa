import { useClock } from '../../hooks/useClock';
import { formatDate } from '../../lib/formatters';

function getGoaTime(now: Date): string {
  return now.toLocaleTimeString('en-US', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
    hour12: true,
  });
}

export function ClockWidget() {
  const now = useClock();

  const rawHour = now.getHours();
  const hour = rawHour % 12 || 12;
  const mm = String(now.getMinutes()).padStart(2, '0');
  const ampm = rawHour < 12 ? 'AM' : 'PM';

  return (
    <div>
      <div style={{ display: 'flex', alignItems: 'flex-start', lineHeight: 1 }}>
        <span style={{
          fontSize: 136,
          fontWeight: 700,
          letterSpacing: '-6px',
          color: '#fff',
          fontVariantNumeric: 'tabular-nums',
        }}>
          {hour}
          <span style={{ animation: 'blink 2s ease-in-out infinite', position: 'relative', bottom: 10 }}>:</span>
          {mm}
        </span>
        <span style={{
          fontSize: 20,
          fontWeight: 400,
          color: 'rgba(255,255,255,0.6)',
          paddingTop: 26,
          paddingLeft: 8,
          letterSpacing: '-0.5px',
        }}>
          {ampm}
        </span>
      </div>

      <div style={{ fontSize: 13, letterSpacing: '-0.2px', color: 'rgba(255,255,255,0.75)', marginTop: 4 }}>
        {formatDate(now)}
      </div>

      <div style={{ fontSize: 12, letterSpacing: '-0.2px', color: 'rgba(255,255,255,0.5)', marginTop: 6 }}>
        Goa · {getGoaTime(now)}
      </div>
    </div>
  );
}
