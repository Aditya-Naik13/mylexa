import type { ReactNode, CSSProperties } from 'react';

interface GlassCardProps {
  children: ReactNode;
  style?: CSSProperties;
}

// Fake "glass" — translucent scrim + inset highlight + shadow, no backdrop-filter.
// Sits over an arbitrary, cycling photo, so it needs to read consistently
// regardless of what's behind it, and must stay cheap on old hardware.
export function GlassCard({ children, style }: GlassCardProps) {
  return (
    <div
      style={{
        background: 'rgba(18, 18, 22, 0.45)',
        border: '1px solid rgba(255, 255, 255, 0.14)',
        borderTopColor: 'rgba(255, 255, 255, 0.24)',
        borderRadius: 20,
        boxShadow: '0 12px 32px rgba(0, 0, 0, 0.35), inset 0 1px 0 rgba(255, 255, 255, 0.08)',
        padding: '18px 22px',
        color: '#fff',
        boxSizing: 'border-box',
        ...style,
      }}
    >
      {children}
    </div>
  );
}
