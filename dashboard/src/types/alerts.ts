export type AlertSeverity = 'critical' | 'warning' | 'info';
export type AlertType = 'official' | 'rain' | 'uv' | 'heat' | 'cold' | 'storm' | 'snow';

export interface Alert {
  type: AlertType;
  severity: AlertSeverity;
  message: string;
  icon: string;
}

export interface NWSAlert {
  event: string;
  headline: string;
  severity: string;
}
