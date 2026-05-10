import { useState, useEffect } from 'react';
import type { Alert } from '../../types/alerts';
import { dismissAlert } from '../../lib/alerts';

interface Props {
  alerts: Alert[];
  onDismiss: () => void;
}

export function AlertPill({ alerts, onDismiss }: Props) {
  const [idx, setIdx] = useState(0);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (alerts.length < 2) return;
    const id = setInterval(() => {
      setVisible(false);
      setTimeout(() => {
        setIdx(prev => (prev + 1) % alerts.length);
        setVisible(true);
      }, 400);
    }, 5000);
    return () => clearInterval(id);
  }, [alerts.length]);

  function handleDismiss() {
    dismissAlert();
    onDismiss();
  }

  const alert = alerts[idx];
  const isCritical = alert.severity === 'critical';
  const isInfo = alert.severity === 'info';

  const bg     = isCritical ? 'rgba(240,112,112,0.12)' : isInfo ? 'rgba(106,173,245,0.1)' : 'var(--alert-bg)';
  const border = isCritical ? 'rgba(240,112,112,0.3)'  : isInfo ? 'rgba(106,173,245,0.25)' : 'var(--alert-border)';
  const color  = isCritical ? 'var(--accent-red)'      : isInfo ? 'var(--accent-blue)'     : 'var(--alert-text)';

  return (
    <div style={{
      display: 'flex',
      alignItems: 'center',
      gap: 8,
      marginTop: 10,
      padding: '6px 10px 6px 12px',
      borderRadius: 20,
      background: bg,
      border: `0.5px solid ${border}`,
      maxWidth: '100%',
      alignSelf: 'flex-start',
    }}>
      {/* Cycling content */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 7,
        opacity: visible ? 1 : 0,
        transition: 'opacity 0.4s ease',
        flex: 1,
        minWidth: 0,
      }}>
        <span style={{ fontSize: 14, flexShrink: 0 }}>{alert.icon}</span>
        <span style={{
          fontSize: 11,
          color,
          whiteSpace: 'nowrap',
          overflow: 'hidden',
          textOverflow: 'ellipsis',
        }}>
          {alert.message}
        </span>
        {alerts.length > 1 && (
          <span style={{ fontSize: 10, color, opacity: 0.5, flexShrink: 0 }}>
            {idx + 1}/{alerts.length}
          </span>
        )}
      </div>

      {/* Dismiss */}
      <button
        onClick={handleDismiss}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color,
          opacity: 0.6,
          fontSize: 12,
          padding: '0 2px',
          flexShrink: 0,
          lineHeight: 1,
          display: 'flex',
          alignItems: 'center',
        }}
        aria-label="Dismiss"
      >
        ✕
      </button>
    </div>
  );
}
