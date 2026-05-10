import type { HourlyWeather } from '../../types/weather';
import { MinimalWeatherIcon } from './MinimalWeatherIcon';

interface Props {
  hourly: HourlyWeather;
  onDark?: boolean;
}

export function HourlyStrip({ hourly, onDark = false }: Props) {
  const now = new Date();
  const currentHour = now.getHours();

  const startIdx = hourly.time.findIndex(t => new Date(t).getHours() >= currentHour);
  const slice = {
    time:                    hourly.time.slice(startIdx, startIdx + 12),
    temperature:             hourly.temperature.slice(startIdx, startIdx + 12),
    precipitationProbability:hourly.precipitationProbability.slice(startIdx, startIdx + 12),
    weatherCode:             hourly.weatherCode.slice(startIdx, startIdx + 12),
  };

  const textColor = onDark ? 'rgba(255,255,255,0.65)' : 'var(--text-muted)';
  const tempColor = onDark ? 'rgba(255,255,255,0.9)'  : 'var(--text-primary)';
  const rainColor = onDark ? 'rgba(150,210,255,0.9)'  : 'var(--accent-blue)';

  return (
    <div style={{ display: 'flex', gap: 2, paddingTop: 6 }}>
      {slice.time.map((t, i) => {
        const hour = new Date(t).getHours();
        const label = hour === 0 ? '12a' : hour < 12 ? `${hour}a` : hour === 12 ? '12p' : `${hour - 12}p`;
        const temp = Math.round(slice.temperature[i]);
        const rain = slice.precipitationProbability[i];
        const code = slice.weatherCode[i];
        const isFirst = i === 0;

        return (
          <div key={i} style={{
            flex: 1,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 4,
            paddingTop: 4,
            paddingBottom: 4,
            borderLeft: isFirst ? 'none' : `0.5px solid ${onDark ? 'rgba(255,255,255,0.08)' : 'var(--border)'}`,
          }}>
            {/* Hour label */}
            <div style={{ fontSize: 9, color: textColor, lineHeight: 1 }}>{label}</div>
            {/* Weather icon */}
            <MinimalWeatherIcon code={code} size={20} />
            {/* Temp */}
            <div style={{ fontSize: 10, fontWeight: 500, color: tempColor, lineHeight: 1, fontVariantNumeric: 'tabular-nums' }}>
              {temp}°
            </div>
            {/* Rain % — only if notable */}
            {rain >= 20 && (
              <div style={{ fontSize: 9, color: rainColor, lineHeight: 1 }}>{rain}%</div>
            )}
          </div>
        );
      })}
    </div>
  );
}
