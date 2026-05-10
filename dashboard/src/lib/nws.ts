import type { NWSAlert } from '../types/alerts';
import { LOCATION } from '../config/location';

export function buildNWSURL(): string {
  return `https://api.weather.gov/alerts/active?point=${LOCATION.lat},${LOCATION.lon}`;
}

// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function parseNWSAlerts(json: any): NWSAlert[] {
  if (!json.features) return [];
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  return json.features.map((f: any) => ({
    event: f.properties.event ?? '',
    headline: f.properties.headline ?? f.properties.event ?? '',
    severity: f.properties.severity ?? 'Unknown',
  }));
}
