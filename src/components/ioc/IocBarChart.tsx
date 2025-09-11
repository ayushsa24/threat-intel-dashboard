'use client'

import { BarChart, Bar, XAxis, YAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts'
import { useIOCStore } from '@/store/iocStore'

const COLORS: Record<string, string> ={
  ip: '#3b82f6',       // blue
  url: '#10b981',      // green
  subnet: '#f59e0b',   // amber
  domain: '#8b5cf6',   // violet
  file: '#ef4444',     // red
}

export default function IocBarChart() {
  const { iocs } = useIOCStore()

  const counts = iocs.reduce((acc, ioc) => {
    acc[ioc.type] = (acc[ioc.type] || 0) + 1
    return acc
  }, {} as Record<string, number>)

  const data = Object.entries(counts).map(([type, count]) => ({
    type,
    count,
  }))

  return (
    <ResponsiveContainer width="100%" height={360}>
      <BarChart data={data} margin={{ top: 20, right: 20, left: 0, bottom: 20 }}>
        <XAxis dataKey="type" stroke="#888" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Bar dataKey="count">
          {data.map((entry, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[entry.type] || '#999'} />
          ))}
        </Bar>
      </BarChart>
    </ResponsiveContainer>
  )
}