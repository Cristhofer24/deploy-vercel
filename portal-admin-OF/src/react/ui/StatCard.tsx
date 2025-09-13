import React from 'react'

export interface StatCardProps {
  title: string
  value: number | string
  icon: React.ReactNode
  color: 'blue' | 'green' | 'red' | 'purple' | 'orange'
  className?: string
}

const colorClasses = {
  blue: {
    bg: 'bg-blue-100',
    text: 'text-blue-600'
  },
  green: {
    bg: 'bg-green-100',
    text: 'text-green-600'
  },
  red: {
    bg: 'bg-red-100',
    text: 'text-red-600'
  },
  purple: {
    bg: 'bg-purple-100',
    text: 'text-purple-600'
  },
  orange: {
    bg: 'bg-orange-100',
    text: 'text-orange-600'
  }
}

export const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  color,
  className = ''
}) => {
  const colorClass = colorClasses[color]

  return (
    <div className={`bg-white p-6 rounded-lg shadow-sm border ${className}`}>
      <div className="flex items-center">
        <div className={`p-2 ${colorClass.bg} rounded-lg`}>
          <div className={`h-6 w-6 ${colorClass.text} flex items-center justify-center`}>
            {icon}
          </div>
        </div>
        <div className="ml-4">
          <p className="text-sm text-gray-600">{title}</p>
          <p className="text-3xl font-bold text-gray-900">{value}</p>
        </div>
      </div>
    </div>
  )
}
