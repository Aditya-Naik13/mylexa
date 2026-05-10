import { useState, useEffect, useCallback } from 'react';
import type { CalendarEvent } from '../types/calendar';
import { GOOGLE_CLIENT_ID, POLL_INTERVALS } from '../config/constants';

export type CalendarStatus = 'idle' | 'connected' | 'error';

export function useCalendar() {
  const [events, setEvents] = useState<CalendarEvent[]>([]);
  const [status, setStatus] = useState<CalendarStatus>('idle');
  const [token, setToken] = useState<string | null>(() => localStorage.getItem('gcal_token'));

  const fetchEvents = useCallback(async (accessToken: string) => {
    const now = new Date();
    const start = new Date(now.getFullYear(), now.getMonth(), now.getDate()).toISOString();
    const end = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 23, 59, 59).toISOString();
    const params = new URLSearchParams({
      timeMin: start,
      timeMax: end,
      singleEvents: 'true',
      orderBy: 'startTime',
      maxResults: '4',
    });
    const res = await fetch(
      `https://www.googleapis.com/calendar/v3/calendars/primary/events?${params}`,
      { headers: { Authorization: `Bearer ${accessToken}` } },
    );
    if (res.status === 401) {
      localStorage.removeItem('gcal_token');
      setToken(null);
      setStatus('idle');
      return;
    }
    const json = await res.json();
    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const parsed: CalendarEvent[] = (json.items ?? []).map((item: any) => ({
      id: item.id,
      summary: item.summary ?? '(No title)',
      start: item.start.dateTime ?? item.start.date,
      end: item.end.dateTime ?? item.end.date,
      colorId: item.colorId,
      allDay: !item.start.dateTime,
    }));
    setEvents(parsed);
    setStatus('connected');
  }, []);

  const connect = useCallback(() => {
    if (!GOOGLE_CLIENT_ID) return;
    // @ts-expect-error google identity services
    const client = google.accounts.oauth2.initTokenClient({
      client_id: GOOGLE_CLIENT_ID,
      scope: 'https://www.googleapis.com/auth/calendar.readonly',
      callback: (response: { access_token: string }) => {
        localStorage.setItem('gcal_token', response.access_token);
        setToken(response.access_token);
        fetchEvents(response.access_token);
      },
    });
    client.requestAccessToken();
  }, [fetchEvents]);

  useEffect(() => {
    if (!token) return;
    fetchEvents(token);
    const id = setInterval(() => fetchEvents(token), POLL_INTERVALS.calendar);
    return () => clearInterval(id);
  }, [token, fetchEvents]);

  return { events, status, connect };
}
