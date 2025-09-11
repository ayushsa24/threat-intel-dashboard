'use client'

import {
  AreaChart,
  Area,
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

export default function IocStackedAreaChart() {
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
      <AreaChart data={data} margin={{ top: 20, right: 30, left: 0, bottom: 20 }}>
        <defs>
          <linearGradient id="ipColor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={COLORS.ip} stopOpacity={0.8} />
            <stop offset="95%" stopColor={COLORS.ip} stopOpacity={0.2} />
          </linearGradient>
          <linearGradient id="urlColor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={COLORS.url} stopOpacity={0.8} />
            <stop offset="95%" stopColor={COLORS.url} stopOpacity={0.2} />
          </linearGradient>
          <linearGradient id="subnetColor" x1="0" y1="0" x2="0" y2="1">
            <stop offset="5%" stopColor={COLORS.subnet} stopOpacity={0.8} />
            <stop offset="95%" stopColor={COLORS.subnet} stopOpacity={0.2} />
          </linearGradient>
        </defs>

        <CartesianGrid strokeDasharray="3 3" />
        <XAxis dataKey="time" stroke="#888" />
        <YAxis allowDecimals={false} />
        <Tooltip />
        <Legend />
        <Area
          type="monotone"
          dataKey="ip"
          stackId="1"
          stroke={COLORS.ip}
          fill="url(#ipColor)"
        />
        <Area
          type="monotone"
          dataKey="url"
          stackId="1"
          stroke={COLORS.url}
          fill="url(#urlColor)"
        />
        <Area
          type="monotone"
          dataKey="subnet"
          stackId="1"
          stroke={COLORS.subnet}
          fill="url(#subnetColor)"
        />
      </AreaChart>
    </ResponsiveContainer>
  )
}