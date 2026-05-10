import { useClock } from '../../hooks/useClock';

function greeting(hour: number): string {
  if (hour >= 5 && hour < 12) return 'Good Morning, Adi';
  if (hour >= 12 && hour < 17) return 'Good Afternoon, Adi';
  if (hour >= 17 && hour < 21) return 'Good Evening, Adi';
  return 'Good Night, Adi';
}

export function GreetingWidget() {
  const now = useClock();
  return (
    <div style={{
      fontSize: 17,
      fontWeight: 400,
      color: 'var(--text-primary)',
      letterSpacing: '0.01em',
    }}>
      {greeting(now.getHours())}
    </div>
  );
}
