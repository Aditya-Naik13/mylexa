import { Card } from '../layout/Card';
import { UVBar, uvLabel, uvColor } from '../ui/UVBar';
import type { WeatherData } from '../../types/weather';
import { formatHour } from '../../lib/formatters';

function uvRecommendation(index: number): string {
  if (index <= 2) return 'No protection needed';
  if (index <= 5) return 'Wear sunglasses outside';
  if (index <= 7) return 'Apply SPF 30+, seek shade';
  if (index <= 10) return 'SPF 50+, hat, limit time outside';
  return 'Avoid going outside';
}

interface Props {
  weather: WeatherData | null;
}

export function UVCard({ weather }: Props) {
  const uvNow = weather?.current.uvIndex ?? null;
  const uvMax = weather?.daily.uvIndexMax ?? null;

  const peakIdx = weather
    ? weather.hourly.uvIndex.indexOf(Math.max(...weather.hourly.uvIndex))
    : -1;
  const peakTime = peakIdx >= 0 && weather ? formatHour(weather.hourly.time[peakIdx]) : null;

  return (
    <Card style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between' }}>
      <div>
        <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 8 }}>
          UV Index
        </div>
        <div style={{ display: 'flex', alignItems: 'baseline', gap: 8 }}>
          <div
            style={{
              fontSize: 36,
              fontWeight: 300,
              color: uvNow !== null ? uvColor(uvNow) : 'var(--text-primary)',
              lineHeight: 1,
              fontVariantNumeric: 'tabular-nums',
            }}
          >
            {uvNow !== null ? uvNow.toFixed(1) : '—'}
          </div>
          <div style={{ fontSize: 14, color: 'var(--text-secondary)', fontWeight: 400 }}>
            {uvNow !== null ? uvLabel(uvNow) : ''}
          </div>
        </div>
        {uvNow !== null && <UVBar value={uvNow} />}
      </div>
      <div style={{ marginTop: 10 }}>
        {peakTime && uvMax !== null && (
          <div style={{ fontSize: 11, color: 'var(--text-secondary)' }}>Peak {uvMax} at {peakTime}</div>
        )}
        <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 3, lineHeight: 1.4 }}>
          {uvNow !== null ? uvRecommendation(uvNow) : ''}
        </div>
      </div>
    </Card>
  );
}
