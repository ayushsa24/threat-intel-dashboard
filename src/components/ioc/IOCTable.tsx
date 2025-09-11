'use client'
'use client'
import { useIOCStore } from '@/store/iocStore'
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const ITEMS_PER_PAGE = 10

export default function IOCTable() {
  const { iocs } = useIOCStore()
  const [sortBy, setSortBy] = useState<'latest' | 'alphabetical'>('latest')
  const [page, setPage] = useState(1)

  const sortedIOCs = [...iocs].sort((a, b) => {
    if (sortBy === 'latest') {
      return new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime()
    } else {
      return a.value.localeCompare(b.value)
    }
  })

  const totalPages = Math.ceil(sortedIOCs.length / ITEMS_PER_PAGE)
  const paginatedIOCs = sortedIOCs.slice(
    (page - 1) * ITEMS_PER_PAGE,
    page * ITEMS_PER_PAGE
  )

  return (
    <div className="mt-6">
      <div className="mb-4 flex flex-wrap items-center justify-between">
        <div>
          <label className="mr-2 font-medium ">Sort by:</label>
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as 'latest' | 'alphabetical')}
            className="px-3 py-2 border rounded  dark:bg-gray-900 hover:bg-gray-800 hover:cursor-pointer"
          >
            <option value="latest">Latest First</option>
            <option value="alphabetical">Alphabetical</option>
          </select>
        </div>

        <div className="mt-2 sm:mt-0 ">
          <button
            disabled={page === 1}
            onClick={() => setPage(page - 1)}
            className="px-3 py-1 mr-2 hover:cursor-pointer bg-gray-200 dark:bg-gray-700 rounded disabled:opacity-50"
          >
            ← Prev
          </button>
          <span className="font-medium  ">Page {page} of {totalPages}</span>
          <button
            disabled={page === totalPages}
            onClick={() => setPage(page + 1)}
            className="px-3 py-1 ml-2 hover:cursor-pointer bg-gray-200 dark:bg-gray-700 rounded disabled:opacity-50"
          >
            Next →
          </button>
        </div>
      </div>

      <div className="overflow-x-auto rounded-lg border  border-gray-200 dark:border-gray-700">
        <table className="min-w-full text-sm ">
          <thead className="bg-gray-100  dark:bg-gray-800">
            <tr>
              <th className="px-4 py-2 text-left">Value</th>
              <th className="px-4 py-2 text-left">Type</th>
              <th className="px-4 py-2 text-left">Source</th>
              <th className="px-4 py-2 text-left">Timestamp</th>
            </tr>
          </thead>
          <tbody>
            <AnimatePresence>
              {paginatedIOCs.map((ioc, idx) => (
                <motion.tr
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.3 }}
                  className="border-t dark:border-gray-700"
                >
                  <td className="px-4 py-2">{ioc.value}</td>
                  <td className="px-4 py-2">{ioc.type}</td>
                  <td className="px-4 py-2">{ioc.source}</td>
                  <td className="px-4 py-2">{new Date(ioc.timestamp).toLocaleString()}</td>
                </motion.tr>
              ))}
            </AnimatePresence>
          </tbody>
        </table>
      </div>
    </div>
  )
}