interface IconProps { size: number; onDark: boolean }

function SunIcon({ size }: IconProps) {
  return (
    <svg width={size} height={size} viewBox="0 0 100 100" overflow="visible">
      <defs>
        <style>{`
          @keyframes sun-breathe { 0%,100%{transform:scale(1)} 50%{transform:scale(1.03)} }
          @keyframes ray-glow { 0%,100%{opacity:0.55} 50%{opacity:0.85} }
          .sun-core { transform-origin:50px 50px; animation:sun-breathe 7s ease-in-out infinite; }
          .sun-rays { animation:ray-glow 7s ease-in-out infinite; }
        `}</style>
        <radialGradient id="sun-grd" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFE566"/>
          <stop offset="100%" stopColor="#FF9F00"/>
        </radialGradient>
      </defs>
      <g className="sun-rays">
        {[0,30,60,90,120,150,180,210,240,270,300,330].map(a => {
          const rad = (a * Math.PI) / 180;
          return (
            <line key={a}
              x1={50 + 27 * Math.cos(rad)} y1={50 + 27 * Math.sin(rad)}
              x2={50 + 39 * Math.cos(rad)} y2={50 + 39 * Math.sin(rad)}
              stroke="#FFB300" strokeWidth="3" strokeLinecap="round"
            />
          );
        })}
      </g>
      <circle className="sun-core" cx="50" cy="50" r="21" fill="url(#sun-grd)"/>
      <circle cx="50" cy="50" r="13" fill="#FFE566" opacity="0.35"/>
    </svg>
  );
}

function PartlyCloudyIcon({ size, onDark }: IconProps) {
  const cloud = onDark ? 'rgba(255,255,255,0.95)' : '#B8D4E8';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <defs>
        <style>{`
          @keyframes pc-cloud { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-2px)} }
          .pc-cloud { animation:pc-cloud 9s ease-in-out infinite; }
        `}</style>
      </defs>
      {[0,45,90,135,180,225,270,315].map(a => {
        const rad = (a * Math.PI) / 180;
        return (
          <line key={a}
            x1={34 + 17 * Math.cos(rad)} y1={36 + 17 * Math.sin(rad)}
            x2={34 + 24 * Math.cos(rad)} y2={36 + 24 * Math.sin(rad)}
            stroke="#FFB300" strokeWidth="2.5" strokeLinecap="round" opacity="0.9"
          />
        );
      })}
      <circle cx="34" cy="36" r="12" fill="#FFD700"/>
      <g className="pc-cloud">
        <circle cx="44" cy="62" r="13" fill={cloud}/>
        <circle cx="58" cy="56" r="17" fill={cloud}/>
        <circle cx="72" cy="62" r="12" fill={cloud}/>
        <rect x="31" y="62" width="53" height="14" rx="7" fill={cloud}/>
      </g>
    </svg>
  );
}

function CloudIcon({ size, onDark }: IconProps) {
  const cloud = onDark ? 'rgba(255,255,255,0.9)' : '#A8C4D8';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <defs>
        <style>{`
          @keyframes cloud-drift { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-3px)} }
          .cloud-main { animation:cloud-drift 9s ease-in-out infinite; }
        `}</style>
      </defs>
      <g className="cloud-main">
        <circle cx="38" cy="55" r="16" fill={cloud}/>
        <circle cx="54" cy="47" r="21" fill={cloud}/>
        <circle cx="70" cy="55" r="15" fill={cloud}/>
        <rect x="22" y="55" width="63" height="18" rx="9" fill={cloud}/>
      </g>
    </svg>
  );
}

function RainIcon({ size, onDark }: IconProps) {
  const cloud = onDark ? 'rgba(255,255,255,0.85)' : '#90AABF';
  const drop  = onDark ? 'rgba(150,210,255,0.9)' : '#3DA8E0';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <defs>
        <style>{`
          @keyframes rdrop { 0%{transform:translateY(-8px);opacity:0} 25%{opacity:0.9} 100%{transform:translateY(14px);opacity:0} }
          .rd1{animation:rdrop 2.2s ease-in infinite 0s}
          .rd2{animation:rdrop 2.2s ease-in infinite 0.55s}
          .rd3{animation:rdrop 2.2s ease-in infinite 1.1s}
          .rd4{animation:rdrop 2.2s ease-in infinite 1.65s}
          @keyframes rain-cloud { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-2px)} }
          .rain-cloud { animation:rain-cloud 8s ease-in-out infinite; }
        `}</style>
      </defs>
      <g className="rain-cloud">
        <circle cx="36" cy="40" r="13" fill={cloud}/>
        <circle cx="50" cy="33" r="17" fill={cloud}/>
        <circle cx="65" cy="40" r="13" fill={cloud}/>
        <rect x="23" y="40" width="55" height="16" rx="8" fill={cloud}/>
      </g>
      <line className="rd1" x1="34" y1="64" x2="28" y2="80" stroke={drop} strokeWidth="2.5" strokeLinecap="round"/>
      <line className="rd2" x1="46" y1="64" x2="40" y2="80" stroke={drop} strokeWidth="2.5" strokeLinecap="round"/>
      <line className="rd3" x1="58" y1="64" x2="52" y2="80" stroke={drop} strokeWidth="2.5" strokeLinecap="round"/>
      <line className="rd4" x1="70" y1="64" x2="64" y2="80" stroke={drop} strokeWidth="2.5" strokeLinecap="round"/>
    </svg>
  );
}

function SnowIcon({ size, onDark }: IconProps) {
  const cloud = onDark ? 'rgba(255,255,255,0.88)' : '#A8C4D8';
  const flake = onDark ? 'rgba(200,235,255,0.9)' : '#5BAFD0';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <defs>
        <style>{`
          @keyframes sflake { 0%{transform:translateY(-6px);opacity:0} 30%{opacity:0.9} 100%{transform:translateY(14px);opacity:0} }
          .sf1{animation:sflake 3.2s ease-in infinite 0s}
          .sf2{animation:sflake 3.2s ease-in infinite 1.05s}
          .sf3{animation:sflake 3.2s ease-in infinite 2.1s}
          @keyframes snow-cloud { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-2px)} }
          .snow-cloud { animation:snow-cloud 9s ease-in-out infinite; }
        `}</style>
      </defs>
      <g className="snow-cloud">
        <circle cx="36" cy="40" r="13" fill={cloud}/>
        <circle cx="50" cy="33" r="17" fill={cloud}/>
        <circle cx="65" cy="40" r="13" fill={cloud}/>
        <rect x="23" y="40" width="55" height="16" rx="8" fill={cloud}/>
      </g>
      <text className="sf1" x="33" y="80" fontSize="14" fill={flake} textAnchor="middle">❄</text>
      <text className="sf2" x="51" y="80" fontSize="12" fill={flake} textAnchor="middle">❄</text>
      <text className="sf3" x="69" y="80" fontSize="14" fill={flake} textAnchor="middle">❄</text>
    </svg>
  );
}

function StormIcon({ size, onDark }: IconProps) {
  const cloud = onDark ? 'rgba(255,255,255,0.7)' : '#7A98B0';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <defs>
        <style>{`
          @keyframes lightning { 0%,80%,100%{opacity:1} 82%,90%{opacity:0.15} 85%,93%{opacity:1} }
          .lbolt { animation:lightning 5s ease-in-out infinite; }
          @keyframes storm-cloud { 0%,100%{transform:translateY(0)} 50%{transform:translateY(-2px)} }
          .storm-cloud { animation:storm-cloud 8s ease-in-out infinite; }
        `}</style>
      </defs>
      <g className="storm-cloud">
        <circle cx="36" cy="38" r="13" fill={cloud}/>
        <circle cx="50" cy="31" r="17" fill={cloud}/>
        <circle cx="65" cy="38" r="13" fill={cloud}/>
        <rect x="23" y="38" width="55" height="16" rx="8" fill={cloud}/>
      </g>
      <path className="lbolt" d="M55 58 L44 76 L52 76 L41 96 L63 70 L55 70 Z" fill="#FFD700"/>
    </svg>
  );
}

function FogIcon({ size, onDark }: IconProps) {
  const line = onDark ? 'rgba(255,255,255,0.7)' : '#8AAABF';
  return (
    <svg width={size} height={size} viewBox="0 0 100 100">
      <defs>
        <style>{`
          @keyframes fog-pulse { 0%,100%{opacity:0.4} 50%{opacity:0.85} }
          .fog-l1{animation:fog-pulse 5s ease-in-out infinite 0s}
          .fog-l2{animation:fog-pulse 5s ease-in-out infinite 1.6s}
          .fog-l3{animation:fog-pulse 5s ease-in-out infinite 3.2s}
        `}</style>
      </defs>
      <line className="fog-l1" x1="15" y1="38" x2="85" y2="38" stroke={line} strokeWidth="5" strokeLinecap="round"/>
      <line className="fog-l2" x1="22" y1="52" x2="78" y2="52" stroke={line} strokeWidth="5" strokeLinecap="round"/>
      <line className="fog-l3" x1="15" y1="66" x2="85" y2="66" stroke={line} strokeWidth="5" strokeLinecap="round"/>
    </svg>
  );
}

export function WeatherIcon({ code, size = 100, onDark = true }: { code: number; size?: number; onDark?: boolean }) {
  const p = { size, onDark };
  if (code === 0) return <SunIcon {...p} />;
  if (code <= 2)  return <PartlyCloudyIcon {...p} />;
  if (code === 3) return <CloudIcon {...p} />;
  if (code <= 48) return <FogIcon {...p} />;
  if (code <= 67) return <RainIcon {...p} />;
  if (code <= 77) return <SnowIcon {...p} />;
  if (code <= 82) return <RainIcon {...p} />;
  if (code <= 86) return <SnowIcon {...p} />;
  if (code >= 95) return <StormIcon {...p} />;
  return <CloudIcon {...p} />;
}
