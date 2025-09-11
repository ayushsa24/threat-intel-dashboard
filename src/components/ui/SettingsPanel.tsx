'use client'
import { useIOCStore } from '@/store/iocStore'

export default function SettingsPanel() {
  const {
    autoRefresh,
    refreshInterval,
    setAutoRefresh,
    setRefreshInterval,
  } = useIOCStore()

  return (
    <div className="my-4 p-4 border rounded-lg bg-gray-50 dark:bg-gray-800">
      <h2 className="text-lg font-semibold mb-2">Settings</h2>

      <div className="flex flex-col sm:flex-row gap-4 items-center">
        <label className="flex items-center gap-2">
          <input
            type="checkbox"
            checked={autoRefresh}
            onChange={(e) => setAutoRefresh(e.target.checked)}
          />
          Auto Refresh
        </label>

        <label className="flex items-center gap-2">
          Refresh Interval:
          <select
            value={refreshInterval}
            onChange={(e) => setRefreshInterval(Number(e.target.value))}
            className="px-2 py-1 border rounded dark:bg-gray-900 hover:bg-gray-800 hover:cursor-pointer"
          >
            <option value={30000}>30 seconds</option>
            <option value={60000}>60 seconds</option>
            <option value={120000}>120 seconds</option>
          </select>
        </label>
      </div>
    </div>
  )
}