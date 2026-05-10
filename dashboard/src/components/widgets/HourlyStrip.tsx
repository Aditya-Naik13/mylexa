import type { HourlyWeather } from '../../types/weather';

function normalise(temp: number, min: number, max: number): number {
  if (max === min) return 0.5;
  return (temp - min) / (max - min);
}

function barColor(n: number): string {
  if (n < 0.33) return 'var(--accent-blue)';
  if (n < 0.66) return 'var(--text-secondary)';
  return 'var(--accent-amber)';
}

interface Props {
  hourly: HourlyWeather;
  onDark?: boolean;
}

export function HourlyStrip({ hourly, onDark = false }: Props) {
  const now = new Date();
  const currentHour = now.getHours();

  // Show next 12 hours from current hour
  const startIdx = hourly.time.findIndex(t => new Date(t).getHours() >= currentHour);
  const slice = {
    time: hourly.time.slice(startIdx, startIdx + 12),
    temperature: hourly.temperature.slice(startIdx, startIdx + 12),
    precipitationProbability: hourly.precipitationProbability.slice(startIdx, startIdx + 12),
  };

  const temps = slice.temperature;
  const min = Math.min(...temps);
  const max = Math.max(...temps);

  return (
    <div
      style={{
        display: 'flex',
        alignItems: 'flex-end',
        gap: 4,
        height: 52,
        marginTop: 8,
      }}
    >
      {temps.map((temp, i) => {
        const n = normalise(temp, min, max);
        const barH = Math.max(8, Math.round(n * 36));
        const hasRain = slice.precipitationProbability[i] >= 40;
        const hour = new Date(slice.time[i]).getHours();
        const label = hour === 0 ? '12a' : hour < 12 ? `${hour}a` : hour === 12 ? '12p' : `${hour - 12}p`;

        return (
          <div
            key={i}
            style={{
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: 2,
            }}
          >
            {hasRain && (
              <div style={{ width: 3, height: 3, borderRadius: '50%', background: onDark ? 'rgba(255,255,255,0.7)' : 'var(--accent-blue)', marginBottom: 1 }} />
            )}
            <div
              style={{
                width: '100%',
                height: barH,
                background: onDark
                  ? (hasRain ? 'rgba(255,255,255,0.45)' : `rgba(255,255,255,${0.3 + n * 0.5})`)
                  : (hasRain ? 'rgba(106,173,245,0.55)' : barColor(n)),
                borderRadius: '2px 2px 1px 1px',
              }}
            />
            <div style={{ fontSize: 9, color: onDark ? 'rgba(255,255,255,0.6)' : 'var(--text-muted)', lineHeight: 1 }}>{label}</div>
          </div>
        );
      })}
    </div>
  );
}
