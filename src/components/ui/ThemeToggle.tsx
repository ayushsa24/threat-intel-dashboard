'use client'

import { useTheme } from 'next-themes'
import { useEffect, useState } from 'react'

export default function ThemeToggle() {
  const { theme, setTheme } = useTheme()
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  if (!mounted) return 

  return (
    <button
      onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}
      className="px-3 py-1.5 rounded-md font-medium text-sm transition-all duration-300 bg-gray-200 dark:bg-gray-800 text-gray-900 dark:text-white
        border border-transparent hover:border-blue-500 hover:shadow-md hover:shadow-blue-500/30 hover:cursor-pointer"
    >
      {theme === 'light' ? '🌙 Dark Mode' : '☀️ Light Mode'}
    </button>
  )
}
