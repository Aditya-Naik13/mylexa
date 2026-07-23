import { useEffect } from 'react';
import { GreetingWidget } from '../widgets/GreetingWidget';
import { ClockWidget } from '../widgets/ClockWidget';
import { ConditionsCard } from '../widgets/ConditionsCard';
import { GlassCard } from '../ui/GlassCard';
import { PhotoBackground } from './PhotoBackground';
import { useWeather } from '../../hooks/useWeather';

export function Dashboard() {
  const { weather, refetch: refetchWeather } = useWeather();

  useEffect(() => {
    function onVisible() {
      if (document.visibilityState === 'visible') {
        refetchWeather();
      }
    }
    document.addEventListener('visibilitychange', onVisible);
    return () => document.removeEventListener('visibilitychange', onVisible);
  }, [refetchWeather]);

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
    <div style={{ position: 'fixed', inset: 0 }}>
      <PhotoBackground />

      <div style={{
        position: 'fixed',
        top: '50%',
        right: 40,
        transform: 'translateY(-50%)',
        display: 'flex',
        flexDirection: 'column',
        gap: 16,
        width: 320,
        zIndex: 10,
      }}>
        <GlassCard>
          <GreetingWidget />
          <ClockWidget />
        </GlassCard>

        <ConditionsCard weather={weather} />
      </div>
    </div>
  );
}
