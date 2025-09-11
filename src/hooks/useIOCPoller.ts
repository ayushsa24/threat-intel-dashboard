'use client'

import { useEffect } from 'react'
import { useIOCStore } from '@/store/iocStore'
import toast from 'react-hot-toast'

export const useIOCPoller = () => {
  const {
    setIOCs,
    setLoading,
    autoRefresh,
    refreshInterval,
    dataSource,
  } = useIOCStore()

  const fetchIOCs = async () => {
    setLoading(true)
    try {
      let data

      if (dataSource === 'manual') {
        const res = await fetch('/manual-iocs.json')
        data = await res.json()

        if (!Array.isArray(data)) {
          throw new Error('Manual IOC data is not an array')
        }

        toast.success('Manual IOC data loaded')
      } else {
        const res = await fetch('/api/iocs')
        const result = await res.json()

        if (!Array.isArray(result?.iocs)) {
          throw new Error('API IOC response is invalid')
        }

        data = result.iocs.map((item: any) => ({
          value: item.ipAddress ?? item.value ?? '',
          type: item.type ?? 'ip',
          source: item.source ?? 'AbuseIPDB',
          timestamp: new Date().toISOString(),
        }))

        toast.success('API IOC data loaded')
      }

      setIOCs(data)
    } catch (err) {
      console.error('❌ Failed to fetch IOCs:', err)
      toast.error('Exhausted daily API limit')
      setIOCs([])
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    fetchIOCs()
    if (!autoRefresh) return

    const interval = setInterval(fetchIOCs, refreshInterval)
    return () => clearInterval(interval)
  }, [autoRefresh, refreshInterval, dataSource])
}