'use client'

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from 'recharts'
import { useIOCStore } from '@/store/iocStore'

type Props = {
  mode: 'type' | 'source'
}

const COLORS = [
  '#3b82f6', // blue
  '#10b981', // green
  '#f59e0b', // amber
  '#8b5cf6', // violet
  '#ef4444', // red
  '#14b8a6', // teal
  '#e11d48', // rose
]

export default function IocPieChart({ mode }: Props) {
  const { iocs } = useIOCStore()

  const counts = iocs.reduce((acc, ioc) => {
    const key = mode === 'type' ? ioc.type : ioc.source
    acc[key] = (acc[key] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const data = Object.entries(counts).map(([key, value]) => ({
    name: key,
    value,
  }))

  return (
    <ResponsiveContainer width="100%" height={150}>
      <PieChart>
        <Pie
          data={data}
          dataKey="value"
          nameKey="name"
          cx="50%"
          cy="50%"
          outerRadius={60}
          label={({ name }) => name}
        >
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
      </PieChart>
    </ResponsiveContainer>
  )
}