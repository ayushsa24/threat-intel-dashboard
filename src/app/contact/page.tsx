'use client'

import { Mail, Github, Linkedin, Phone, MapPin } from 'lucide-react'

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-100 dark:from-gray-900 dark:to-blue-950 text-gray-800 dark:text-white flex items-center justify-center px-6 py-12">
  <div className="w-full max-w-6xl grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          <h1 className="text-3xl font-bold flex items-center gap-2">
            📞 Contact Us
          </h1>
          <p className="text-lg text-gray-600 dark:text-gray-300">
            Reach out anytime — Ayush is always building something cool 💻⚡
          </p>

          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <Phone className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium">+0123456789</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium">ayushsaini7033@gmail.com</span>
            </div>
            <div className="flex items-center gap-3">
              <MapPin className="h-5 w-5 text-blue-600" />
              <span className="text-sm font-medium">Dehradun</span>
            </div>
          </div>

          <div className="mt-6 flex gap-4">
            <a
              href="https://github.com/ayushsa24"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 rounded bg-gray-900 text-white hover:bg-gray-700 transition"
            >
              <Github className="h-4 w-4" />
              GitHub
            </a>
            <a
              href="https://www.linkedin.com/in/ayush-saini-2579a6265/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-3 py-2 rounded bg-blue-600 text-white hover:bg-blue-500 transition"
            >
              <Linkedin className="h-4 w-4" />
              LinkedIn
            </a>
          </div>
        </div>

       <form className="bg-white dark:bg-gray-800 rounded-xl shadow-xl p-6 space-y-5 border-2 border-transparent bg-clip-padding backdrop-filter backdrop-blur-sm transition-all
  hover:border-blue-400 hover:shadow-blue-500/40 hover:shadow-lg">
         <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
             type="text"
             placeholder="First Name"
             className="px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-sm text-gray-900 dark:text-white font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
            type="text"
            placeholder="Last Name"
            className="px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-sm text-gray-900 dark:text-white font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            </div>
            <input
            type="email"
            placeholder="Email"
            className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-sm text-gray-900 dark:text-white font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
            type="tel"
            placeholder="Phone Number"
            className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-sm text-gray-900 dark:text-white font-medium shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <textarea
            placeholder="Message"
            rows={4}
            className="w-full px-4 py-2 rounded border border-gray-300 dark:border-gray-700 bg-gray-50 dark:bg-gray-900 text-sm text-gray-900 dark:text-white font-medium shadow-sm resize-none focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <button
            type="submit"
            className="w-full bg-black text-white py-2 rounded font-semibold shadow-md hover:bg-gray-800 transition"
            >
            Send Message
            </button>
            </form>
      </div>
    </main>
  )
}