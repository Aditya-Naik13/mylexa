import { Card } from '../layout/Card';
import type { CalendarEvent } from '../../types/calendar';
import type { CalendarStatus } from '../../hooks/useCalendar';

const EVENT_COLORS: Record<string, string> = {
  '1': '#a4bdfc', '2': '#7ae7bf', '3': '#dbadff', '4': '#ff887c',
  '5': '#fbd75b', '6': '#ffb878', '7': '#46d6db', '8': '#e1e1e1',
  '9': '#5484ed', '10': '#51b749', '11': '#dc2127',
};

function isUpcoming(event: CalendarEvent): boolean {
  if (event.allDay) return false;
  const start = new Date(event.start);
  const diff = start.getTime() - Date.now();
  return diff >= 0 && diff <= 30 * 60 * 1000;
}

function formatEventTime(event: CalendarEvent): string {
  if (event.allDay) return 'All day';
  const d = new Date(event.start);
  return d.toLocaleTimeString('en-US', { hour: 'numeric', minute: '2-digit', hour12: true });
}

interface Props {
  events: CalendarEvent[];
  status: CalendarStatus;
  onConnect: () => void;
}

export function CalendarCard({ events, status, onConnect }: Props) {
  return (
    <Card style={{ display: 'flex', flexDirection: 'column' }}>
      <div style={{ fontSize: 10, fontWeight: 500, letterSpacing: '0.08em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 10 }}>
        Today
      </div>

      {status === 'idle' && (
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'center', alignItems: 'center', gap: 8 }}>
          <div style={{ fontSize: 12, color: 'var(--text-muted)' }}>Calendar not connected</div>
          <button
            onClick={onConnect}
            style={{
              fontSize: 11,
              padding: '5px 12px',
              borderRadius: 6,
              border: '0.5px solid var(--border)',
              background: 'var(--bg-surface-2)',
              color: 'var(--text-secondary)',
              cursor: 'pointer',
            }}
          >
            Connect Google Calendar
          </button>
        </div>
      )}

      {status === 'connected' && events.length === 0 && (
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <span style={{ fontSize: 13, color: 'var(--text-muted)' }}>No events today</span>
        </div>
      )}

      {status === 'connected' && events.length > 0 && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: 7 }}>
          {events.map(event => {
            const upcoming = isUpcoming(event);
            const dotColor = EVENT_COLORS[event.colorId ?? '9'] ?? EVENT_COLORS['9'];
            return (
              <div
                key={event.id}
                style={{
                  display: 'flex',
                  alignItems: 'flex-start',
                  gap: 8,
                  padding: '6px 8px',
                  borderRadius: 8,
                  background: upcoming ? 'var(--bg-surface-2)' : 'transparent',
                  border: upcoming ? '0.5px solid var(--border)' : '0.5px solid transparent',
                }}
              >
                <div style={{ width: 6, height: 6, borderRadius: '50%', background: dotColor, marginTop: 4, flexShrink: 0 }} />
                <div style={{ flex: 1, minWidth: 0 }}>
                  <div style={{ fontSize: 13, color: 'var(--text-primary)', lineHeight: 1.3, overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap' }}>
                    {event.summary}
                  </div>
                  <div style={{ fontSize: 11, color: 'var(--text-muted)', marginTop: 1 }}>
                    {formatEventTime(event)}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </Card>
  );
}
