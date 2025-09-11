'use client'
import { Line } from 'react-chartjs-2'
import { useIOCStore } from '@/store/iocStore'
import {
  Chart as ChartJS,
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  TimeScale,
} from 'chart.js'
import 'chartjs-adapter-date-fns'
import type { ChartOptions } from 'chart.js'

ChartJS.register(
  LineElement,
  PointElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
  TimeScale
)

export default function TrendChart() {
  const { iocs } = useIOCStore()

  const timeCounts: Record<string, number> = {}
  iocs.forEach((ioc) => {
    const time = new Date(ioc.timestamp)
    const timeKey = time.toISOString().slice(0, 16) // "2025-09-07T18:15"
    timeCounts[timeKey] = (timeCounts[timeKey] || 0) + 1
  })

  const labels = Object.keys(timeCounts).sort()
  const data = {
    labels,
    datasets: [
      {
        label: 'IOC Activity',
        data: labels.map((key) => timeCounts[key]),
        borderColor: '#3b82f6',
        backgroundColor: 'rgba(59, 130, 246, 0.2)',
        tension: 0.3,
        fill: true,
        pointRadius: 3,
      },
    ],
  }

  const options: ChartOptions<'line'> = {
    responsive: true,
    plugins: {
      legend: { display: true },
      tooltip: { mode: 'index', intersect: false },
    },
    scales: {
      x: {
        type: 'time',
        time: { unit: 'minute' },
        title: { display: true, text: 'Time' },
        grid: { display: false },
      },
      y: {
        beginAtZero: true,
        title: { display: true, text: 'IOC Count' },
        grid: { color: '#e5e7eb' },
      },
    },
  }

  return (
    <div className="my-6">
      <h2 className="text-lg font-semibold mb-2">IOC Trend Over Time</h2>
      <Line data={data} options={options} />
    </div>
  )
}