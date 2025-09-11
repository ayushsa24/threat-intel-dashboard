'use client'

import Navbar from '@/components/ui/NavBar'
import ThemeToggle from '@/components/ui/ThemeToggle'
import FilterBar from '@/components/ioc/FilterBar'
import ExportButtons from '@/components/ioc/ExportButtons'
import IOCTable from '@/components/ioc/IOCTable'
import RefreshButton from '@/components/ui/RefreshButton'
import Loader from '@/components/ui/Loader'
import SummaryCards from '@/components/ioc/SummaryCards'
import TrendChart from '@/components/ioc/TrendChart'
import SettingsPanel from '@/components/ui/SettingsPanel'
import { useIOCPoller } from '@/hooks/useIOCPoller'
import { useIOCStore } from '@/store/iocStore'
import { useState } from 'react'
import IocAnalyticsSidebar from '@/components/ioc/IocAnalyticsSidebar'
import { BarChart3 } from 'lucide-react'
import toast from 'react-hot-toast'

export default function DashboardPage() {
  useIOCPoller()
  const { loading, dataSource, setDataSource } = useIOCStore()
  const [analyticsOpen, setAnalyticsOpen] = useState(false)

  return (
    <>
      <Navbar />

      <main className="p-6 max-w-6xl mx-auto">
        {/* Top header bar */}
        <div className="mb-4 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <ThemeToggle />
            <RefreshButton />
            <label className="flex items-center gap-2 text-sm text-gray-700 dark:text-gray-300 ">
              Manual
              <input
                type="checkbox"
                checked={dataSource === 'api'}
                onChange={(e) => {
                  const mode = e.target.checked ? 'api' : 'manual'
                  setDataSource(mode)
                  toast.success(`Switched to ${mode.toUpperCase()} mode`)
                }}
                className="toggle-checkbox"
              />
              API
            </label>

            <button
              onClick={() => setAnalyticsOpen(true)}
              className="inline-flex items-center gap-2 rounded bg-blue-600 dark:bg-blue-600 text-white px-3 py-2 text-sm hover:opacity-90 hover:cursor-pointer"
            >
              <BarChart3 className="h-4 w-4" />
              Open Analytics
            </button>
          </div>
        </div>

        <SummaryCards />
        <TrendChart />
        <SettingsPanel />

        <div className="mt-4 flex items-center justify-between">
          <FilterBar />
          <ExportButtons />
        </div>

        <div className="mt-4">
          {loading ? <Loader /> : <IOCTable />}
        </div>

        <IocAnalyticsSidebar
          open={analyticsOpen}
          onClose={() => setAnalyticsOpen(false)}
          title="IOC Analytics"
        />
      </main>
    </>
  )
}