import s from "./ServiceScene.module.css";

const d = (n: number) => ({ animationDelay: `${n}s` });

// Order matches the SERVICES array in Services.tsx
const SCENES = [
  // Mobile apps: notifications slide into a phone
  <g key="mobile">
    <rect
      x="115"
      y="10"
      width="90"
      height="170"
      rx="16"
    />
    <path d="M148 20h24" />
    {[36, 66, 96].map((y, n) => (
      <rect
        key={y}
        className={`${s.slide} ${n === 1 ? s.warm : s.cool}`}
        style={d(n * 0.25)}
        x="127"
        y={y}
        width="66"
        height="20"
        rx="6"
      />
    ))}
  </g>,
  // Websites: a page builds block by block
  <g key="web">
    <rect
      x="50"
      y="12"
      width="220"
      height="124"
      rx="10"
    />
    <path d="M50 34h220M62 23h2M72 23h2M82 23h2" />
    <rect
      className={`${s.pop} ${s.cool}`}
      x="62"
      y="44"
      width="196"
      height="34"
      rx="5"
    />
    {[62, 129, 196].map((x, n) => (
      <rect
        key={x}
        className={s.pop}
        style={d(0.3 + n * 0.2)}
        x={x}
        y="88"
        width="62"
        height="38"
        rx="5"
      />
    ))}
  </g>,
  // Backend: data travels between nodes
  <g key="backend">
    <path
      className={s.flow}
      d="M70 70C110 70 110 30 160 30S210 70 250 70M70 70C110 70 110 112 160 112S210 70 250 70"
    />
    {[
      [70, 70],
      [160, 30],
      [160, 112],
      [250, 70],
    ].map(([x, y], n) => (
      <circle
        key={n}
        className={`${s.pop} ${n % 3 ? s.cool : s.warm}`}
        style={d(n * 0.2)}
        cx={x}
        cy={y}
        r="14"
      />
    ))}
  </g>,
  // UI / UX: a cursor drags a component into place
  <g key="ui">
    <rect
      x="60"
      y="14"
      width="200"
      height="120"
      rx="10"
    />
    <path d="M60 48h200M120 48v86" />
    <rect
      x="138"
      y="64"
      width="104"
      height="50"
      rx="8"
      strokeDasharray="5 6"
    />
    <g className={s.drag}>
      <rect
        className={s.cool}
        x="138"
        y="64"
        width="104"
        height="50"
        rx="8"
      />
      <path
        className={s.warm}
        d="M226 100l22 9-10 3-4 10z"
      />
    </g>
  </g>,
  // Photography: focus brackets lock on
  <g key="photo">
    <circle
      cx="160"
      cy="72"
      r="38"
    />
    <circle
      className={s.cool}
      cx="160"
      cy="72"
      r="20"
    />
    <path
      className={`${s.lock} ${s.line}`}
      d="M92 40V20h24M204 20h24v20M228 104v20h-24M116 124H92v-20"
    />
  </g>,
  // Content: a playhead moves along an edit timeline
  <g key="content">
    <rect
      x="110"
      y="8"
      width="100"
      height="62"
      rx="8"
    />
    <path
      className={s.warm}
      d="M151 27l22 12-22 12z"
    />
    {[
      [40, 86, 90],
      [136, 86, 60],
      [202, 86, 78],
      [40, 112, 140],
      [186, 112, 94],
    ].map(([x, y, w], n) => (
      <rect
        key={n}
        className={`${s.pop} ${s.cool}`}
        style={d(n * 0.15)}
        x={x}
        y={y}
        width={w}
        height="18"
        rx="4"
      />
    ))}
    <path
      className={`${s.play} ${s.line}`}
      d="M40 78v60"
    />
  </g>,
];

export default function ServiceScene({ index }: { index: number }) {
  return (
    <svg
      className={s.scene}
      viewBox="0 0 320 145"
      aria-hidden="true"
    >
      {SCENES[index]}
    </svg>
  );
}
