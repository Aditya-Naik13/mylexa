const UV_SEGMENTS = [
  { max: 2, color: '#7bc87a', label: 'Low' },
  { max: 5, color: '#d4c84a', label: 'Moderate' },
  { max: 7, color: '#f0a855', label: 'High' },
  { max: 10, color: '#f07838', label: 'Very High' },
  { max: Infinity, color: '#f07070', label: 'Extreme' },
];

export function uvLabel(index: number): string {
  return UV_SEGMENTS.find(s => index <= s.max)?.label ?? 'Extreme';
}

export function uvColor(index: number): string {
  return UV_SEGMENTS.find(s => index <= s.max)?.color ?? '#f07070';
}

export function UVBar({ value }: { value: number }) {
  const pct = Math.min((value / 11) * 100, 100);
  const color = uvColor(value);
  return (
    <div style={{ marginTop: 8 }}>
      <div
        style={{
          height: 4,
          borderRadius: 2,
          background: 'var(--bg-surface-2)',
          overflow: 'hidden',
        }}
      >
        <div
          style={{
            height: '100%',
            width: `${pct}%`,
            background: color,
            borderRadius: 2,
            transition: 'width 0.4s ease',
          }}
        />
      </div>
    </div>
  );
}
