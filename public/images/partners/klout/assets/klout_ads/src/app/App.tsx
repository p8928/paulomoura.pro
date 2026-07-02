export default function App() {
  const W = 280;
  const H = 420;
  const R = 14;

  const pad = 22;
  const imgX = pad;
  const imgY = pad;
  const imgW = W - pad * 2;
  const imgH = Math.round(H * 0.5);

  const dividerY = imgY + imgH + 18;

  return (
    <div
      className="size-full flex items-center justify-center"
      style={{ background: "#111" }}
    >
      <svg
        width={W}
        height={H}
        viewBox={`0 0 ${W} ${H}`}
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          {/* Vignette gradient for image placeholder */}
          <radialGradient id="vignette" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="#2a2a2a" />
            <stop offset="100%" stopColor="#141414" />
          </radialGradient>
        </defs>

        {/* Poster body */}
        <rect x={0} y={0} width={W} height={H} rx={R} ry={R} fill="#0e0e0e" />

        {/* Outer hairline border */}
        <rect
          x={1}
          y={1}
          width={W - 2}
          height={H - 2}
          rx={R - 0.5}
          ry={R - 0.5}
          fill="none"
          stroke="#ffffff"
          strokeWidth={0.5}
          strokeOpacity={0.12}
        />

        {/* Inner margin frame */}
        <rect
          x={pad - 4}
          y={pad - 4}
          width={W - (pad - 4) * 2}
          height={H - (pad - 4) * 2}
          rx={6}
          ry={6}
          fill="none"
          stroke="#ffffff"
          strokeWidth={0.35}
          strokeOpacity={0.08}
        />

        {/* Image placeholder */}
        <rect
          x={imgX}
          y={imgY}
          width={imgW}
          height={imgH}
          rx={3}
          ry={3}
          fill="url(#vignette)"
        />

        {/* Placeholder crosshair — very faint */}
        <line x1={imgX} y1={imgY} x2={imgX + imgW} y2={imgY + imgH}
          stroke="#ffffff" strokeWidth={0.4} strokeOpacity={0.07} />
        <line x1={imgX + imgW} y1={imgY} x2={imgX} y2={imgY + imgH}
          stroke="#ffffff" strokeWidth={0.4} strokeOpacity={0.07} />

        {/* Placeholder corner marks */}
        {[
          [imgX, imgY], [imgX + imgW, imgY],
          [imgX, imgY + imgH], [imgX + imgW, imgY + imgH],
        ].map(([cx, cy], i) => {
          const dx = cx === imgX ? 1 : -1;
          const dy = cy === imgY ? 1 : -1;
          return (
            <g key={i}>
              <line x1={cx} y1={cy} x2={cx + dx * 8} y2={cy}
                stroke="#ffffff" strokeWidth={0.8} strokeOpacity={0.28} />
              <line x1={cx} y1={cy} x2={cx} y2={cy + dy * 8}
                stroke="#ffffff" strokeWidth={0.8} strokeOpacity={0.28} />
            </g>
          );
        })}

        {/* Thin divider rule */}
        <line
          x1={pad}
          y1={dividerY}
          x2={W - pad}
          y2={dividerY}
          stroke="#ffffff"
          strokeWidth={0.4}
          strokeOpacity={0.2}
        />

        {/* "ADS" — Cormorant Garamond Light, wide tracking, refined scale */}
        <text
          x={W / 2}
          y={dividerY + (H - dividerY - pad) * 0.72}
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', serif"
          fontWeight={300}
          fontSize={78}
          letterSpacing="18"
          fill="#ffffff"
          fillOpacity={0.92}
        >
          ADS
        </text>

        {/* Micro label beneath ADS */}
        <text
          x={W / 2}
          y={H - pad - 2}
          textAnchor="middle"
          fontFamily="'Cormorant Garamond', serif"
          fontWeight={300}
          fontStyle="italic"
          fontSize={8.5}
          letterSpacing="4"
          fill="#ffffff"
          fillOpacity={0.28}
        >
          ADVERTISEMENT
        </text>
      </svg>
    </div>
  );
}
