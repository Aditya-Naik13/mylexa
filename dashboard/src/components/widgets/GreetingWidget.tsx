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
      fontSize: 12,
      fontWeight: 500,
      color: 'rgba(255,255,255,0.6)',
      letterSpacing: '-0.2px',
      marginBottom: 10,
    }}>
      {greeting(now.getHours())}
    </div>
  );
}
