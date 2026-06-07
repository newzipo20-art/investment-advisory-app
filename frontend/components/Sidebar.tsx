'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import {
  HomeIcon,
  PlusCircleIcon,
  BriefcaseIcon,
  UsersIcon,
  Cog6ToothIcon,
  SparklesIcon,
  ChartBarIcon,
} from '@heroicons/react/24/outline'

interface SidebarProps {
  isOpen: boolean
}

const menuItems = [
  { href: '/dashboard', label: 'Dashboard', icon: HomeIcon },
  { href: '/ipos', label: 'IPO Listings', icon: PlusCircleIcon },
  { href: '/portfolio', label: 'Portfolio', icon: BriefcaseIcon },
  { href: '/advisors', label: 'Find Advisors', icon: UsersIcon },
  { href: '/recommendations', label: 'Recommendations', icon: SparklesIcon },
  { href: '/analytics', label: 'Analytics', icon: ChartBarIcon },
  { href: '/settings', label: 'Settings', icon: Cog6ToothIcon },
]

export function Sidebar({ isOpen }: SidebarProps) {
  const pathname = usePathname()

  return (
    <aside
      className={`fixed lg:static inset-y-0 left-0 z-30 w-64 bg-white dark:bg-gray-800 shadow-lg transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
      }`}
    >
      <div className="h-full flex flex-col overflow-y-auto pt-20 lg:pt-0">
        <nav className="flex-1 px-2 py-4 space-y-2">
          {menuItems.map((item) => {
            const Icon = item.icon
            const isActive = pathname === item.href
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-3 px-4 py-2 rounded-lg transition-colors ${
                  isActive
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700'
                }`}
              >
                <Icon className="w-5 h-5" />
                <span className="font-medium">{item.label}</span>
              </Link>
            )
          })}
        </nav>
      </div>
    </aside>
  )
}