import React from 'react'

interface SummaryCardProps {
  title: string
  value: string
  subtitle: string
  icon: React.ReactNode
  bgColor: string
  iconBg: string
  textColor: string
  className?: string
}

export default function SummaryCard({
  title,
  value,
  subtitle,
  icon,
  bgColor,
  iconBg,
  textColor,
  className = ''
}: SummaryCardProps) {
  return (
    <div className={`${bgColor} rounded-2xl p-4 shadow-sm border border-gray-100 hover:shadow-md transition-shadow duration-200 ${className}`}>
      {/* Header con icono y título */}
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-base font-semibold text-gray-900">{title}</h3>
        <div className={`${iconBg} p-2 rounded-lg`}>
          {icon}
        </div>
      </div>
      
      {/* Contenido del card */}
      <div>
        <p className={`text-3xl font-bold ${textColor} mb-1`}>{value}</p>
        <p className="text-sm text-gray-500">{subtitle}</p>
      </div>
    </div>
  )
}
