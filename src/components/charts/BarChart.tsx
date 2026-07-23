interface BarChartProps {
  data: { label: string; value: number }[]
  color?: string
  valueFormatter?: (n: number) => string
  height?: number
}

export default function BarChart({ data, color = '#0B3D91', valueFormatter, height = 200 }: BarChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1)
  const barWidth = 100 / data.length

  return (
    <div>
      <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" className="w-full" style={{ height }}>
        {data.map((d, i) => {
          const h = (d.value / max) * (height - 28)
          return (
            <g key={d.label}>
              <rect
                x={i * barWidth + barWidth * 0.22}
                y={height - 20 - h}
                width={barWidth * 0.56}
                height={h}
                rx={2}
                fill={color}
                opacity={0.85}
              />
            </g>
          )
        })}
      </svg>
      <div className="flex text-[10px] text-ink/40 dark:text-ink-dark/40 mt-1">
        {data.map((d) => (
          <div key={d.label} style={{ width: `${barWidth}%` }} className="text-center truncate px-0.5">
            {d.label}
          </div>
        ))}
      </div>
    </div>
  )
}
