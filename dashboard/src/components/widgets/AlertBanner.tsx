import type { Alert } from '../../types/alerts';
import { dismissAlert } from '../../lib/alerts';

interface Props {
  alerts: Alert[];
  onClose: () => void;
  onDismiss: () => void;
}

export function AlertBanner({ alerts, onClose, onDismiss }: Props) {
  if (alerts.length === 0) return null;

  function handleDismiss() {
    dismissAlert();
    onDismiss();
  }

  const hasCritical = alerts.some(a => a.severity === 'critical');

  return (
    <div
      onClick={onClose}
      style={{
        position: 'fixed',
        inset: 0,
        background: 'rgba(0,0,0,0.55)',
        backdropFilter: 'blur(6px)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 100,
      }}
    >
      {/* Card — stop propagation so clicking card doesn't close overlay */}
      <div
        onClick={e => e.stopPropagation()}
        style={{
          background: 'var(--bg-surface)',
          border: `0.5px solid ${hasCritical ? 'rgba(240,112,112,0.35)' : 'var(--border)'}`,
          borderRadius: 20,
          padding: '28px 32px',
          width: 420,
          maxWidth: 'calc(100vw - 48px)',
          boxShadow: '0 24px 64px rgba(0,0,0,0.4)',
        }}
      >
        {/* Header */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: 20 }}>
          <div>
            <div style={{ fontSize: 11, fontWeight: 600, letterSpacing: '0.09em', textTransform: 'uppercase', color: 'var(--text-muted)', marginBottom: 4 }}>
              Today's Briefing
            </div>
            <div style={{ fontSize: 18, fontWeight: 300, color: 'var(--text-primary)' }}>
              Heads up for today
            </div>
          </div>
          <button
            onClick={onClose}
            style={{
              background: 'var(--bg-surface-2)',
              border: '0.5px solid var(--border)',
              borderRadius: '50%',
              width: 32,
              height: 32,
              cursor: 'pointer',
              color: 'var(--text-muted)',
              fontSize: 14,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              flexShrink: 0,
              marginLeft: 16,
            }}
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        {/* Alert list */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          {alerts.map((alert, i) => {
            const isCritical = alert.severity === 'critical';
            const isInfo = alert.severity === 'info';
            const bg = isCritical ? 'rgba(240,112,112,0.1)' : isInfo ? 'rgba(106,173,245,0.08)' : 'var(--alert-bg)';
            const border = isCritical ? 'rgba(240,112,112,0.25)' : isInfo ? 'rgba(106,173,245,0.2)' : 'var(--alert-border)';
            const color = isCritical ? 'var(--accent-red)' : isInfo ? 'var(--accent-blue)' : 'var(--alert-text)';
            return (
              <div key={i} style={{
                display: 'flex',
                alignItems: 'flex-start',
                gap: 12,
                padding: '10px 14px',
                borderRadius: 12,
                background: bg,
                border: `0.5px solid ${border}`,
              }}>
                <span style={{ fontSize: 18, flexShrink: 0, lineHeight: 1.3 }}>{alert.icon}</span>
                <span style={{ fontSize: 13, color, lineHeight: 1.5 }}>{alert.message}</span>
              </div>
            );
          })}
        </div>

        {/* Dismiss for the day */}
        <button
          onClick={handleDismiss}
          style={{
            marginTop: 20,
            width: '100%',
            padding: '10px 0',
            borderRadius: 12,
            background: 'var(--bg-surface-2)',
            border: '0.5px solid var(--border)',
            cursor: 'pointer',
            fontSize: 13,
            color: 'var(--text-secondary)',
            fontWeight: 500,
          }}
        >
          Got it, dismiss for today
        </button>
      </div>
    </div>
  );
}
