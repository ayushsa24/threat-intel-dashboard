import { create } from 'zustand'

export interface IOC {
  value: string
  type: string
  source: string
  timestamp: string
}

interface IOCState {
  iocs: IOC[]
  loading: boolean
  autoRefresh: boolean
  refreshInterval: number
  dataSource: 'manual' | 'api'
  setIOCs: (data: IOC[]) => void
  setLoading: (state: boolean) => void
  setAutoRefresh: (enabled: boolean) => void
  setRefreshInterval: (ms: number) => void
  setDataSource: (source: 'manual' | 'api') => void
  clearIOCs: () => void
}

export const useIOCStore = create<IOCState>((set) => ({
  iocs: [],
  loading: false,
  autoRefresh: true,
  refreshInterval: 60000,
  dataSource: 'manual',

  setIOCs: (data) => set({ iocs: data, loading: false }),
  setLoading: (state) => set({ loading: state }),
  setAutoRefresh: (enabled) => set({ autoRefresh: enabled }),
  setRefreshInterval: (ms) => set({ refreshInterval: ms }),
  setDataSource: (source) => set({ dataSource: source }),
  clearIOCs: () => set({ iocs: [], loading: false }),
}))