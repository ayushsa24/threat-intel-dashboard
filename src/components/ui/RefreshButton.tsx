'use client'
import { useIOCStore } from '@/store/iocStore'
import toast from 'react-hot-toast'

export default function RefreshButton() {
  const { setIOCs } = useIOCStore()

  const handleRefresh = async () => {
    const res = await fetch('/mock-iocs.json')
    const data = await res.json()
    toast.success('Data refreshed!')
    setIOCs(data)
  }

  return (
    <button
      onClick={handleRefresh}
      className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 transition hover:cursor-pointer"
    >
      🔄 Refresh
    </button>
  )
}