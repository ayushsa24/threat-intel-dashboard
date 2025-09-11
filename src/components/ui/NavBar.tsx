'use client'

import Link from 'next/link'
import { ShieldAlert, Mail, Github, Linkedin } from 'lucide-react'

export default function Navbar() {
  return (
    <nav className="w-full bg-gradient-to-r from-gray-900 via-blue-800 to-gray-900 text-white shadow-md">
      <div className="max-w-6xl mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold tracking-wide hover:opacity-90">
          <ShieldAlert className="h-6 w-6 text-yellow-400 animate-pulse" />
          Threat Intelligence Dashboard
        </Link>

        <Link
          href="/contact"
          className="text-sm font-medium bg-yellow-500 text-gray-900 px-3 py-1 rounded hover:bg-yellow-300 transition"
        >
          📞Contact 💬
        </Link>
      </div>
    </nav>
  )
}