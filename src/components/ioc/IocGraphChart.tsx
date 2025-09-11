'use client'

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  CartesianGrid,
  Legend,
} from 'recharts'
import { useIOCStore } from '@/store/iocStore'
import { format } from 'date-fns'

const COLORS = {
  ip: '#3b82f6',
  url: '#10b981',
  subnet: '#f59e0b',
}

export default function IocGraphChart() {
  const { iocs } = useIOCStore()

  const grouped: Record<string, Record<string, number>> = {}

  iocs.forEach((ioc) => {
    const timeKey = format(new Date(ioc.timestamp), 'HH:mm')
    if (!grouped[timeKey]) grouped[timeKey] = {}
    grouped[timeKey][ioc.type] = (grouped[timeKey][ioc.type] || 0) + 1
  })

  const data = Object.entries(grouped).map(([time, types]) => ({
    time,
    ...types,
  }))

  return (
    <ResponsiveContainer width="100%" height={300}>
      <LineChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" stroke="#888" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Legend />
        <Line
          type="monotone"
          dataKey="ip"
          stroke={COLORS.ip}
          strokeWidth={2}
          dot={{ r: 3 }}
          activeDot={{ r: 6 }}
          animationDuration={800}
        />
        <Line
          type="monotone"
          dataKey="url"
          stroke={COLORS.url}
          strokeWidth={2}
          dot={{ r: 3 }}
          activeDot={{ r: 6 }}
          animationDuration={1000}
        />
        <Line
          type="monotone"
          dataKey="subnet"
          stroke={COLORS.subnet}
          strokeWidth={2}
          dot={{ r: 3 }}
          activeDot={{ r: 6 }}
          animationDuration={1200}
        />
      </LineChart>
    </ResponsiveContainer>
  )
}