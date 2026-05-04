interface Props {
  data: number[]; // absolute LP levels, oldest → newest
  width?: number;
  height?: number;
}

const PAD_X = 4;
const PAD_Y = 6;

export default function TrendSparkline({ data, width = 130, height = 44 }: Props) {
  if (!data || data.length < 2) {
    return (
      <div className="flex items-center justify-center text-xs text-gray-600" style={{ width, height }}>
        —
      </div>
    );
  }

  const W = width - PAD_X * 2;
  const H = height - PAD_Y * 2;
  const min = Math.min(...data);
  const max = Math.max(...data);
  const range = max - min || 1;
  const xStep = W / Math.max(data.length - 1, 1);

  const pts = data.map((lp, i) => ({
    x: PAD_X + i * xStep,
    y: PAD_Y + H - ((lp - min) / range) * H,
    lp,
  }));

  const segments = pts.slice(1).map((to, i) => ({
    x1: pts[i].x, y1: pts[i].y,
    x2: to.x,     y2: to.y,
    color: to.lp >= pts[i].lp ? "#4ade80" : "#f87171",
  }));

  return (
    <svg width={width} height={height}>
      {segments.map((seg, i) => (
        <line
          key={i}
          x1={seg.x1} y1={seg.y1}
          x2={seg.x2} y2={seg.y2}
          stroke={seg.color}
          strokeWidth={2}
          strokeLinecap="round"
        />
      ))}
    </svg>
  );
}
