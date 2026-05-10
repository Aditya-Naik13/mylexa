import type { Alert } from '../../types/alerts';
import { dismissAlert } from '../../lib/alerts';

interface Props {
  alert: Alert;
  onDismiss: () => void;
}

const severityStyles: Record<string, { bg: string; border: string; color: string }> = {
  critical: {
    bg: 'rgba(240, 112, 112, 0.12)',
    border: 'rgba(240, 112, 112, 0.3)',
    color: 'var(--accent-red)',
  },
  warning: {
    bg: 'var(--alert-bg)',
    border: 'var(--alert-border)',
    color: 'var(--alert-text)',
  },
  info: {
    bg: 'rgba(106, 173, 245, 0.1)',
    border: 'rgba(106, 173, 245, 0.25)',
    color: 'var(--accent-blue)',
  },
};

export function AlertBanner({ alert, onDismiss }: Props) {
  const s = severityStyles[alert.severity] ?? severityStyles.warning;

  function handleDismiss() {
    dismissAlert();
    onDismiss();
  }

  return (
    <div
      style={{
        gridColumn: '1 / -1',
        background: s.bg,
        border: `0.5px solid ${s.border}`,
        borderRadius: 10,
        padding: '9px 14px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        gap: 12,
      }}
    >
      <span style={{ fontSize: 13, color: s.color, fontWeight: 400, lineHeight: 1.4 }}>
        {alert.message}
      </span>
      <button
        onClick={handleDismiss}
        style={{
          background: 'none',
          border: 'none',
          cursor: 'pointer',
          color: s.color,
          opacity: 0.6,
          fontSize: 16,
          padding: '0 2px',
          lineHeight: 1,
          flexShrink: 0,
        }}
        aria-label="Dismiss alert"
      >
        ✕
      </button>
    </div>
  );
}
