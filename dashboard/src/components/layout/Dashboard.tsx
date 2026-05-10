import { useState, useEffect } from 'react';
import { ClockWidget } from '../widgets/ClockWidget';
import { GreetingWidget } from '../widgets/GreetingWidget';
import { AlertPill } from '../widgets/AlertPill';
import { WeatherCard } from '../widgets/WeatherCard';
import { UVWidget } from '../widgets/UVWidget';
import { AQWidget } from '../widgets/AQWidget';
import { FeelsLikeWidget } from '../widgets/FeelsLikeWidget';
import { SunWidget } from '../widgets/SunWidget';
import { ForecastCard } from '../widgets/ForecastCard';
import { NewsCard } from '../widgets/NewsCard';
import { useWeather } from '../../hooks/useWeather';
import { useAlerts } from '../../hooks/useAlerts';
import { useNews } from '../../hooks/useNews';
import { useTheme } from '../../hooks/useTheme';
import { evaluateAlerts, isDismissedToday } from '../../lib/alerts';

export function Dashboard() {
  const { weather, airQuality, stale: weatherStale, refetch: refetchWeather } = useWeather();
  const { nwsAlerts, refetch: refetchAlerts } = useAlerts();
  const { headlines, stale: newsStale } = useNews();

  useTheme(weather?.daily.sunrise, weather?.daily.sunset);

  const [dismissedAlert, setDismissedAlert] = useState(() => isDismissedToday());
  const activeAlerts = !dismissedAlert && weather
    ? evaluateAlerts(weather, nwsAlerts)
    : [];

  useEffect(() => {
    function onVisible() {
      if (document.visibilityState === 'visible') {
        refetchWeather();
        refetchAlerts();
      }
    }
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [refetchWeather, refetchAlerts]);

  useEffect(() => {
    const now = new Date();
    const nextReload = new Date();
    nextReload.setHours(3, 0, 0, 0);
    if (nextReload <= now) nextReload.setDate(nextReload.getDate() + 1);
    const ms = nextReload.getTime() - now.getTime();
    const t = setTimeout(() => window.location.reload(), ms);
    return () => clearTimeout(t);
  }, []);

  return (
    <div style={{
      display: 'grid',
      gridTemplateColumns: '1fr 1fr',
      gap: 10,
      padding: 18,
      height: '100vh',
      width: '100vw',
      boxSizing: 'border-box',
      background: 'var(--bg-base)',
    }}>

      {/* ── Left column: Greeting + Clock (40%) + News (60%) ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minHeight: 0 }}>
        <div style={{ flex: 2, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 4, paddingLeft: 28 }}>
          <GreetingWidget />
          <ClockWidget />
          {activeAlerts.length > 0 && (
            <AlertPill alerts={activeAlerts} onDismiss={() => setDismissedAlert(true)} />
          )}
        </div>
        <div style={{ flex: 3, minHeight: 0, position: 'relative' }}>
          <img
            src="/lechat.gif"
            alt=""
            style={{
              position: 'absolute',
              top: -82,
              right: 14,
              height: 128,
              width: 'auto',
              zIndex: 10,
              pointerEvents: 'none',
            }}
          />
          <NewsCard headlines={headlines} stale={newsStale} />
        </div>
      </div>

      {/* ── Right column ── */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, minHeight: 0, overflow: 'hidden' }}>

        {/* Weather card — fills remaining space */}
        <div style={{ flex: 1, minHeight: 0 }}>
          <WeatherCard weather={weather} stale={weatherStale} />
        </div>

        {/* Detail widgets — 2 flat rows of 2 */}
        <div style={{ display: 'flex', gap: 10, flexShrink: 0 }}>
          <div style={{ flex: 1 }}><UVWidget weather={weather} /></div>
          <div style={{ flex: 1 }}><AQWidget airQuality={airQuality} stale={weatherStale} /></div>
        </div>
        <div style={{ display: 'flex', gap: 10, flexShrink: 0 }}>
          <div style={{ flex: 1 }}><FeelsLikeWidget weather={weather} /></div>
          <div style={{ flex: 1 }}><SunWidget weather={weather} /></div>
        </div>

        {/* 5-day compact strip */}
        <div style={{ flexShrink: 0 }}>
          <ForecastCard weather={weather} />
        </div>

      </div>
    </div>
  );
}
