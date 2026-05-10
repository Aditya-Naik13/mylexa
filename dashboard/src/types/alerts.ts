export type AlertSeverity = 'critical' | 'warning' | 'info';
export type AlertType = 'official' | 'rain' | 'uv' | 'heat' | 'cold';

export interface Alert {
  type: AlertType;
  severity: AlertSeverity;
  message: string;
}

export interface NWSAlert {
  event: string;
  headline: string;
  severity: string;
}
