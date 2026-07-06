export default function CircuitBackground() {
  // Deterministic pseudo-circuit paths: horizontal/vertical trace segments with node dots,
  // evoking a PCB trace layout — a nod to the Electrical Engineering background.
  const traces = [
    "M0,120 H180 V60 H420",
    "M0,260 H120 V340 H360 V220 H620",
    "M0,400 H260 V460 H520",
    "M760,40 V160 H900 V40",
    "M900,220 H1040 V320 H1200",
    "M780,340 H960 V420 H1100 V500",
    "M100,500 H280 V560",
    "M600,500 H700 V440 H860",
  ];

  const nodes = [
    [180, 120], [420, 60], [120, 260], [360, 340], [620, 220],
    [260, 400], [520, 460], [900, 40], [900, 160], [1040, 220],
    [1200, 320], [780, 340], [960, 340], [1100, 420], [280, 500],
    [700, 500], [860, 440],
  ];

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none select-none">
      <svg
        className="absolute inset-0 h-full w-full opacity-[0.35]"
        viewBox="0 0 1200 600"
        preserveAspectRatio="xMidYMid slice"
        fill="none"
      >
        <g stroke="#7C9CFF" strokeWidth="1.5">
          {traces.map((d, i) => (
            <path
              key={i}
              d={d}
              strokeDasharray="6 6"
              className="animate-pulseDot"
              style={{ animationDelay: `${i * 0.3}s`, animationDuration: "4s" }}
            />
          ))}
        </g>
        <g>
          {nodes.map(([x, y], i) => (
            <circle
              key={i}
              cx={x}
              cy={y}
              r={i % 5 === 0 ? 4 : 2.5}
              fill={i % 5 === 0 ? "#5EEAD4" : "#7C9CFF"}
              className="animate-pulseDot"
              style={{ animationDelay: `${(i * 0.2) % 3}s` }}
            />
          ))}
        </g>
      </svg>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-bg/40 to-bg" />
    </div>
  );
}
