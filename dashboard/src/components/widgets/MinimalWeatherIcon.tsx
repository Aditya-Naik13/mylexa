/* Minimal icon set for the WeatherCard — white/translucent on dark gradient */

const ANIM = `
  @keyframes m-bloom {
    0%,100% { opacity: 0.5; r: 22; }
    50%      { opacity: 0.6; r: 24; }
  }
  @keyframes m-glow {
    0%,100% { opacity: 0.18; }
    50%      { opacity: 0.38; }
  }
  @keyframes m-drift {
    0%,100% { transform: translateY(0px); }
    50%      { transform: translateY(-4px); }
  }
  @keyframes m-rain {
    0%   { transform: translateY(-4px); opacity: 0; }
    30%  { opacity: 0.6; }
    100% { transform: translateY(10px); opacity: 0; }
  }
  @keyframes m-fog {
    0%,100% { opacity: 0.18; }
    50%      { opacity: 0.42; }
  }
  @keyframes m-bolt {
    0%,75%,100% { opacity: 0.6; }
    78%,88%     { opacity: 0.05; }
    82%,92%     { opacity: 0.6; }
  }
`;

function Sun({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" overflow="visible">
      <defs>
        <style>{ANIM}</style>
        <filter id="sun-blur-outer" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="6" />
        </filter>
        <filter id="sun-blur-mid" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="10" />
        </filter>
      </defs>
      {/* Blurred outer glow rings */}
      <circle cx="50" cy="50" r="40" fill="white" filter="url(#sun-blur-mid)"
        style={{ animation: 'm-glow 4s ease-in-out infinite 0.3s' }} opacity="0.18" />
      <circle cx="50" cy="50" r="30" fill="white" filter="url(#sun-blur-outer)"
        style={{ animation: 'm-glow 4s ease-in-out infinite 0.1s' }} opacity="0.25" />
      {/* Core */}
      <circle cx="50" cy="50" r="22" fill="white" opacity="0.55"
        style={{ animation: 'm-bloom 4s ease-in-out infinite' }} />
      <circle cx="50" cy="50" r="14" fill="white" opacity="0.6" />
    </svg>
  );
}

function Cloud({ size, op = 0.6 }: { size: number; op?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" overflow="visible">
      <defs>
        <style>{ANIM}</style>
        <filter id="cloud-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <g style={{ animation: 'm-drift 8s ease-in-out infinite' }}>
        {/* Blurred glow behind cloud */}
        <ellipse cx="50" cy="58" rx="32" ry="16" fill="white" filter="url(#cloud-blur)" opacity={op * 0.35} />
        <circle cx="34" cy="58" r="14" fill="white" opacity={op} />
        <circle cx="50" cy="50" r="20" fill="white" opacity={op} />
        <circle cx="67" cy="58" r="13" fill="white" opacity={op} />
        <rect x="20" y="58" width="60" height="16" rx="8" fill="white" opacity={op} />
      </g>
    </svg>
  );
}

function PartlyCloudy({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" overflow="visible">
      <defs>
        <style>{ANIM}</style>
        <filter id="pc-glow" x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="7" />
        </filter>
        <filter id="pc-cloud-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      {/* Sun glow */}
      <circle cx="30" cy="32" r="18" fill="white" filter="url(#pc-glow)"
        style={{ animation: 'm-glow 4s ease-in-out infinite' }} opacity="0.3" />
      <circle cx="30" cy="32" r="11" fill="white" opacity="0.6"
        style={{ animation: 'm-bloom 4s ease-in-out infinite' }} />
      {/* Cloud */}
      <g style={{ animation: 'm-drift 9s ease-in-out infinite' }}>
        <ellipse cx="57" cy="64" rx="24" ry="10" fill="white" filter="url(#pc-cloud-blur)" opacity="0.2" />
        <circle cx="46" cy="64" r="13" fill="white" opacity="0.6" />
        <circle cx="61" cy="57" r="17" fill="white" opacity="0.6" />
        <circle cx="74" cy="64" r="11" fill="white" opacity="0.6" />
        <rect x="33" y="64" width="52" height="14" rx="7" fill="white" opacity="0.6" />
      </g>
    </svg>
  );
}

function Rain({ size }: { size: number }) {
  const drops = [
    { x1: 32, x2: 27, delay: '0s' },
    { x1: 44, x2: 39, delay: '0.4s' },
    { x1: 56, x2: 51, delay: '0.8s' },
    { x1: 68, x2: 63, delay: '1.2s' },
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" overflow="visible">
      <defs>
        <style>{ANIM}</style>
        <filter id="rain-cloud-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <g style={{ animation: 'm-drift 8s ease-in-out infinite' }}>
        <ellipse cx="50" cy="50" rx="32" ry="14" fill="white" filter="url(#rain-cloud-blur)" opacity="0.2" />
        <circle cx="34" cy="44" r="13" fill="white" opacity="0.6" />
        <circle cx="50" cy="37" r="17" fill="white" opacity="0.6" />
        <circle cx="66" cy="44" r="13" fill="white" opacity="0.6" />
        <rect x="21" y="44" width="58" height="16" rx="8" fill="white" opacity="0.6" />
      </g>
      {drops.map((d, i) => (
        <line key={i} x1={d.x1} y1="68" x2={d.x2} y2="82"
          stroke="white" strokeWidth="2" strokeLinecap="round" opacity="0"
          style={{ animation: `m-rain 1.8s ease-in infinite ${d.delay}` }}
        />
      ))}
    </svg>
  );
}

function Snow({ size }: { size: number }) {
  const flakes = [
    { cx: 34, cy: 76, delay: '0s', r: 3 },
    { cx: 50, cy: 80, delay: '0.9s', r: 2.5 },
    { cx: 66, cy: 76, delay: '1.8s', r: 3 },
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" overflow="visible">
      <defs>
        <style>{ANIM}</style>
        <filter id="snow-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
      </defs>
      <g style={{ animation: 'm-drift 9s ease-in-out infinite' }}>
        <ellipse cx="50" cy="50" rx="32" ry="14" fill="white" filter="url(#snow-blur)" opacity="0.2" />
        <circle cx="34" cy="44" r="13" fill="white" opacity="0.6" />
        <circle cx="50" cy="37" r="17" fill="white" opacity="0.6" />
        <circle cx="66" cy="44" r="13" fill="white" opacity="0.6" />
        <rect x="21" y="44" width="58" height="16" rx="8" fill="white" opacity="0.6" />
      </g>
      {flakes.map((f, i) => (
        <circle key={i} cx={f.cx} cy={f.cy} r={f.r} fill="white" opacity="0"
          style={{ animation: `m-rain 2.8s ease-in infinite ${f.delay}` }}
        />
      ))}
    </svg>
  );
}

function Storm({ size }: { size: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" overflow="visible">
      <defs>
        <style>{ANIM}</style>
        <filter id="storm-blur" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="3" />
        </filter>
        <filter id="bolt-glow" x="-40%" y="-40%" width="180%" height="180%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      <g style={{ animation: 'm-drift 8s ease-in-out infinite' }}>
        <ellipse cx="50" cy="50" rx="32" ry="14" fill="white" filter="url(#storm-blur)" opacity="0.18" />
        <circle cx="34" cy="42" r="13" fill="white" opacity="0.5" />
        <circle cx="50" cy="35" r="17" fill="white" opacity="0.5" />
        <circle cx="66" cy="42" r="13" fill="white" opacity="0.5" />
        <rect x="21" y="42" width="58" height="16" rx="8" fill="white" opacity="0.5" />
      </g>
      {/* Bolt glow */}
      <path d="M54 60 L43 78 L51 78 L40 96 L62 72 L54 72 Z"
        fill="white" filter="url(#bolt-glow)"
        style={{ animation: 'm-bolt 5s ease-in-out infinite' }} opacity="0.4" />
      <path d="M54 60 L43 78 L51 78 L40 96 L62 72 L54 72 Z"
        fill="white" style={{ animation: 'm-bolt 5s ease-in-out infinite' }} opacity="0.6" />
    </svg>
  );
}

function Fog({ size }: { size: number }) {
  const lines = [
    { x1: 16, x2: 84, y: 34, delay: '0s' },
    { x1: 24, x2: 76, y: 50, delay: '1.4s' },
    { x1: 16, x2: 84, y: 66, delay: '2.8s' },
  ];
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" overflow="visible">
      <defs>
        <style>{ANIM}</style>
        <filter id="fog-blur" x="-20%" y="-10%" width="140%" height="120%">
          <feGaussianBlur stdDeviation="4" />
        </filter>
      </defs>
      {lines.map((l, i) => (
        <g key={i}>
          <line x1={l.x1} y1={l.y} x2={l.x2} y2={l.y}
            stroke="white" strokeWidth="8" strokeLinecap="round"
            filter="url(#fog-blur)"
            style={{ animation: `m-fog 4s ease-in-out infinite ${l.delay}` }}
          />
          <line x1={l.x1} y1={l.y} x2={l.x2} y2={l.y}
            stroke="white" strokeWidth="4" strokeLinecap="round" opacity="0.5"
            style={{ animation: `m-fog 4s ease-in-out infinite ${l.delay}` }}
          />
        </g>
      ))}
    </svg>
  );
}

export function MinimalWeatherIcon({ code, size = 110 }: { code: number; size?: number }) {
  if (code === 0)  return <Sun size={size} />;
  if (code <= 2)   return <PartlyCloudy size={size} />;
  if (code === 3)  return <Cloud size={size} />;
  if (code <= 48)  return <Fog size={size} />;
  if (code <= 67)  return <Rain size={size} />;
  if (code <= 77)  return <Snow size={size} />;
  if (code <= 82)  return <Rain size={size} />;
  if (code <= 86)  return <Snow size={size} />;
  if (code >= 95)  return <Storm size={size} />;
  return <Cloud size={size} />;
}
