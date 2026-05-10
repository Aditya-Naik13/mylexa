import { useState, useEffect, useCallback } from 'react';
import type { NWSAlert } from '../types/alerts';
import { buildNWSURL, parseNWSAlerts } from '../lib/nws';
import { POLL_INTERVALS } from '../config/constants';

export function useAlerts(): { nwsAlerts: NWSAlert[]; refetch: () => void } {
  const [nwsAlerts, setNwsAlerts] = useState<NWSAlert[]>([]);

  const fetchAlerts = useCallback(async () => {
    try {
      const res = await fetch(buildNWSURL());
      const json = await res.json();
      setNwsAlerts(parseNWSAlerts(json));
    } catch {
      // keep last known alerts
    }
  }, []);

  useEffect(() => {
    fetchAlerts();
    const id = setInterval(fetchAlerts, POLL_INTERVALS.alerts);
    return () => clearInterval(id);
  }, [fetchAlerts]);

  return { nwsAlerts, refetch: fetchAlerts };
}
