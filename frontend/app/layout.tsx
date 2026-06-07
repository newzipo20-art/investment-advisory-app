'use client'

import './globals.css'
import { Navbar } from '@/components/Navbar'
import { Sidebar } from '@/components/Sidebar'
import { useState } from 'react'

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false)

  return (
    <html lang="en">
      <head>
        <title>Investment Advisory Platform</title>
        <meta name="description" content="Professional IPO and Investment Advisory Platform" />
      </head>
      <body className="bg-gray-50 dark:bg-gray-900">
        <Navbar onMenuClick={() => setSidebarOpen(!sidebarOpen)} />
        <div className="flex h-full">
          <Sidebar isOpen={sidebarOpen} />
          <main className="flex-1 overflow-auto">
            {children}
          </main>
        </div>
      </body>
    </html>
  )
}