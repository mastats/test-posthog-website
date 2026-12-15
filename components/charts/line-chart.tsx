import { cn } from "@/lib/utils";

export interface LinePoint {
  label: string;
  value: number;
}

export interface LineChartProps {
  data: LinePoint[];
  height?: number;
  className?: string;
  color?: string;
  area?: boolean;
}

export function LineChart({
  data,
  height = 180,
  className,
  color = "hsl(var(--primary))",
  area = true,
}: LineChartProps) {
  const w = 600;
  const h = height;
  const values = data.map((d) => d.value);
  const max = Math.max(...values);
  const min = Math.min(...values, 0);
  const span = max - min || 1;
  const stepX = w / (data.length - 1 || 1);

  const pts = data.map(
    (d, i) => [i * stepX, h - ((d.value - min) / span) * (h - 8) - 4] as const
  );
  const line = pts
    .map((p, i) => `${i === 0 ? "M" : "L"}${p[0].toFixed(1)},${p[1].toFixed(1)}`)
    .join(" ");
  const areaPath = `${line} L${w},${h} L0,${h} Z`;

  return (
    <svg
      viewBox={`0 0 ${w} ${h}`}
      preserveAspectRatio="none"
      className={cn("w-full", className)}
      style={{ height }}
      role="img"
    >
      {area ? <path d={areaPath} fill={color} opacity="0.12" /> : null}
      <path
        d={line}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
        vectorEffect="non-scaling-stroke"
      />
      {pts.map((p, i) => (
        <circle
          key={i}
          cx={p[0]}
          cy={p[1]}
          r="3"
          fill={color}
          vectorEffect="non-scaling-stroke"
        />
      ))}
    </svg>
  );
}
