import './globals.css'
import { ReactNode } from 'react'
import Providers from './providers'
import { Toaster } from 'react-hot-toast'

export const metadata = {
  title: 'Threat Intel Dashboard',
  description: 'Real-time IOC tracking and filtering',
}

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <Providers>
          <Toaster position="top-right" />
          <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-900 dark:text-white bg-gradient-to-br from-gray-50 to-blue-50 dark:from-gray-800 dark:to-blue-900">
            {children}
          </div>
        </Providers>
      </body>
    </html>
  )
}
