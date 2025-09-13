import React from 'react'

interface ArrowIconProps {
  className?: string
}

export const ArrowIcon: React.FC<ArrowIconProps> = ({ className = "w-6 h-6" }) => {
  return (
    <svg className={className} fill="none" stroke="currentColor" viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
    </svg>
  )
}
