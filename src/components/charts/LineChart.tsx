interface LineChartProps {
  data: { label: string; value: number }[]
  color?: string
  height?: number
}

export default function LineChart({ data, color = '#F4B400', height = 200 }: LineChartProps) {
  const max = Math.max(...data.map((d) => d.value), 1)
  const min = Math.min(...data.map((d) => d.value), 0)
  const range = max - min || 1
  const stepX = 100 / (data.length - 1 || 1)

  const points = data.map((d, i) => {
    const x = i * stepX
    const y = height - 20 - ((d.value - min) / range) * (height - 32)
    return `${x},${y}`
  })

  const areaPoints = `0,${height - 20} ${points.join(' ')} 100,${height - 20}`

  return (
    <div>
      <svg viewBox={`0 0 100 ${height}`} preserveAspectRatio="none" className="w-full" style={{ height }}>
        <defs>
          <linearGradient id="lineFill" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={color} stopOpacity="0.35" />
            <stop offset="100%" stopColor={color} stopOpacity="0" />
          </linearGradient>
        </defs>
        <polygon points={areaPoints} fill="url(#lineFill)" />
        <polyline points={points.join(' ')} fill="none" stroke={color} strokeWidth="1.6" vectorEffect="non-scaling-stroke" />
        {data.map((d, i) => {
          const [x, y] = points[i].split(',').map(Number)
          return <circle key={d.label} cx={x} cy={y} r="1.6" fill={color} />
        })}
      </svg>
      <div className="flex text-[10px] text-ink/40 dark:text-ink-dark/40 mt-1 justify-between">
        {data.map((d) => (
          <span key={d.label}>{d.label}</span>
        ))}
      </div>
    </div>
  )
}
