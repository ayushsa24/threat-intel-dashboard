'use client'
import { useIOCStore } from '@/store/iocStore'
import toast from 'react-hot-toast'

export default function ExportButtons() {
  const { iocs } = useIOCStore()

  const exportJSON = () => {
    const blob = new Blob([JSON.stringify(iocs, null, 2)], { type: 'application/json' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'iocs.json'
    link.click()
    URL.revokeObjectURL(url)
    toast.success('CSV exported successfully!')
    toast.success('JSON exported successfully!')
  }

  const exportCSV = () => {
    const header = ['value', 'type', 'source', 'timestamp']
    const rows = iocs.map(ioc => [ioc.value, ioc.type, ioc.source, ioc.timestamp])
    const csv = [header, ...rows].map(row => row.join(',')).join('\n')
    const blob = new Blob([csv], { type: 'text/csv' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = 'iocs.csv'
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="flex gap-4 my-4 ">
      <button onClick={exportCSV} className="px-4 py-2 hover:cursor-pointer bg-green-600 text-white rounded hover:bg-green-700">
        📄 Export CSV
      </button>
      <button onClick={exportJSON} className="px-4 py-2 hover:cursor-pointer bg-blue-600 text-white rounded hover:bg-blue-700">
        🧾 Export JSON
      </button>
    </div>
  )
}