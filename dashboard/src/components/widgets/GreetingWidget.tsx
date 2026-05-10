import { useClock } from '../../hooks/useClock';

function greeting(hour: number): string {
  if (hour >= 5 && hour < 12) return 'Good morning, Adi';
  if (hour >= 12 && hour < 17) return 'Good afternoon, Adi';
  if (hour >= 17 && hour < 21) return 'Good evening, Adi';
  return 'Good night, Adi';
}

export function GreetingWidget() {
  const now = useClock();
  return (
    <div style={{
      fontSize: 17,
      fontWeight: 400,
      color: 'var(--text-muted)',
      letterSpacing: '0.01em',
    }}>
      {greeting(now.getHours())}
    </div>
  );
}
