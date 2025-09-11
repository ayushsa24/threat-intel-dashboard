'use client'
import { useIOCStore } from '@/store/iocStore'
import { useState } from 'react'

export default function FilterBar() {
  const { iocs, setIOCs } = useIOCStore()
  const [typeFilter, setTypeFilter] = useState('')
  const [sourceFilter, setSourceFilter] = useState('')

  const handleFilter = () => {
    let filtered = iocs
    if (typeFilter) {
      filtered = filtered.filter((ioc) => ioc.type === typeFilter)
    }
    if (sourceFilter) {
      filtered = filtered.filter((ioc) => ioc.source === sourceFilter)
    }
    setIOCs(filtered)
  }

  return (
    <div className="flex flex-wrap gap-4 mb-4 ">
      
      <select
        value={typeFilter}
        onChange={(e) => setTypeFilter(e.target.value)}
        className="px-3 py-2 border rounded dark:bg-gray-900 hover:bg-gray-800 hover:cursor-pointer"
      >
        <option value="">Filter by Type</option>
        <option value="ip">IP</option>
        <option value="subnet">Subnet</option>
        <option value="url">URL</option>
      </select>

      <select
        value={sourceFilter}
        onChange={(e) => setSourceFilter(e.target.value)}
        className="px-3 py-2 border rounded dark:bg-gray-900 hover:bg-gray-800 hover:cursor-pointer"
      >
        <option value="">Filter by Source</option>
        <option value="blocklist.de">Blocklist.de</option>
        <option value="spamhaus">Spamhaus</option>
        <option value="digitalside">Digitalside</option>
      </select>

      <button
        onClick={handleFilter}
        className="px-4 py-2 bg-gray-700 text-white rounded hover:bg-gray-800 hover:cursor-pointer"
      >
        Apply Filters
      </button>
    </div>
  )
}