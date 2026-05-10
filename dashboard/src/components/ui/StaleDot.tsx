export function StaleDot() {
  return (
    <span
      title="Data may be stale"
      style={{
        display: 'inline-block',
        width: 6,
        height: 6,
        borderRadius: '50%',
        background: 'var(--text-muted)',
        marginLeft: 6,
        verticalAlign: 'middle',
      }}
    />
  );
}
