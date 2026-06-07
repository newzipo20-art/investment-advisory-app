'use client'

import { useEffect, useState } from 'react'
import { DashboardCard } from '@/components/DashboardCard'
import { PortfolioChart } from '@/components/PortfolioChart'
import { ArrowTrendingUpIcon, ArrowTrendingDownIcon, SparklesIcon, UsersIcon } from '@heroicons/react/24/outline'

interface DashboardData {
  portfolioValue: number
  dayChange: number
  dayChangePercent: number
  recommendedIPOs: number
  upcomingConsultations: number
}

export default function Dashboard() {
  const [data, setData] = useState<DashboardData>({
    portfolioValue: 125500,
    dayChange: 2150,
    dayChangePercent: 1.75,
    recommendedIPOs: 3,
    upcomingConsultations: 1,
  })

  useEffect(() => {
    // Fetch dashboard data from API
    const fetchData = async () => {
      try {
        // const response = await fetch('/api/dashboard')
        // const result = await response.json()
        // setData(result)
      } catch (error) {
        console.error('Failed to fetch dashboard data:', error)
      }
    }

    fetchData()
  }, [])

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-3xl font-bold mb-8">Dashboard</h1>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <DashboardCard
          title="Portfolio Value"
          value={`$${data.portfolioValue.toLocaleString()}`}
          change={data.dayChange}
          changePercent={data.dayChangePercent}
          icon={<ArrowTrendingUpIcon className="w-8 h-8 text-blue-500" />}
        />
        <DashboardCard
          title="Recommended IPOs"
          value={data.recommendedIPOs}
          description="Tailored for you"
          icon={<SparklesIcon className="w-8 h-8 text-purple-500" />}
        />
        <DashboardCard
          title="Upcoming Consultations"
          value={data.upcomingConsultations}
          description="Scheduled this week"
          icon={<UsersIcon className="w-8 h-8 text-green-500" />}
        />
        <DashboardCard
          title="Return on Investment"
          value="12.5%"
          change={2.1}
          changePercent={1.2}
          icon={<ArrowTrendingUpIcon className="w-8 h-8 text-green-500" />}
        />
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Portfolio Performance</h2>
          <PortfolioChart />
        </div>
        <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6">
          <h2 className="text-lg font-semibold mb-4">Recent Activities</h2>
          <div className="space-y-3">
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <p className="font-medium">Bought 50 shares of TechCorp</p>
              <p className="text-xs">2 hours ago</p>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <p className="font-medium">Consultation with John Advisor</p>
              <p className="text-xs">Yesterday at 2:00 PM</p>
            </div>
            <div className="text-sm text-gray-600 dark:text-gray-400">
              <p className="font-medium">Portfolio rebalanced</p>
              <p className="text-xs">3 days ago</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}