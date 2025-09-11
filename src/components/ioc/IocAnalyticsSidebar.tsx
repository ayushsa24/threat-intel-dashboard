'use client'

import { ReactNode } from 'react'
import { X } from 'lucide-react'
import IocBarChart from './IocBarChart'
import IocPieChart from './IocPieChart'
import IocGraphChart from './IocGraphChart'
import IocStackedAreaChart from './IocStackedAreaChart'

type Props = {
  open: boolean
  onClose: () => void
  children?: ReactNode
  title?: string
}

export default function IocAnalyticsSidebar({ open, onClose, children, title = 'IOC Analytics' }: Props) {
  return (
    <>
      <div
        className={`fixed inset-0 z-40 bg-black/40 transition-opacity ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
        onClick={onClose}
        aria-hidden={!open}
      />
      <aside
        className={`fixed right-0 top-0 z-50 h-full w-full max-w-[980px] transform bg-white dark:bg-gray-900 text-gray-900 dark:text-white shadow-xl transition-transform duration-300
        ${open ? 'translate-x-0' : 'translate-x-full'}`}
        aria-hidden={!open}
        aria-label="IOC analytics panel"
      >
        <div className="flex items-center justify-between border-b border-gray-200 dark:border-gray-800 px-4 py-3">
          <h2 className="text-lg font-semibold">{title}</h2>
          <button
            onClick={onClose}
            className="inline-flex items-center gap-2 rounded px-2 py-1 text-sm hover:bg-gray-100 dark:hover:bg-gray-800"
            aria-label="Close analytics"
          >
            <X className="h-4 w-4" />
            Close
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-5 gap-4 p-4 h-[calc(100%-52px)] overflow-y-auto">
          <div className="md:col-span-3">
            <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-3 h-[420px] bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-white">Threats by type (Bar)</h3>
              <IocBarChart />
            </div>
          </div>

          <div className="md:col-span-2 flex flex-col gap-4 ">
            <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-3 h-[200px] bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-white">Distribution by Type</h3>
              <IocPieChart mode="type" />
            </div>
            <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-3 h-[200px] bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-white">Distribution by Source</h3>
              <IocPieChart mode="source" />
            </div>
          </div>
          <div className="mt-6 md:col-span-5">
           <div className="rounded-lg border border-gray-200 dark:border-gray-800 p-3 h-[480px] bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
              <h3 className="text-lg font-semibold text-gray-700 dark:text-white mb-4">IOC Activity Timeline</h3>
                 <IocGraphChart />
            </div>
           </div>
           <div className="mt-6 md:col-span-5 rounded-lg border border-gray-200 dark:border-gray-800 p-3 h-[480px] bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-900 dark:to-blue-900">
               <h3 className="text-lg font-semibold text-gray-700 dark:text-white mb-4">IOC Volume Breakdown</h3>
               <IocStackedAreaChart />
            </div>
        </div>
      </aside>
    </>
  )
}