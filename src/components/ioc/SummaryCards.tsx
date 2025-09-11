'use client'
import { useIOCStore } from '@/store/iocStore'
import { motion } from 'framer-motion'

export default function SummaryCards() {
  const { iocs } = useIOCStore()

  const counts = {
    ip: iocs.filter((ioc) => ioc.type === 'ip').length,
    subnet: iocs.filter((ioc) => ioc.type === 'subnet').length,
    url: iocs.filter((ioc) => ioc.type === 'url').length,
  }

  const cardStyle = "flex-1 p-4 rounded-lg shadow bg-white dark:bg-gray-800 text-center"

  const cardData = [
    { label: 'Total IPs', count: counts.ip, color: 'text-blue-600' },
    { label: 'Total Subnets', count: counts.subnet, color: 'text-green-600' },
    { label: 'Total URLs', count: counts.url, color: 'text-red-600' },
  ]

  return (
    <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 my-6">
      {cardData.map((card, idx) => (
        <motion.div
          key={card.label}
          className={cardStyle}
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.4, delay: idx * 0.1 }}
        >
          <h2 className="text-lg font-semibold">{card.label}</h2>
          <p className={`text-2xl font-bold ${card.color}`}>{card.count}</p>
        </motion.div>
      ))}
    </div>
  )
}