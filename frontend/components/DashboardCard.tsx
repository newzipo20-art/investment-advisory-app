import { ReactNode } from 'react'

interface DashboardCardProps {
  title: string
  value: string | number
  change?: number
  changePercent?: number
  description?: string
  icon?: ReactNode
}

export function DashboardCard({
  title,
  value,
  change,
  changePercent,
  description,
  icon,
}: DashboardCardProps) {
  const isPositive = change && change >= 0

  return (
    <div className="bg-white dark:bg-gray-800 rounded-lg shadow p-6 hover:shadow-lg transition-shadow">
      <div className="flex justify-between items-start mb-4">
        <div>
          <p className="text-gray-600 dark:text-gray-400 text-sm font-medium">{title}</p>
          <h3 className="text-2xl font-bold mt-2">{value}</h3>
          {description && <p className="text-xs text-gray-500 mt-1">{description}</p>}
        </div>
        {icon && <div>{icon}</div>}
      </div>
      {change !== undefined && (
        <div className={`text-sm font-semibold ${isPositive ? 'text-green-600' : 'text-red-600'}`}>
          {isPositive ? '+' : ''}{change} ({changePercent}%)
        </div>
      )}
    </div>
  )
}